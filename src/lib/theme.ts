// Light / dark theme. The initial value is set before first paint by the inline
// script in index.html (saved choice first, then the device setting).

export type Theme = 'light' | 'dark'
const KEY = 'tems-theme'

export const currentTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'

function apply(t: Theme) {
  document.documentElement.dataset.theme = t
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f3f5f9' : '#04080f')
}

/** Called by the toggle: switches theme and remembers the choice on this device. */
export function setTheme(t: Theme) {
  apply(t)
  try {
    localStorage.setItem(KEY, t)
  } catch {
    /* storage blocked: the choice still applies for this visit */
  }
}

/** Until the visitor picks a theme, follow the device setting as it changes. */
export function followSystem() {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(KEY)
  } catch {
    /* ignore */
  }
  if (saved) return () => {}
  const mq = window.matchMedia('(prefers-color-scheme: light)')
  const on = () => apply(mq.matches ? 'light' : 'dark')
  mq.addEventListener('change', on)
  return () => mq.removeEventListener('change', on)
}

/** Runs `cb` whenever the theme changes, whatever changed it. */
export function onThemeChange(cb: (t: Theme) => void) {
  const mo = new MutationObserver(() => cb(currentTheme()))
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}
