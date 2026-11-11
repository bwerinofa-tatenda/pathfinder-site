// Draws each [data-draw] route line once, as it scrolls in. The classes live in global.css.
// The module runs on import; with reduced motion it does nothing, so the lines are simply there.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove('is-pending');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0 },
  );

  document.querySelectorAll<HTMLElement>('[data-draw]').forEach((el) => {
    const siblings = Array.from(el.parentElement?.children ?? [el]).filter((child) => child.hasAttribute('data-draw'));
    el.style.setProperty('--d', String(Math.max(0, siblings.indexOf(el))));

    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('is-pending');
    observer.observe(el);
  });
}

export {};
