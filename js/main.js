document.addEventListener('DOMContentLoaded', ()=>{
  const protectedMedia = '.testimonial-card img, .voucher-card img, #modal-img, #product-video'
  document.querySelectorAll(protectedMedia).forEach(media => {
    media.addEventListener('contextmenu', event => event.preventDefault())
    media.draggable = false
  })
  const bgMusic = document.getElementById('bgMusic')
  const musicToggle = document.getElementById('musicToggle')
  const musicPrefKey = 'bgMusicEnabled'

  if (bgMusic && musicToggle) {
    const musicIcon = musicToggle.querySelector('span')
    let enabled = true
    try {
      enabled = localStorage.getItem(musicPrefKey) !== 'false'
    } catch {}

    const updateMusicButton = () => {
      musicIcon.textContent = enabled ? '\u{1F50A}' : '\u{1F507}'
      musicToggle.classList.toggle('is-enabled', enabled)
      musicToggle.setAttribute('aria-pressed', String(enabled))
    }

    const playMusic = async () => {
      if (!bgMusic.src) bgMusic.src = bgMusic.dataset.src
      bgMusic.volume = 0.35
      try {
        await bgMusic.play()
      } catch {
        // A browser may require a user gesture before allowing sound.
      }
    }

    musicToggle.addEventListener('click', () => {
      enabled = !enabled
      try {
        localStorage.setItem(musicPrefKey, String(enabled))
      } catch {}
      updateMusicButton()
      if (enabled) playMusic()
      else bgMusic.pause()
    })

    const startOnInteraction = event => {
      if (musicToggle.contains(event.target)) return
      document.removeEventListener('click', startOnInteraction, true)
      document.removeEventListener('keydown', startOnInteraction, true)
      if (enabled && bgMusic.paused) playMusic()
    }

    updateMusicButton()
    if (enabled) {
      document.addEventListener('click', startOnInteraction, true)
      document.addEventListener('keydown', startOnInteraction, true)
      playMusic()
    }
  }

  const form = document.getElementById('lmpForm')
  const lmpInput = document.getElementById('lmp')
  const result = document.getElementById('result')

  form.addEventListener('submit', e=>{
    e.preventDefault()
    const lmpDay = lmpInput.valueAsNumber
    if(!Number.isFinite(lmpDay)){ result.textContent = 'Por favor ingresa una fecha válida.'; return }

    // Representar ambas fechas locales como días de calendario en UTC.
    const today = new Date()
    const todayDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
    if(lmpDay > todayDay){ result.textContent = 'La fecha no puede ser en el futuro.'; return }

    const msPerDay = 24 * 60 * 60 * 1000
    const diffDays = (todayDay - lmpDay) / msPerDay
    const weeks = Math.floor(diffDays / 7)
    const days = diffDays % 7

    result.innerHTML = `Hace <strong>${weeks}</strong> semanas y <strong>${days}</strong> días.`
  })

  // Modal functionality
  const modal = document.getElementById('modal')
  const modalImg = document.getElementById('modal-img')
  const modalCaption = document.getElementById('modal-caption')
  const closeBtn = document.getElementsByClassName('close')[0]
  let modalTrigger = null
  let previousBodyOverflow = ''
  const testimonialsViewport = document.querySelector('.testimonials-viewport')
  const testimonialsTrack = document.querySelector('.testimonials-track')
  const carouselButtons = document.querySelectorAll('.carousel-btn')
  const productDialog = document.getElementById('product-video-dialog')
  const productVideo = document.getElementById('product-video')
  const productVideoError = document.getElementById('product-video-error')
  const productVideoPlaybackError = document.getElementById('product-video-playback-error')
  const openProductVideo = document.getElementById('open-product-video')
  const closeProductVideo = document.getElementById('close-product-video')

  const videoOptions = productDialog.querySelectorAll('input[name=product-video-choice]')

  const playProductVideo = option => {
    productVideoPlaybackError.hidden = true
    if (productVideo.getAttribute('src') !== option.value) {
      productVideo.pause()
      productVideoError.hidden = true
      productVideo.src = option.value
    }
    productVideo.play().catch(error => {
      if (productDialog.open && option.checked && error.name === 'NotAllowedError') {
        productVideoPlaybackError.hidden = false
      }
    })
  }

  openProductVideo.addEventListener('click', () => {
    productDialog.showModal()
    closeProductVideo.focus()
    videoOptions[0].checked = true
    playProductVideo(videoOptions[0])
  })

  videoOptions.forEach(option => {
    option.addEventListener('change', () => playProductVideo(option))
  })

  closeProductVideo.addEventListener('click', () => productDialog.close())
  productDialog.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      e.preventDefault()
      productDialog.close()
    }
  })
  productDialog.addEventListener('click', e => {
    if (e.target !== productDialog) return
    const rect = productDialog.getBoundingClientRect()
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
      productDialog.close()
    }
  })
  productDialog.addEventListener('close', () => {
    productVideo.pause()
    openProductVideo.focus()
  })
  productVideo.addEventListener('error', () => {
    productVideoError.hidden = false
  })
  productVideo.addEventListener('loadeddata', () => {
    productVideoError.hidden = true
  })
  productVideo.addEventListener('playing', () => {
    productVideoPlaybackError.hidden = true
  })

  const updateCarouselButtons = () => {
    if (!testimonialsViewport || !testimonialsTrack || carouselButtons.length === 0) return

    const maxScroll = testimonialsTrack.scrollWidth - testimonialsViewport.clientWidth
    const currentScroll = testimonialsViewport.scrollLeft

    carouselButtons.forEach(button => {
      if (button.dataset.direction === 'prev') {
        button.disabled = currentScroll <= 4
      } else {
        button.disabled = currentScroll >= maxScroll - 4
      }
    })
  }

  const scrollTestimonials = direction => {
    if (!testimonialsViewport || !testimonialsTrack) return

    const firstItem = testimonialsTrack.querySelector('.testimonial-card')
    const gap = parseFloat(getComputedStyle(testimonialsTrack).columnGap) || 0
    const step = firstItem ? firstItem.getBoundingClientRect().width + gap : testimonialsViewport.clientWidth * 0.8
    const cardsPerClick = window.matchMedia('(max-width: 640px)').matches ? 1 : 2
    const offset = step * cardsPerClick * (direction === 'next' ? 1 : -1)

    testimonialsViewport.scrollBy({ left: offset, behavior: 'smooth' })
  }

  const openImage = (img, trigger) => {
    modalTrigger = trigger
    previousBodyOverflow = document.body.style.overflow
    modalImg.src = img.dataset.full || img.src
    modalImg.alt = img.alt
    modalCaption.textContent = img.alt
    modal.setAttribute('aria-hidden', 'false')
    modal.style.display = 'block'
    document.body.style.overflow = 'hidden'
    closeBtn.focus()
  }

  const closeImage = () => {
    modal.style.display = 'none'
    modal.setAttribute('aria-hidden', 'true')
    document.body.style.overflow = previousBodyOverflow
    if (modalTrigger) modalTrigger.focus()
  }

  document.querySelectorAll('.testimonial-card, .voucher-card').forEach(button => {
    button.addEventListener('click', () => {
      openImage(button.querySelector('img'), button)
    })
  })

  carouselButtons.forEach(button => {
    button.addEventListener('click', () => {
      scrollTestimonials(button.dataset.direction)
    })
  })

  if (testimonialsViewport) {
    testimonialsViewport.addEventListener('scroll', updateCarouselButtons)
    window.addEventListener('resize', updateCarouselButtons)
    updateCarouselButtons()
  }

  closeBtn.addEventListener('click', closeImage)

  document.addEventListener('keydown', e => {
    if (modal.getAttribute('aria-hidden') === 'true') return
    if (e.key === 'Escape') closeImage()
    if (e.key === 'Tab') {
      e.preventDefault()
      closeBtn.focus()
    }
  })

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeImage()
    }
  })
})