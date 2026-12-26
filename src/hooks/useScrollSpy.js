import { useEffect, useState } from 'react';

/**
 * Tracks the currently active section ID and syncs `aria-current="true"`
 * using CSS `scroll-target-group` when supported, or IntersectionObserver fallback.
 */
export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    if (!sectionIds.length) return undefined;

    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncFromTargetCurrent = () => {
        const currentLink = document.querySelector('.primary-nav a:target-current');
        if (currentLink) {
          const href = currentLink.getAttribute('href') || '';
          const id = href.replace(/^#/, '');
          if (id) setActiveId(id);
        }
      };

      syncFromTargetCurrent();
      document.addEventListener('scrollend', syncFromTargetCurrent, { passive: true });
      return () => document.removeEventListener('scrollend', syncFromTargetCurrent);
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
