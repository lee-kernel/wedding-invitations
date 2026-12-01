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

      <svg class="venue-map-art" viewBox="0 0 560 320" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="venue-pin-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f3b6c8" stop-opacity="0.65" />
            <stop offset="100%" stop-color="#f3b6c8" stop-opacity="0" />
          </radialGradient>
          <clipPath id="venue-map-clip">
            <rect x="4" y="4" width="552" height="312" rx="12" />
          </clipPath>
        </defs>

        <!-- Framed paper map canvas -->
        <rect x="4" y="4" width="552" height="312" rx="12" fill="#fffcfd" stroke="#f0dbe2" stroke-width="1.2" />

        <g clip-path="url(#venue-map-clip)">
          <!-- Subtle grid -->
          <g stroke="#f6e7ec" stroke-width="0.9" fill="none">
            <path d="M4 80 H556 M4 160 H556 M4 240 H556 M140 4 V316 M280 4 V316 M420 4 V316" />
          </g>

          <!-- 九曲公园 (Park & lake northwest of venue) -->
          <path
            d="M156 58 L244 28 L344 108 L266 172 L204 152 Z"
            fill="#eef6ef"
            stroke="#d7e7d8"
            stroke-width="1.2"
          />
          <ellipse
            cx="244"
            cy="74"
            rx="24"
            ry="13"
            transform="rotate(-22 244 74)"
            fill="#e2eff8"
            stroke="#cce0ef"
            stroke-width="1"
          />
          <text x="242" y="114" text-anchor="middle" class="map-park-label">九曲公园</text>

          <!-- 宣城仁和时代广场 block -->
          <path
            d="M226 176 L314 114 L366 146 L304 218 Z"
            fill="#fceef3"
            stroke="#e9c8d4"
            stroke-width="1.3"
          />
          <text x="314" y="158" text-anchor="middle" class="map-area-label">宣城仁和</text>
          <text x="314" y="172" text-anchor="middle" class="map-area-label">时代广场</text>

          <!-- 宝城路 -->
          <path
            d="M0 94 L282 0"
            stroke="#e6c4d0"
            stroke-width="9"
            stroke-linecap="round"
            fill="none"
          />
          <text x="72" y="54" text-anchor="middle" class="map-road-label" transform="rotate(-18 72 54)">宝城路</text>

          <!-- 梅园路 -->
          <path
            d="M248 0 L414 132"
            stroke="#eed8e0"
            stroke-width="6.5"
            stroke-linecap="round"
            fill="none"
          />
          <text x="344" y="60" text-anchor="middle" class="map-road-label" transform="rotate(38 344 60)">梅园路</text>

          <!-- 创业路 -->
          <path
            d="M278 296 L396 108"
            stroke="#e6c4d0"
            stroke-width="8.5"
            stroke-linecap="round"
            fill="none"
          />
          <text x="380" y="132" text-anchor="middle" class="map-road-label" transform="rotate(-58 380 132)">创业路</text>

          <!-- 景德路 -->
          <path
            d="M424 320 L476 208"
            stroke="#eed8e0"
            stroke-width="6"
            stroke-linecap="round"
            fill="none"
          />

          <!-- 水阳江西大道 (Main arterial road) -->
          <path
            d="M120 0 L206 174 Q222 192 256 204 L560 308"
            stroke="#dfbac7"
            stroke-width="12"
            stroke-linecap="round"
            stroke-linejoin="round"
            fill="none"
          />
          <path
            d="M120 0 L206 174 Q222 192 256 204 L560 308"
            stroke="#fff9fa"
            stroke-width="1.2"
            stroke-dasharray="5 6"
            fill="none"
            opacity="0.85"
          />
          <text x="446" y="284" text-anchor="middle" class="map-road-label" transform="rotate(19 446 284)">水阳江西大道</text>

          <!-- Dashed arrival routes leading into venue -->
          <path
            d="M134 28 L206 174 Q222 192 256 202 L258 164"
            fill="none"
            stroke="#a72f3c"
            stroke-width="2.4"
            stroke-dasharray="6 5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M524 296 L256 202 L258 164"
            fill="none"
            stroke="#a72f3c"
            stroke-width="2.4"
            stroke-dasharray="6 5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle cx="134" cy="28" r="4.5" fill="#fff7f8" stroke="#a72f3c" stroke-width="2.2" />
          <circle cx="524" cy="296" r="4.5" fill="#fff7f8" stroke="#a72f3c" stroke-width="2.2" />

          <!-- Landmarks -->
          <g class="map-landmark">
            <!-- 中国建设银行 -->
            <circle cx="292" cy="202" r="3.2" fill="#c37d92" />
            <text x="292" y="193" text-anchor="middle">建设银行</text>

            <!-- 东方大厦 -->
            <circle cx="418" cy="162" r="3.2" fill="#c37d92" />
            <text x="428" y="166">东方大厦</text>

            <!-- 世纪缘国际酒店 -->
            <circle cx="366" cy="206" r="3.2" fill="#c37d92" />
            <text x="376" y="210">世纪缘国际酒店</text>

            <!-- 浙商大厦 -->
            <circle cx="412" cy="240" r="3.2" fill="#c37d92" />
            <text x="422" y="244">浙商大厦</text>

            <!-- 万达广场 -->
            <circle cx="508" cy="256" r="3.2" fill="#c37d92" />
            <text x="508" y="244" text-anchor="middle">万达广场</text>

            <!-- 红星美凯龙 -->
            <circle cx="352" cy="290" r="3.2" fill="#c37d92" />
            <text x="342" y="294" text-anchor="end">红星美凯龙</text>

            <!-- 停车场 P -->
            <g transform="translate(216 242)">
              <circle r="8.5" fill="#c37d92" />
              <text y="3.5" text-anchor="middle" class="map-parking-p">P</text>
              <text x="14" y="3.5">停车场</text>
            </g>
          </g>

          <!-- Venue glow & Central Double Happiness Pin -->
          <circle cx="258" cy="164" r="44" fill="url(#venue-pin-glow)" />
          <g transform="translate(258 164)">
            <circle r="17" fill="#a72f3c" />
            <circle r="13.8" fill="none" stroke="#ffdce6" stroke-width="1" stroke-dasharray="2.5 2.5" />
            <text y="5.5" text-anchor="middle" class="venue-pin-char">囍</text>
          </g>

          <!-- Subtle compass rose -->
          <g transform="translate(524 34)" opacity="0.72">
            <circle r="13" fill="#fffafb" stroke="#ebd4dc" stroke-width="1" />
            <path d="M0 -8 L2.6 0 L0 -1.8 L-2.6 0 Z" fill="#a72f3c" />
            <path d="M0 8 L2.6 0 L0 1.8 L-2.6 0 Z" fill="#dfbac7" />
            <text y="-15" text-anchor="middle" class="map-compass-n">N</text>
          </g>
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
  width: min(100%, 540px);
  height: auto;
  overflow: visible;
}

.venue-pin-char {
  fill: #fff7f8;
  font: 700 17px/1 var(--hand);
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

.map-area-label {
  fill: #b47388;
  font: 600 11px/1 var(--sans);
  letter-spacing: .08em;
  paint-order: stroke;
  stroke: #fceef3;
  stroke-width: 3px;
  stroke-linejoin: round;
}

.map-park-label {
  fill: #6e9472;
  font: 500 11.5px/1 var(--sans);
  letter-spacing: .12em;
}

.map-road-label {
  fill: #986576;
  font: 500 11px/1 var(--sans);
  letter-spacing: .12em;
  paint-order: stroke;
  stroke: #fffcfd;
  stroke-width: 3.5px;
  stroke-linejoin: round;
}

.map-landmark text {
  fill: #78505e;
  font: 500 11px/1 var(--sans);
  letter-spacing: .04em;
  paint-order: stroke;
  stroke: #fffcfd;
  stroke-width: 3.5px;
  stroke-linejoin: round;
}

.map-landmark .map-parking-p {
  fill: #fff7f8;
  font: 700 10.5px/1 var(--sans);
  letter-spacing: 0;
  stroke: none;
}

.map-compass-n {
  fill: #a72f3c;
  font: 700 9px/1 var(--sans);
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
