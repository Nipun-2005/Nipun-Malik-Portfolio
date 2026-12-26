import { useEffect } from 'react';

/**
 * Enables progressive reveal animations for `.reveal-item` elements
 * while keeping content visible if IntersectionObserver or reduced-motion disallows it.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const rootEl = document.documentElement;
    rootEl.classList.add('reveal-ready');

    const items = Array.from(document.querySelectorAll('.reveal-item'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      rootEl.classList.remove('reveal-ready');
    };
  }, []);
}
