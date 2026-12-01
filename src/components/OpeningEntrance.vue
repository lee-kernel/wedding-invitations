<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { wedding, copy } from '@/data/wedding';

const emit = defineEmits<{ warm: []; opening: [burstOrigin?: { x: number; y: number }]; opened: [] }>();
const opening = ref(false);
const seal = ref<HTMLButtonElement | null>(null);
let timer = 0;
let completed = false;
let previousOverflow = '';
let previousBodyOverflow = '';
let previousFocus: HTMLElement | null = null;

onMounted(() => {
  previousOverflow = document.documentElement.style.overflow;
  previousBodyOverflow = document.body.style.overflow;
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  seal.value?.focus({ preventScroll: true });
});

function cycleFocus(event: KeyboardEvent) {
  const container = event.currentTarget as HTMLElement;
  const direct = container.querySelector<HTMLButtonElement>('.entrance-direct');
  (event.target === seal.value ? direct : seal.value)?.focus();
}

function finishOpening() {
  if (completed || !opening.value) return;
  completed = true;
  window.clearTimeout(timer);
  emit('opened');
}

function onCurtainEnd(event: TransitionEvent) {
  if (event.target === event.currentTarget && event.propertyName === 'transform') finishOpening();
}

function open(directly = false) {
  if (opening.value) return;
  const bounds = seal.value!.getBoundingClientRect();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const burstOrigin = !directly && !reduceMotion
    ? { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 }
    : undefined;
  opening.value = true;
  emit('opening', burstOrigin);
  timer = window.setTimeout(finishOpening, directly || reduceMotion ? 0 : 1100);
}

onBeforeUnmount(() => {
  window.clearTimeout(timer);
  document.documentElement.style.overflow = previousOverflow;
  document.body.style.overflow = previousBodyOverflow;
  previousFocus?.focus({ preventScroll: true });
});
</script>

