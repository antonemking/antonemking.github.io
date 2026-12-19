(() => {
  const film = document.querySelector('.grimace-film video')
  if (!film || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return

  // Pause offscreen, but leave a viewer's own pause in place.
  let resume = true
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && resume) {
      resume = false
      film.play().catch(() => {}) // Native controls remain available if autoplay is blocked.
    } else if (!entry.isIntersecting && !film.paused) {
      resume = true
      film.pause()
    }
  })
  observer.observe(film)
})()
