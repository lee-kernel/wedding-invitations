<script setup lang="ts">
defineProps<{ visible: boolean; playing: boolean; loading?: boolean; error?: boolean }>();
defineEmits<{ toggle: [] }>();
</script>

<template>
  <Transition name="floating-music">
    <aside v-if="visible" class="floating-music" aria-label="婚礼音乐控制">
      <button
        type="button"
        :class="{ 'is-playing': playing, 'is-loading': loading }"
        :disabled="error"
        :aria-label="loading ? '正在缓冲婚礼音乐' : playing ? '暂停婚礼音乐' : '播放婚礼音乐'"
        :aria-pressed="playing"
        @click="$emit('toggle')"
      >
        <span v-if="playing" class="music-halo" aria-hidden="true" />
        <svg v-if="loading" class="music-spinner" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke-opacity="0.25" />
          <path d="M12 3a9 9 0 0 1 9 9" />
        </svg>
        <svg v-else class="music-note-disc" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 17.5V6.2l9-1.7v11" />
          <circle cx="6.5" cy="17.5" r="2.5" />
          <circle cx="15.5" cy="15.5" r="2.5" />
          <path v-if="!playing" class="mute-slash" d="M4 4l16 16" />
        </svg>
      </button>
    </aside>
  </Transition>
</template>

<style scoped>
.floating-music {
  position: fixed;
  z-index: 80;
  right: max(18px, env(safe-area-inset-right));
  bottom: calc(20px + env(safe-area-inset-bottom));
}

.floating-music button {
  position: relative;
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  border: 1px solid #e2b8c6;
  border-radius: 50%;
  color: var(--red);
  background: rgb(255 248 250 / 94%);
  box-shadow: 0 8px 24px rgb(113 49 62 / 16%);
  backdrop-filter: blur(8px);
  transition: transform .2s ease, background .25s ease, color .25s ease, border-color .25s ease;
}

.floating-music button.is-playing {
  background: linear-gradient(140deg, #b63646, #8e2331);
  color: #fff7f8;
  border-color: #a72f3c;
}

.floating-music button:hover:not(:disabled) {
  transform: translateY(-2px);
}

.floating-music button:active:not(:disabled) {
  transform: scale(.95);
}

.floating-music button:disabled {
  opacity: .45;
  cursor: default;
}

.floating-music svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.mute-slash {
  stroke-width: 1.8;
  opacity: .72;
}

.floating-music button.is-playing .music-note-disc {
  animation: disc-turn 6.5s linear infinite;
}

.music-spinner {
  animation: disc-turn .9s linear infinite;
}

.music-halo {
  position: absolute;
  inset: -5px;
  border: 1.5px solid #c96980;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  animation: music-halo-pulse 2.8s ease-out infinite;
}

@keyframes disc-turn {
  to {
    transform: rotate(360deg);
  }
}

@keyframes music-halo-pulse {
  0% {
    transform: scale(.96);
    opacity: .55;
  }

  100% {
    transform: scale(1.26);
    opacity: 0;
  }
}

.floating-music-enter-active,
.floating-music-leave-active {
  transition: opacity .25s ease, transform .25s ease;
}

.floating-music-enter-from,
.floating-music-leave-to {
  opacity: 0;
  transform: translateY(12px);
}

@media (max-width: 450px) {
  .floating-music {
    right: max(12px, env(safe-area-inset-right));
    bottom: calc(14px + env(safe-area-inset-bottom));
  }

  .floating-music button {
    width: 46px;
    height: 46px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating-music button.is-playing .music-note-disc,
  .music-spinner,
  .music-halo {
    animation: none;
  }

  .floating-music button,
  .floating-music-enter-active,
  .floating-music-leave-active {
    transition: none;
  }
}
</style>
