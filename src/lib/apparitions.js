// Les éléments marqués data-apparait se dévoilent une seule fois, quand ils entrent à l'écran.
// Leur état masqué est dans index.css, réservé à ceux qui acceptent les animations.
export function monterApparitions(page) {
  const observateur = new IntersectionObserver(
    (entrees) => {
      for (const { isIntersecting, target } of entrees) {
        if (!isIntersecting) continue
        target.toggleAttribute('data-vu', true)
        observateur.unobserve(target)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  page.querySelectorAll('[data-apparait]').forEach((e) => observateur.observe(e))
  return () => observateur.disconnect()
}
