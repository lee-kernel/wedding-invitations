<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

// Adapted from MrDevashish-777/royal-wedding-invitation:
// src/components/FloatingCherryBlossoms.tsx
defineProps<{ elevated?: boolean }>();

type Petal = {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  flip: number;
  flipSpeed: number;
  color: string;
  isBurst: boolean;
};

const canvasRef = ref<HTMLCanvasElement | null>(null);
let triggerBurst: ((origin: { x: number; y: number }) => void) | undefined;
let triggerAmbient: (() => void) | undefined;
let dispose: (() => void) | undefined;

function burst(origin: { x: number; y: number }) {
  triggerBurst?.(origin);
}

function startAmbient() {
  triggerAmbient?.();
}

defineExpose({ burst, startAmbient });

onMounted(() => {
  const canvas = canvasRef.value;
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const palette = [
    'rgba(246, 178, 198, 0.76)',
    'rgba(252, 198, 212, 0.72)',
    'rgba(254, 210, 220, 0.76)',
    'rgba(235, 142, 170, 0.60)',
    'rgba(255, 238, 244, 0.86)',
    'rgba(222, 178, 126, 0.34)',
  ];
  let width = 0;
  let height = 0;
  let frame = 0;
  let previousTime: number | undefined;
  let ambientActive = false;
  let petals: Petal[] = [];

  const targetAmbientCount = () => (width < 768 ? 18 : 32);

  const createAmbientPetal = (fromTop = false): Petal => ({
    x: Math.random() * width,
    y: fromTop ? -Math.random() * height * 0.85 - 24 : Math.random() * height,
    size: Math.random() * 7.5 + 7.5,
    speedY: Math.random() * 0.95 + 0.58,
    speedX: Math.random() * 0.76 - 0.38,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.02,
    flip: Math.random() * Math.PI,
    flipSpeed: Math.random() * 0.028 + 0.01,
    color: palette[Math.floor(Math.random() * palette.length)]!,
    isBurst: false,
  });

  const createBurstPetal = (origin: { x: number; y: number }): Petal => ({
    x: origin.x,
    y: origin.y,
    size: Math.random() * 8 + 8,
    speedY: -Math.random() * 10 - 6.5,
    speedX: (Math.random() - 0.5) * 21,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.17,
    flip: Math.random() * Math.PI,
    flipSpeed: Math.random() * 0.035 + 0.012,
    color: palette[Math.floor(Math.random() * palette.length)]!,
    isBurst: true,
  });

  function syncAmbientPool(fromTop = false) {
    if (!ambientActive) return;
    const currentAmbient = petals.filter((p) => !p.isBurst);
    const needed = targetAmbientCount() - currentAmbient.length;
    if (needed > 0) {
      for (let i = 0; i < needed; i++) petals.push(createAmbientPetal(fromTop));
    } else if (needed < 0) {
      let removeCount = -needed;
      petals = petals.filter((p) => {
        if (!p.isBurst && removeCount > 0) {
          removeCount--;
          return false;
        }
        return true;
      });
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.round(width * ratio);
    canvas!.height = Math.round(height * ratio);
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    syncAmbientPool(false);
  }

  function animate(timestamp: number) {
    const step = previousTime === undefined ? 0 : Math.min(timestamp - previousTime, 50) / (1000 / 60);
    previousTime = timestamp;
    ctx!.clearRect(0, 0, width, height);

    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i]!;
      if (p.isBurst) {
        p.speedY += 0.20 * step;
        p.speedX *= Math.pow(0.99, step);
      }
      p.y += p.speedY * step;
      p.x += (p.speedX + Math.sin(p.y * 0.008) * 0.5) * step;
      p.rotation += p.rotationSpeed * step;
      p.flip += p.flipSpeed * step;

      if (p.isBurst) {
        if (p.y > height + 28) {
          petals.splice(i, 1);
          continue;
        }
      } else {
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;
      }

      ctx!.save();
      ctx!.translate(p.x, p.y);
      ctx!.rotate(p.rotation);
      ctx!.scale(1, Math.sin(p.flip));
      ctx!.fillStyle = p.color;
      ctx!.beginPath();
      ctx!.moveTo(0, -p.size);
      ctx!.bezierCurveTo(p.size * 0.6, -p.size * 0.8, p.size * 0.7, p.size * 0.3, 0, p.size);
      ctx!.bezierCurveTo(-p.size * 0.7, p.size * 0.3, -p.size * 0.6, -p.size * 0.8, 0, -p.size);
      ctx!.closePath();
      ctx!.fill();
      ctx!.restore();
    }

    if (petals.length > 0) {
      frame = requestAnimationFrame(animate);
    } else {
      frame = 0;
    }
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = undefined;
    ctx!.clearRect(0, 0, width, height);
    if (motion.matches) {
      petals = petals.filter((p) => !p.isBurst);
      return;
    }
    if (!document.hidden && petals.length > 0) {
      frame = requestAnimationFrame(animate);
    }
  }

  triggerBurst = (origin) => {
    ambientActive = true;
    if (motion.matches) return;
    syncAmbientPool(true);
    for (let i = 0; i < 68; i++) {
      petals.push(createBurstPetal(origin));
    }
    if (!frame && !document.hidden) {
      previousTime = undefined;
      frame = requestAnimationFrame(animate);
    }
  };

  triggerAmbient = () => {
    ambientActive = true;
    syncAmbientPool(false);
    syncAnimation();
  };

  resize();
  syncAnimation();
  window.addEventListener('resize', resize);
  motion.addEventListener('change', syncAnimation);
  document.addEventListener('visibilitychange', syncAnimation);
  dispose = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    motion.removeEventListener('change', syncAnimation);
    document.removeEventListener('visibilitychange', syncAnimation);
  };
});

onBeforeUnmount(() => dispose?.());
</script>

<template>
  <canvas
    ref="canvasRef"
    class="floating-cherry-blossoms"
    :class="{ 'is-elevated': elevated }"
    aria-hidden="true"
  />
</template>

<style scoped>
.floating-cherry-blossoms {
  position: fixed;
  inset: 0;
  z-index: 20;
  width: 100%;
  height: 100%;
  pointer-events: none;
  user-select: none;
}

.floating-cherry-blossoms.is-elevated {
  z-index: 3010;
}
</style>