<template>
  <div
    class="opening-entrance"
    :class="{ 'is-opening': opening }"
    role="dialog"
    aria-modal="true"
    aria-labelledby="entrance-title"
    @keydown.tab.prevent="cycleFocus"
  >
    <div class="entrance-flap entrance-flap-top" aria-hidden="true" @transitionend="onCurtainEnd" />
    <div class="entrance-flap entrance-flap-bottom" aria-hidden="true" />

    <article class="entrance-card">
      <header class="entrance-header">
        <!-- Soft satin ribbon bow echoing the gentle playful theme -->
        <svg class="entrance-ribbon" viewBox="0 0 180 54" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="ribbon-fill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffdce7" />
              <stop offset="100%" stop-color="#f2a7c0" />
            </linearGradient>
          </defs>
          <!-- Flowing ribbon tails -->
          <path d="M78 30 C64 41, 44 45, 22 41" class="ribbon-tail" />
          <path d="M102 30 C116 41, 136 45, 158 41" class="ribbon-tail" />
          <!-- Soft bow loops -->
          <path d="M84 25 C67 8, 44 10, 45 24 C46 36, 68 35, 84 28 Z" class="ribbon-loop" />
          <path d="M96 25 C113 8, 136 10, 135 24 C134 36, 112 35, 96 28 Z" class="ribbon-loop" />
          <path d="M54 20 C60 16, 68 17, 74 22 M126 20 C120 16, 112 17, 106 22" class="ribbon-shine" />
          <ellipse cx="90" cy="26.5" rx="7.5" ry="6.5" class="ribbon-knot" />
        </svg>
        <p class="entrance-eyebrow">A LETTER OF LOVE</p>
        <p class="entrance-subtitle">{{ copy.openingHeading }}</p>
      </header>

      <div class="entrance-couple">
        <h1 id="entrance-title">
          <span>{{ wedding.groom }}</span>
          <em aria-hidden="true">&amp;</em>
          <span>{{ wedding.bride }}</span>
        </h1>
        <p class="entrance-message">{{ copy.openingMessage }}</p>
      </div>

      <div class="entrance-date-block">
        <div class="entrance-divider" aria-hidden="true"><i /><span>♡</span><i /></div>
        <p class="entrance-date-numerals">{{ wedding.date }}</p>
        <p class="entrance-date-lunar">{{ wedding.lunar }} · {{ wedding.day }}</p>
      </div>

      <div class="entrance-seal-stage">
        <!-- Soft curved envelope flap line cradling the wax seal -->
        <svg class="envelope-flap-curve" viewBox="0 0 320 44" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 6 Q160 40 316 6" />
        </svg>

        <button
          ref="seal"
          class="entrance-seal"
          type="button"
          :aria-disabled="opening"
          aria-label="开启婚礼请柬并播放音乐"
          @pointerenter="emit('warm')"
          @touchstart.passive="emit('warm')"
          @click="open()"
        >
          <span class="seal-glow" aria-hidden="true" />
          <svg class="wax-seal-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="wax-body" cx="35%" cy="28%" r="70%">
                <stop offset="0%" stop-color="#dc687f" />
                <stop offset="52%" stop-color="#b2384e" />
                <stop offset="100%" stop-color="#872234" />
              </radialGradient>
              <linearGradient id="wax-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffe6ec" stop-opacity="0.68" />
                <stop offset="50%" stop-color="#b2384e" stop-opacity="0" />
                <stop offset="100%" stop-color="#5d1320" stop-opacity="0.42" />
              </linearGradient>
            </defs>
            <path
              d="M50 4 C64 3, 77 9, 86 19 C95 29, 97 43, 95 57 C93 71, 86 84, 74 91 C61 97, 45 97, 31 92 C17 87, 7 75, 5 60 C3 45, 7 29, 17 18 C26 8, 37 5, 50 4 Z"
              fill="url(#wax-body)"
            />
            <path
              d="M50 5.5 C63.5 4.5, 76 10.5, 84.5 20 C93 29.5, 95.5 43, 93.5 56.5 C91.5 70, 84.5 82.5, 73 89.5 C60.5 95.5, 45 95.5, 31.5 90.5 C18 85.5, 8.5 74, 6.5 59.5 C4.5 45, 8.5 30, 18 19 C27 9.5, 37.5 6.5, 50 5.5 Z"
              fill="none"
              stroke="url(#wax-rim)"
              stroke-width="2"
            />
            <circle cx="50" cy="50" r="31.5" fill="#932538" fill-opacity="0.32" stroke="#fbdbe3" stroke-opacity="0.48" stroke-width="1" />
            <circle cx="50" cy="50" r="27.5" fill="none" stroke="#ffeaf0" stroke-opacity="0.32" stroke-width="0.8" stroke-dasharray="2.2 2.6" />
            <text x="50" y="59.5" text-anchor="middle" class="wax-seal-char">囍</text>
          </svg>
        </button>
        <p class="entrance-hint">轻触印章 · 花瓣为你而落</p>
      </div>

      <button class="entrance-direct" type="button" :aria-disabled="opening" @click="open(true)">直接进入请柬</button>
    </article>
  </div>
</template>

<style scoped>
.opening-entrance {
  --rose-wine: #8e293c;
  --ink-warm: #4a2a33;
  --ink-soft: #94727c;
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: grid;
  place-items: center;
  padding: 24px 18px;
  overflow: auto;
  color: var(--ink-warm);
  background: transparent;
  isolation: isolate;
}

