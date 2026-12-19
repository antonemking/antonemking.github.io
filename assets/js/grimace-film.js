(() => {
  const film = document.querySelector('.grimace-film video')
  if (!film) return

  const controls = document.querySelector('.grimace-controls')
  const [toggle, expand] = controls.querySelectorAll('button')
  const slider = controls.querySelector('input')
  const label = document.querySelector('.grimace-film [data-focus]')
  const { fps, poster, changes } = JSON.parse(label.dataset.focus)
  const small = matchMedia('(max-width: 768px)')
  const duration = label.textContent
  changes.reverse()

  // Repeat the inset count at reading size on phones. Start with the still
  // frame and follow the displayed video frame through seeks and loops.
  let frame = poster
  function displayCount() {
    const [, count] = changes.find(([start]) => start <= frame)
    const text = small.matches ? count + ' sheep in focus' : duration
    if (text !== label.textContent) label.textContent = text
  }
  function sync(time) {
    frame = Math.floor(time * fps + 0.0001)
    slider.value = frame
    if (small.matches) displayCount()
  }
  displayCount()
  small.addEventListener('change', displayCount)
  film.addEventListener('loadedmetadata', () => {
    slider.max = Math.round(film.duration * fps) - 1
    slider.disabled = false
  })
  film.addEventListener('seeked', () => sync(film.currentTime))
  film.addEventListener('playing', () => {
    sync(film.currentTime)
    if (film.requestVideoFrameCallback) {
      const update = (_, metadata) => {
        sync(metadata.mediaTime)
        film.requestVideoFrameCallback(update)
      }
      film.requestVideoFrameCallback(update)
    } else {
      film.addEventListener('timeupdate', () => sync(film.currentTime))
    }
  }, { once: true })

  // Keep the native control bar off the filmstrip except in native fullscreen.
  function togglePlayback() {
    if (film.paused) film.play().catch(() => { film.controls = true })
    else film.pause()
  }
  function updateToggle() {
    controls.classList.toggle('playing', !film.paused)
    toggle.setAttribute('aria-label', film.paused ? 'Play video' : 'Pause video')
  }
  toggle.addEventListener('click', togglePlayback)
  film.addEventListener('click', () => { if (!film.controls) togglePlayback() })
  film.addEventListener('play', updateToggle)
  film.addEventListener('pause', updateToggle)
  slider.addEventListener('input', () => {
    film.pause()
    film.currentTime = slider.valueAsNumber / fps
  })
  if (document.fullscreenEnabled && film.requestFullscreen) {
    expand.hidden = false
    expand.addEventListener('click', () => film.requestFullscreen().catch(() => { film.controls = true }))
    document.addEventListener('fullscreenchange', () => {
      film.controls = document.fullscreenElement === film
    })
  } else if (film.webkitEnterFullscreen) {
    expand.hidden = false
    expand.addEventListener('click', () => film.webkitEnterFullscreen())
  }
  controls.hidden = false
  film.controls = false

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return

  // Pause offscreen, but leave a viewer's own pause in place.
  let resume = true
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && resume) {
      resume = false
      film.play().catch(() => {})
    } else if (!entry.isIntersecting && !film.paused) {
      resume = true
      film.pause()
    }
  })
  observer.observe(film)
})()
