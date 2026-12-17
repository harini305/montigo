export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Runs fn once, when the section's reveal starts (or at once when motion is reduced).
export function onSeen(el, fn) {
  const s = el.closest('section'); if (s.dataset.seen) { fn(); return () => {}; }
  s.addEventListener('seen', fn, { once: true }); return () => s.removeEventListener('seen', fn);
}
