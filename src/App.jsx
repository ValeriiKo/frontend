import { useEffect } from 'react'
import homePage from 'virtual:figma-home'

export default function App() {
  useEffect(() => {
    const header = document.querySelector('.vm-header')
    const toggle = header?.querySelector('.vm-mobile-toggle')
    const navigation = header?.querySelector('#vm-navigation')
    const serviceMenu = header?.querySelector('.vm-menu')
    const media = window.matchMedia('(min-width: 681px)')

    if (!header || !toggle || !navigation) return undefined

    const closeNavigation = () => {
      toggle.setAttribute('aria-expanded', 'false')
      toggle.setAttribute('aria-label', 'Открыть меню')
      toggle.textContent = '☰'
      navigation.classList.remove('is-open')
    }

    const onToggle = () => {
      const isOpen = toggle.getAttribute('aria-expanded') !== 'true'
      toggle.setAttribute('aria-expanded', String(isOpen))
      toggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню')
      toggle.textContent = isOpen ? '×' : '☰'
      navigation.classList.toggle('is-open', isOpen)
    }

    const onDocumentClick = (event) => {
      if (!header.contains(event.target)) {
        closeNavigation()
        if (serviceMenu) serviceMenu.open = false
      }
    }

    const onNavigationClick = (event) => {
      if (event.target.closest('a')) {
        closeNavigation()
        if (serviceMenu) serviceMenu.open = false
      }
    }

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (serviceMenu?.open) {
        serviceMenu.open = false
        serviceMenu.querySelector('summary')?.focus()
      } else if (toggle.getAttribute('aria-expanded') === 'true') {
        closeNavigation()
        toggle.focus()
      }
    }

    const onMediaChange = (event) => {
      if (event.matches) closeNavigation()
    }

    toggle.addEventListener('click', onToggle)
    navigation.addEventListener('click', onNavigationClick)
    document.addEventListener('click', onDocumentClick)
    document.addEventListener('keydown', onKeyDown)
    media.addEventListener('change', onMediaChange)

    return () => {
      toggle.removeEventListener('click', onToggle)
      navigation.removeEventListener('click', onNavigationClick)
      document.removeEventListener('click', onDocumentClick)
      document.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', onMediaChange)
    }
  }, [])

  return <div dangerouslySetInnerHTML={{ __html: homePage }} />
}
