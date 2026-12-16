// Scrolls to a section; used by the mobile menu, which locks page scroll while open.
export function goTo(id) {
  return (e) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    document.documentElement.style.overflow = '';
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }));
    history.replaceState(null, '', `#${id}`);
  };
}
