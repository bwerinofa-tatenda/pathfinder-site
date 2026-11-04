// Keep [data-reveal] content below the fold until it scrolls in. The classes live in global.css.
// The module runs on import; without motion it does nothing at all.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        el.classList.add('is-in');
        window.requestAnimationFrame(() => el.classList.remove('is-pending'));

        let cleaned = false;
        const cleanup = () => {
          if (cleaned) return;
          cleaned = true;
          el.classList.remove('is-in');
          el.removeEventListener('transitionend', onEnd);
          window.clearTimeout(fallback);
        };
        const onEnd = (event: TransitionEvent) => {
          if (event.target === el && event.propertyName === 'clip-path') cleanup();
        };
        el.addEventListener('transitionend', onEnd);
        const fallback = window.setTimeout(cleanup, 1400);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0 },
  );

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    const parent = el.parentElement;
    const siblings = parent
      ? Array.from(parent.children).filter((child) => child.hasAttribute('data-reveal'))
      : [el];
    const order = siblings.indexOf(el);
    el.style.setProperty('--d', String(order < 0 ? 0 : order));

    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('is-pending');
    observer.observe(el);
  });
}

export {};
