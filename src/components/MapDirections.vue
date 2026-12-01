<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { wedding } from '@/data/wedding';
import ArrowIcon from './ArrowIcon.vue';

const searchPlace = wedding.mapKeyword || wedding.venue.replace(/[一二三四五六七八九十\d]+楼.*$/, '');
const query = encodeURIComponent(searchPlace);
const amap = `https://uri.amap.com/search?keyword=${query}&city=${encodeURIComponent(wedding.mapCity)}&src=wedding-invitation`;
const baiduQuery = `query=${query}&region=${encodeURIComponent(wedding.mapRegion)}`;
const baiduWeb = `https://api.map.baidu.com/place/search?${baiduQuery}&output=html&src=webapp.wedding.invitation`;
const platform = /Android/i.test(navigator.userAgent)
  ? 'android'
  : (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : 'web');
const baidu = computed(() =>
  platform === 'ios'
    ? `baidumap://map/place/search?${baiduQuery}&src=ios.wedding.invitation`
    : platform === 'android'
      ? `bdapp://map/place/search?${baiduQuery}&src=andr.wedding.invitation`
      : baiduWeb,
);

const copied = ref(false);
let copyTimer = 0;

function fallbackCopy(text: string) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  return ok;
}

async function copyAddress() {
  const fullText = `${wedding.venue}${wedding.room}`;
  let success = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(fullText);
      success = true;
    }
  } catch {
    success = false;
  }
  if (!success) {
    try {
      success = fallbackCopy(fullText);
    } catch {
      success = false;
    }
  }
  if (success) {
    copied.value = true;
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copied.value = false;
    }, 2400);
  }
}

onBeforeUnmount(() => window.clearTimeout(copyTimer));
</script>

<template>
  <div class="map-directions">
    <a class="button button-line" :href="`${amap}&callnative=1`">查看地点 <span aria-hidden="true"><ArrowIcon /></span></a>
    <button
      class="button button-soft copy-address-button"
      :class="{ 'is-copied': copied }"
      type="button"
      aria-live="polite"
      @click="copyAddress"
    >
      {{ copied ? '已复制详细地址' : '复制详细地址' }}
      <span class="copy-address-icon" aria-hidden="true">
        <svg v-if="copied" viewBox="0 0 24 24"><path d="m5 13 4 4L19 7" /></svg>
        <svg v-else viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
      </span>
    </button>
    <details class="map-options">
      <summary><ArrowIcon direction="right" />选择其他地图 / 网页查看</summary>
      <nav aria-label="选择婚礼地点地图">
        <div class="map-option"><a :href="`${amap}&callnative=1`">高德地图 <span>默认</span></a><a :href="`${amap}&callnative=0`" target="_blank" rel="noreferrer" aria-label="高德地图网页版">网页版 <ArrowIcon /></a></div>
        <div class="map-option"><a :href="baidu">百度地图 <ArrowIcon /></a><a :href="baiduWeb" target="_blank" rel="noreferrer" aria-label="百度地图网页版">网页版 <ArrowIcon /></a></div>
        <div class="map-option"><a :href="`https://maps.apple.com/?q=${query}`">苹果地图 <ArrowIcon /></a></div>
      </nav>
      <p>微信内若无法直接唤起地图 App，可点击“复制详细地址”或使用网页版查看。</p>
    </details>
  </div>
</template>
