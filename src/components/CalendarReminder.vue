<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { wedding, copy } from '@/data/wedding';

const feedback = ref('');
let timer = 0;

function toUtcStamp(ms: number) {
  return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcs(value: string) {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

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

async function addReminder() {
  window.clearTimeout(timer);
  const isWechat = /MicroMessenger/i.test(navigator.userAgent);
  const memoText = `${wedding.groom} & ${wedding.bride} 婚礼｜${wedding.dateLong}（${wedding.lunar}）${wedding.welcome} ${copy.welcomeLabel}，${wedding.ceremony} ${copy.ceremonyLabel}｜地点：${wedding.venue}${wedding.room}`;

  if (isWechat) {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(memoText);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try { copied = fallbackCopy(memoText); } catch { copied = false; }
    }
    feedback.value = copied
      ? '已复制婚期与地点备忘 ♡ 微信内可粘贴至日程，或点右上角在浏览器打开导入系统日历'
      : '微信内请点击右上角“在默认浏览器中打开”以导入系统日历';
    timer = window.setTimeout(() => { feedback.value = ''; }, 4500);
    return;
  }

  const startMs = Date.parse(`${invitationStartIso()}`);
  const endMs = startMs + 3 * 3_600_000;
  const uid = `wedding-${wedding.date.replaceAll('.', '')}@wedding-invitations`;
  const summary = `${wedding.groom} & ${wedding.bride} 婚礼`;
  const description = `${wedding.dateLong}（${wedding.lunar}）\n${wedding.welcome} ${copy.welcomeLabel} · ${wedding.ceremony} ${copy.ceremonyLabel}\n地点：${wedding.venue}${wedding.room}`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//CN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toUtcStamp(Date.now())}`,
    `DTSTART:${toUtcStamp(startMs)}`,
    `DTEND:${toUtcStamp(endMs)}`,
    `SUMMARY:${escapeIcs(summary)}`,
    `LOCATION:${escapeIcs(`${wedding.venue}${wedding.room}`)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(`明天是 ${summary}`)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT3H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(`今天 ${wedding.welcome} ${summary}`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${wedding.groom}与${wedding.bride}婚礼日程.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);

  feedback.value = '已生成婚礼日程提醒，请在系统提示中确认添加 ♡';
  timer = window.setTimeout(() => { feedback.value = ''; }, 3800);
}

function invitationStartIso() {
  return `${wedding.date.replaceAll('.', '-')}T${wedding.welcome}:00${wedding.utcOffset}`;
}

onBeforeUnmount(() => window.clearTimeout(timer));
</script>

<template>
  <div class="calendar-reminder">
    <button class="calendar-reminder-btn" type="button" @click="addReminder">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2.5" />
        <path d="M16 3v4M8 3v4M3 10h18M12 13v5m-2.5-2.5h5" />
      </svg>
      <span>添加到手机日历提醒</span>
    </button>
    <p v-if="feedback" class="calendar-reminder-feedback" role="status" aria-live="polite">{{ feedback }}</p>
  </div>
</template>

<style scoped>
.calendar-reminder {
  margin-top: 22px;
  display: grid;
  justify-items: center;
  gap: 10px;
}

.calendar-reminder-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 8px 18px;
  border: 1px solid #dfbac7;
  border-radius: 999px;
  background: rgb(255 255 255 / 86%);
  color: var(--red);
  font: 500 13px/1.4 var(--sans);
  letter-spacing: .05em;
  transition: background .2s ease, border-color .2s ease, transform .2s ease;
}

.calendar-reminder-btn:hover {
  background: #fff;
  border-color: var(--red);
  transform: translateY(-1px);
}

.calendar-reminder-btn:active {
  transform: scale(.98);
}

.calendar-reminder-btn svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.calendar-reminder-feedback {
  max-width: 380px;
  padding: 8px 14px;
  border-radius: 10px;
  background: rgb(255 255 255 / 88%);
  border: 1px solid #ead0d9;
  color: var(--red-deep);
  font: 12px/1.6 var(--sans);
}

@media (prefers-reduced-motion: reduce) {
  .calendar-reminder-btn {
    transition: none;
  }
}
</style>
