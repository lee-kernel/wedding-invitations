import type { Directive } from 'vue';

let sharedObserver: IntersectionObserver | null = null;

function getObserver() {
  if (sharedObserver || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return sharedObserver;
  }
  sharedObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in-view');
      sharedObserver?.unobserve(entry.target);
    }
  }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
  return sharedObserver;
}

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.classList.add('scroll-reveal');
    if (binding.value) {
      el.style.setProperty('--reveal-delay', `${binding.value}ms`);
    }
    const observer = getObserver();
    if (!observer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-in-view');
      return;
    }
    observer.observe(el);
  },
  unmounted(el) {
    sharedObserver?.unobserve(el);
  },
};