.entrance-flap {
  position: fixed;
  left: 0;
  right: 0;
  height: calc(50% + 1px);
  z-index: 0;
  background:
    radial-gradient(ellipse at 50% 45%, rgb(255 254 254 / 78%), transparent 72%),
    linear-gradient(155deg, #fbf0f3 0%, #fff7f9 48%, #f8e6ed 100%);
  transition: transform .96s cubic-bezier(.22, 1, .36, 1);
  will-change: transform;
  pointer-events: none;
}

.entrance-flap-top {
  top: 0;
  border-bottom: 1px solid #eed3dc;
  box-shadow: 0 8px 28px rgb(138 48 71 / 6%);
}

.entrance-flap-bottom {
  bottom: 0;
  border-top: 1px solid #f2dce4;
}

.entrance-card {
  position: relative;
  z-index: 2;
  width: min(100%, 446px);
  margin: auto;
  padding: clamp(32px, 5vh, 46px) clamp(24px, 6vw, 42px) clamp(24px, 3.8vh, 34px);
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid #efd5de;
  border-radius: 24px;
  background: linear-gradient(165deg, #ffffff 0%, #fffafb 56%, #fef2f6 100%);
  box-shadow: 0 24px 64px rgb(138 48 71 / 12%), 0 4px 14px rgb(138 48 71 / 5%);
  text-align: center;
  transition: transform .48s cubic-bezier(.22, 1, .36, 1), opacity .4s ease, filter .4s ease;
}

/* Soft inner stationery frame matching RSVP & Venue cards */
.entrance-card::before {
  content: '';
  position: absolute;
  inset: 11px;
  border: 1px solid #f0d6df;
  border-radius: 16px;
  pointer-events: none;
}

.entrance-header {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.entrance-ribbon {
  width: 146px;
  height: 44px;
  overflow: visible;
  filter: drop-shadow(0 4px 8px rgb(167 47 60 / 10%));
}

.ribbon-tail {
  fill: none;
  stroke: #dfa1b5;
  stroke-width: 1.5;
  stroke-linecap: round;
}

.ribbon-loop {
  fill: url(#ribbon-fill);
  stroke: #9e445c;
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.ribbon-knot {
  fill: #ee9ab5;
  stroke: #9e445c;
  stroke-width: 1.5;
}

.ribbon-shine {
  fill: none;
  stroke: rgb(255 255 255 / 80%);
  stroke-width: 1.4;
  stroke-linecap: round;
}

.entrance-eyebrow {
  margin: 10px 0 0;
  color: #b57889;
  font: 400 10.5px/1.4 Georgia, 'Times New Roman', serif;
  letter-spacing: .3em;
  text-indent: .3em;
}

.entrance-subtitle {
  margin: 10px 0 0;
  color: var(--ink-soft);
  font: 400 12.5px/1.6 var(--serif);
  letter-spacing: .24em;
  text-indent: .24em;
}

.entrance-couple {
  position: relative;
  z-index: 1;
  margin-top: clamp(24px, 3.8vh, 34px);
}

.entrance-couple h1 {
  margin: 0;
  display: flex;
  align-items: baseline;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  color: var(--rose-wine);
  font: 400 clamp(30px, 6.8vw, 38px)/1.32 var(--hand);
  letter-spacing: .12em;
}

.entrance-couple h1 span {
  text-indent: .12em;
}

.entrance-couple h1 em {
  color: #c87a8f;
  font: italic 400 clamp(22px, 5vw, 27px)/1 Georgia, 'Times New Roman', serif;
  letter-spacing: 0;
}

.entrance-message {
  margin: 14px 0 0;
  color: #8f6e78;
  font: 400 13px/1.85 var(--serif);
  letter-spacing: .1em;
}

.entrance-date-block {
  position: relative;
  z-index: 1;
  width: 100%;
  margin-top: clamp(20px, 3.2vh, 28px);
}

.entrance-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 15px;
  color: #d99eb0;
  font-size: 11px;
}

.entrance-divider i {
  width: 64px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #ead0d9, transparent);
}

.entrance-date-numerals {
  margin: 0;
  color: var(--ink-warm);
  font: 400 20px/1.2 var(--numerals);
  letter-spacing: .22em;
  text-indent: .22em;
}

.entrance-date-lunar {
  margin: 8px 0 0;
  color: var(--ink-soft);
  font: 400 12px/1.6 var(--serif);
  letter-spacing: .18em;
  text-indent: .18em;
}

.entrance-seal-stage {
  position: relative;
  z-index: 1;
  width: 100%;
  margin-top: clamp(24px, 3.8vh, 34px);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.envelope-flap-curve {
  position: absolute;
  top: 16px;
  left: 4%;
  width: 92%;
  height: 36px;
  fill: none;
  stroke: #ecd2db;
  stroke-width: 1.2;
  pointer-events: none;
}

.entrance-seal {
  position: relative;
  z-index: 1;
  width: 88px;
  height: 88px;
  padding: 0;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  animation: seal-float 3.8s ease-in-out infinite;
  transition: scale .28s cubic-bezier(.22, 1, .36, 1);
}

.wax-seal-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 10px 20px rgb(156 42 64 / 24%)) drop-shadow(0 2px 5px rgb(104 24 39 / 14%));
  transition: filter .28s ease;
}

.wax-seal-char {
  fill: #fff3f5;
  font: 400 28px/1 var(--hand);
}

/* Soft diffused glow instead of hard wire circle */
.seal-glow {
  position: absolute;
  inset: -16px;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(224 126 152 / 34%) 0%, rgb(224 126 152 / 12%) 46%, transparent 72%);
  pointer-events: none;
  animation: seal-glow-pulse 3.4s ease-in-out infinite;
}

.entrance-seal:hover {
  animation-play-state: paused;
  scale: 1.05;
}

.entrance-seal:hover .wax-seal-svg {
  filter: drop-shadow(0 14px 24px rgb(156 42 64 / 30%)) drop-shadow(0 3px 6px rgb(104 24 39 / 16%));
}

.entrance-seal:active {
  animation-play-state: paused;
  scale: .96;
}

.entrance-seal:focus-visible,
.entrance-direct:focus-visible {
  outline: 2px solid var(--rose-wine);
  outline-offset: 6px;
}

.entrance-hint {
  margin: 16px 0 0;
  color: #8b6772;
  font: 400 12px/1.6 var(--serif);
  letter-spacing: .22em;
  text-indent: .22em;
}

.entrance-direct {
  position: relative;
  z-index: 1;
  margin-top: 14px;
  padding: 6px 14px;
  border: 0;
  background: transparent;
  color: #b89ea6;
  font: 400 11.5px/1.5 var(--serif);
  letter-spacing: .16em;
  text-indent: .16em;
  cursor: pointer;
  transition: color .2s ease;
}

.entrance-direct:hover {
  color: var(--rose-wine);
}

.is-opening .entrance-card {
  transition-duration: .34s;
  transform: translateY(-6px) scale(.96);
  opacity: 0;
  filter: blur(3px);
}

.is-opening .entrance-flap-top {
  transform: translateY(-100%);
}

.is-opening .entrance-flap-bottom {
  transform: translateY(100%);
}

.is-opening .seal-glow,
.is-opening .entrance-seal {
  animation: none;
}

@keyframes seal-float {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -4px; }
}

@keyframes seal-glow-pulse {
  0%, 100% { transform: scale(.92); opacity: .55; }
  50% { transform: scale(1.12); opacity: 1; }
}

@media (max-height: 740px) {
  .opening-entrance { padding-block: 12px; }
  .entrance-card { padding-block: 24px 18px; }
  .entrance-ribbon { height: 36px; }
  .entrance-couple { margin-top: 16px; }
  .entrance-couple h1 { font-size: 28px; }
  .entrance-message { margin-top: 10px; }
  .entrance-date-block { margin-top: 14px; }
  .entrance-divider { margin-bottom: 10px; }
  .entrance-seal-stage { margin-top: 18px; }
  .entrance-seal { width: 76px; height: 76px; }
  .envelope-flap-curve { top: 12px; }
  .entrance-hint { margin-top: 12px; }
  .entrance-direct { margin-top: 8px; }
}

@media (max-width: 360px) {
  .entrance-card { padding-inline: 20px; }
  .entrance-couple h1 { font-size: 26px; gap: 8px; letter-spacing: .08em; }
}

@media (prefers-reduced-motion: reduce) {
  .entrance-card,
  .entrance-flap,
  .entrance-seal,
  .seal-glow {
    transition: none;
    animation: none;
  }
}
</style>
