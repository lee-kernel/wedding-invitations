<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';

type PreviewPhoto = { src: string; alt: string };

const props = defineProps<{ photos: PreviewPhoto[]; modelValue: number | null }>();
const emit = defineEmits<{ 'update:modelValue': [value: number | null] }>();

const dialogRef = ref<HTMLElement | null>(null);
const closeButton = ref<HTMLButtonElement | null>(null);
const previewImage = ref<HTMLImageElement | null>(null);
const zoomScale = ref(1);
const offsetX = ref(0);
const offsetY = ref(0);
const swipeOffsetX = ref(0);
const smoothTransform = ref(false);

const hasPrev = computed(() => props.modelValue !== null && props.modelValue > 0);
const hasNext = computed(() => props.modelValue !== null && props.modelValue < props.photos.length - 1);

const imageTransform = computed(() => ({
  transform: `translate3d(${offsetX.value + swipeOffsetX.value}px, ${offsetY.value}px, 0) scale(${zoomScale.value})`,
}));

let previousFocus: HTMLElement | null = null;
let previousOverflow = '';
let gesture: 'pinch' | 'pan' | 'swipe' | null = null;
let initialDistance = 0;
let initialScale = 1;
let initialX = 0;
let initialY = 0;
let initialOffsetX = 0;
let initialOffsetY = 0;
let movedDuringTouch = false;
let lastTapTime = 0;
let lastTapX = 0;
let lastTapY = 0;
let mousePanning = false;

function close() {
  emit('update:modelValue', null);
}

function resetZoom(animate = false) {
  smoothTransform.value = animate;
  zoomScale.value = 1;
  offsetX.value = 0;
  offsetY.value = 0;
  swipeOffsetX.value = 0;
}

function goPrev() {
  if (!hasPrev.value || props.modelValue === null) return;
  resetZoom(false);
  emit('update:modelValue', props.modelValue - 1);
}

function goNext() {
  if (!hasNext.value || props.modelValue === null) return;
  resetZoom(false);
  emit('update:modelValue', props.modelValue + 1);
}

function clampPan() {
  if (zoomScale.value <= 1 || !previewImage.value) {
    offsetX.value = 0;
    offsetY.value = 0;
    return;
  }
  const maxX = previewImage.value.clientWidth * (zoomScale.value - 1) / 2;
  const maxY = previewImage.value.clientHeight * (zoomScale.value - 1) / 2;
  offsetX.value = Math.max(-maxX, Math.min(maxX, offsetX.value));
  offsetY.value = Math.max(-maxY, Math.min(maxY, offsetY.value));
}

function setZoom(value: number, animate = false) {
  smoothTransform.value = animate;
  zoomScale.value = Math.max(1, Math.min(4, Number(value.toFixed(2))));
  clampPan();
}

function toggleDoubleZoom() {
  if (zoomScale.value > 1.05) {
    resetZoom(true);
  } else {
    setZoom(2.2, true);
  }
}

function touchDistance(touches: TouchList) {
  const first = touches[0];
  const second = touches[1];
  if (!first || !second) return 0;
  return Math.hypot(second.clientX - first.clientX, second.clientY - first.clientY);
}

function startPan(clientX: number, clientY: number) {
  smoothTransform.value = false;
  initialX = clientX;
  initialY = clientY;
  initialOffsetX = offsetX.value;
  initialOffsetY = offsetY.value;
}

function handleTouchStart(event: TouchEvent) {
  if (event.touches.length >= 2) {
    smoothTransform.value = false;
    gesture = 'pinch';
    movedDuringTouch = true;
    swipeOffsetX.value = 0;
    initialDistance = touchDistance(event.touches);
    initialScale = zoomScale.value;
  } else if (event.touches.length === 1) {
    const touch = event.touches[0];
    if (!touch) return;
    movedDuringTouch = false;
    startPan(touch.clientX, touch.clientY);
    gesture = zoomScale.value > 1 ? 'pan' : 'swipe';
  }
}

function handleTouchMove(event: TouchEvent) {
  if (gesture === 'pinch' && event.touches.length >= 2 && initialDistance > 0) {
    setZoom(initialScale * touchDistance(event.touches) / initialDistance, false);
  } else if (event.touches.length === 1) {
    const touch = event.touches[0];
    if (!touch) return;
    const dx = touch.clientX - initialX;
    const dy = touch.clientY - initialY;
    if (Math.hypot(dx, dy) > 8) movedDuringTouch = true;

    if (gesture === 'pan') {
      offsetX.value = initialOffsetX + dx;
      offsetY.value = initialOffsetY + dy;
      clampPan();
    } else if (gesture === 'swipe') {
      const atBoundary = (dx > 0 && !hasPrev.value) || (dx < 0 && !hasNext.value);
      swipeOffsetX.value = atBoundary ? dx * 0.26 : dx;
    }
  }
}

