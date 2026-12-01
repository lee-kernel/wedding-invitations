<script setup lang="ts">
import { ref } from 'vue';
import KittyAccent from '@/components/KittyAccent.vue';
import { wedding, copy } from '@/data/wedding';

withDefaults(defineProps<{
  src: string;
  alt: string;
  position?: string;
}>(), {
  position: '50% 50%',
});

const loaded = ref(false);
const failed = ref(false);
</script>

<template>
  <figure
    class="venue-visual"
    :class="{ 'has-photo': loaded && !failed }"
    :style="{ '--photo-position': position }"
  >
    <img
      v-if="!failed"
      class="venue-visual-photo"
      :src="src"
      :alt="alt"
      loading="lazy"
      draggable="false"
      @load="loaded = true"
      @error="failed = true"
    />

    <div class="venue-keepsake" :aria-hidden="loaded && !failed ? 'true' : undefined">
      <KittyAccent class="venue-keepsake-bow" variant="bow" />
      <p class="venue-keepsake-eyebrow">WEDDING VENUE · {{ wedding.mapCity }} · {{ wedding.mapRegion }}</p>

      <svg class="venue-map-art" viewBox="0 0 360 190" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="venue-pin-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f3b6c8" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#f3b6c8" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Decorative map grid & soft avenue curves -->
        <g stroke="#ead2da" stroke-width="1" fill="none">
          <path d="M24 52 H336 M24 142 H336 M88 20 V172 M272 20 V172" opacity="0.55" />
          <path d="M18 152 C86 148, 114 96, 180 96 S274 48, 342 44" stroke="#dfbac7" stroke-width="8" stroke-linecap="round" opacity="0.45" />
          <path d="M62 28 C118 58, 138 96, 180 96 S244 134, 304 162" stroke="#ebd4dc" stroke-width="5" stroke-linecap="round" opacity="0.55" />
        </g>

        <!-- Dashed arrival route leading to venue -->
        <path
          d="M26 152 C90 148, 116 96, 180 96"
          fill="none"
          stroke="#a72f3c"
          stroke-width="2"
          stroke-dasharray="5 6"
          stroke-linecap="round"
        />
        <circle cx="26" cy="152" r="4" fill="#fff7f8" stroke="#a72f3c" stroke-width="2" />

        <!-- Huizhou-inspired eave silhouette & warm glow -->
        <circle cx="180" cy="92" r="54" fill="url(#venue-pin-glow)" />
        <g transform="translate(180 62)" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-54 16 Q-28 8 0 -4 Q28 8 54 16" stroke="#c37d92" stroke-width="2.2" />
          <path d="M-58 14 Q-54 8 -48 13 M58 14 Q54 8 48 13" stroke="#c37d92" stroke-width="2" />
          <path d="M-38 16 V48 H38 V16" stroke="#dcb3c0" stroke-width="1.5" fill="#fffafb" fill-opacity="0.82" />
          <path d="M-13 48 V31 A13 13 0 0 1 13 31 V48" stroke="#e4c2cd" stroke-width="1.4" fill="#fae9ec" />
        </g>

        <!-- Central Double Happiness Pin -->
        <g transform="translate(180 88)">
          <circle r="20" fill="#a72f3c" />
          <circle r="16.5" fill="none" stroke="#ffdce6" stroke-width="1" stroke-dasharray="2.5 2.5" />
          <text y="6" text-anchor="middle" class="venue-pin-char">囍</text>
        </g>
      </svg>

      <div class="venue-keepsake-meta">
        <strong>{{ wedding.venue }} · {{ wedding.room }}</strong>
        <span>{{ wedding.dateLong }} · {{ wedding.welcome }} {{ copy.welcomeLabel }} / {{ wedding.ceremony }} {{ copy.ceremonyLabel }}</span>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.venue-visual {
  position: relative;
  min-height: 300px;
  margin: 0;
  overflow: hidden;
  display: grid;
  background: linear-gradient(145deg, #fffafb 0%, #fceef2 100%);
}

.venue-visual-photo {
  position: absolute;
  inset: 0;
  z-index: 3;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--photo-position, 50% 50%);
  opacity: 0;
  transition: opacity .35s ease;
}

.venue-visual.has-photo .venue-visual-photo {
  opacity: 1;
}

.venue-keepsake {
  position: relative;
  z-index: 1;
  margin: clamp(14px, 2.2vw, 24px);
  padding: clamp(22px, 3.2vw, 34px) clamp(18px, 2.8vw, 28px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  border: 1px solid #ead0d9;
  border-radius: 14px;
  background:
    radial-gradient(circle, #c68a9d24 .7px, transparent 1px) 0 0 / 16px 16px,
    linear-gradient(160deg, #ffffffeb, #fff7f9eb);
  box-shadow: inset 0 0 0 5px #fff, inset 0 0 0 6px #f6e3ea;
  text-align: center;
}

.venue-keepsake-bow {
  position: absolute;
  top: -12px;
  right: 16px;
  width: 48px;
  transform: rotate(11deg);
  opacity: .85;
  filter: drop-shadow(0 4px 6px rgb(120 32 43 / 12%));
}

.venue-keepsake-eyebrow {
  color: #ad7285;
  font: 600 10px/1.5 var(--sans);
  letter-spacing: .2em;
}

.venue-map-art {
  width: min(100%, 340px);
  height: auto;
  overflow: visible;
}

.venue-pin-char {
  fill: #fff7f8;
  font: 700 18px/1 var(--hand);
}

.venue-keepsake-meta {
  display: grid;
  gap: 6px;
}

.venue-keepsake-meta strong {
  color: var(--red-deep);
  font: 400 clamp(17px, 2vw, 21px)/1.45 var(--serif);
  letter-spacing: .04em;
}

.venue-keepsake-meta span {
  color: #967681;
  font: 12px/1.6 var(--sans);
  letter-spacing: .05em;
}

@media (max-width: 900px) {
  .venue-visual {
    min-height: 240px;
  }

  .venue-visual.has-photo {
    aspect-ratio: 5 / 3;
    min-height: 0;
  }
}

@media (max-width: 450px) {
  .venue-keepsake {
    margin: 12px;
    padding: 18px 14px;
  }

  .venue-keepsake-bow {
    width: 40px;
    right: 12px;
  }

  .venue-keepsake-meta span {
    font-size: 11px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .venue-visual-photo {
    transition: none;
  }
}
</style>