function handleTouchEnd(event: TouchEvent) {
  if (event.touches.length === 1 && zoomScale.value > 1) {
    const touch = event.touches[0];
    if (touch) {
      gesture = 'pan';
      startPan(touch.clientX, touch.clientY);
    }
    return;
  }

  if (event.touches.length === 0) {
    if (gesture === 'swipe') {
      const delta = swipeOffsetX.value;
      if (delta <= -52 && hasNext.value) {
        goNext();
        gesture = null;
        return;
      }
      if (delta >= 52 && hasPrev.value) {
        goPrev();
        gesture = null;
        return;
      }
      if (delta !== 0) {
        smoothTransform.value = true;
        swipeOffsetX.value = 0;
      }
    }

    if (!movedDuringTouch && event.changedTouches.length === 1) {
      const touch = event.changedTouches[0]!;
      const now = Date.now();
      if (now - lastTapTime < 280 && Math.hypot(touch.clientX - lastTapX, touch.clientY - lastTapY) < 30) {
        lastTapTime = 0;
        toggleDoubleZoom();
      } else {
        lastTapTime = now;
        lastTapX = touch.clientX;
        lastTapY = touch.clientY;
      }
    }

    gesture = null;
    clampPan();
  }
}

function handleMouseDown(event: MouseEvent) {
  if (event.button !== 0 || zoomScale.value <= 1) return;
  event.preventDefault();
  mousePanning = true;
  startPan(event.clientX, event.clientY);
}

function handleMouseMove(event: MouseEvent) {
  if (!mousePanning) return;
  offsetX.value = initialOffsetX + event.clientX - initialX;
  offsetY.value = initialOffsetY + event.clientY - initialY;
  clampPan();
}

function stopMousePan() {
  mousePanning = false;
}

function handleWheel(event: WheelEvent) {
  const delta = -event.deltaY * 0.0025;
  if (delta === 0) return;
  setZoom(zoomScale.value + delta, false);
}

function focusables() {
  return [...(dialogRef.value?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? [])];
}

function handleKeydown(event: KeyboardEvent) {
  if (props.modelValue === null) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    close();
    return;
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    goPrev();
    return;
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    goNext();
    return;
  }
  if (event.key === '+' || event.key === '=') {
    event.preventDefault();
    setZoom(zoomScale.value + 0.5, true);
    return;
  }
  if (event.key === '-') {
    event.preventDefault();
    setZoom(zoomScale.value - 0.5, true);
    return;
  }
  if (event.key === 'Tab') {
    const items = focusables();
    if (!items.length) return;
    const first = items[0]!;
    const last = items.at(-1)!;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

watch(() => props.modelValue, async (value, previous) => {
  resetZoom(false);
  mousePanning = false;
  if (value !== null && previous === null) {
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeydown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', stopMousePan);
    await nextTick();
    closeButton.value?.focus({ preventScroll: true });
  } else if (value === null && previous !== null) {
    document.body.style.overflow = previousOverflow;
    document.removeEventListener('keydown', handleKeydown);
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', stopMousePan);
    previousFocus?.focus({ preventScroll: true });
  }
});

onBeforeUnmount(() => {
  document.body.style.overflow = previousOverflow;
  document.removeEventListener('keydown', handleKeydown);
  window.removeEventListener('mousemove', handleMouseMove);
  window.removeEventListener('mouseup', stopMousePan);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="photo-lightbox">
      <div
        v-if="modelValue !== null && photos[modelValue]"
        ref="dialogRef"
        class="photo-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="婚纱照全屏预览"
        @click.self="close"
      >
        <div class="photo-lightbox-counter" aria-live="polite">
          {{ String(modelValue + 1).padStart(2, '0') }} <span>/ {{ String(photos.length).padStart(2, '0') }}</span>
        </div>

        <button ref="closeButton" class="photo-lightbox-close" type="button" aria-label="关闭照片预览" @click="close">×</button>

        <button
          v-if="photos.length > 1"
          class="photo-lightbox-nav photo-lightbox-prev"
          type="button"
          :disabled="!hasPrev"
          aria-label="上一张照片"
          @click="goPrev"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
        </button>

        <figure>
          <div
            class="photo-lightbox-stage"
            :class="{ 'is-zoomed': zoomScale > 1, 'is-panning': mousePanning }"
            @click.self="close"
            @dblclick.prevent="toggleDoubleZoom"
            @wheel.prevent="handleWheel"
            @mousedown="handleMouseDown"
            @touchstart="handleTouchStart"
            @touchmove.prevent="handleTouchMove"
            @touchend="handleTouchEnd"
            @touchcancel="handleTouchEnd"
          >
            <img
              ref="previewImage"
              :key="photos[modelValue].src"
              :src="photos[modelValue].src"
              :alt="photos[modelValue].alt"
              :class="{ 'is-smooth': smoothTransform }"
              :style="imageTransform"
              draggable="false"
            />
          </div>
          <figcaption>{{ photos[modelValue].alt }} · 左右滑动切图 · 双击或双指缩放</figcaption>
        </figure>

        <button
          v-if="photos.length > 1"
          class="photo-lightbox-nav photo-lightbox-next"
          type="button"
          :disabled="!hasNext"
          aria-label="下一张照片"
          @click="goNext"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </button>

        <div class="photo-lightbox-zoom" aria-label="照片缩放控制">
          <button type="button" :disabled="zoomScale <= 1" aria-label="缩小照片" @click="setZoom(zoomScale - 0.5, true)">−</button>
          <output aria-live="polite" @click="resetZoom(true)">{{ Math.round(zoomScale * 100) }}%</output>
          <button type="button" :disabled="zoomScale >= 4" aria-label="放大照片" @click="setZoom(zoomScale + 0.5, true)">+</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
