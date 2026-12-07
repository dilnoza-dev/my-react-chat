// Ilovani o'rnatish holati.
// Android/Chrome brauzer "beforeinstallprompt" hodisasini yuboradi: uni ushlab qolib,
// o'zimizning tugma bosilganda tizimning "O'rnatish" oynasini chiqaramiz.
// Hodisa React ishga tushishidan oldin kelishi mumkin, shuning uchun tinglovchi
// shu modul import qilinganda (main.jsx'da) darhol o'rnatiladi.

let deferredPrompt = null
let installed = false
const listeners = new Set()
const emit = () => listeners.forEach((l) => l())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt = e
    emit()
  })
  window.addEventListener('appinstalled', () => {
    installed = true
    deferredPrompt = null
    emit()
  })
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getSnapshot() {
  return installed ? 'installed' : deferredPrompt ? 'ready' : 'none'
}

// Tizimning o'rnatish oynasini ochadi. true — foydalanuvchi o'rnatdi.
export async function promptInstall() {
  if (!deferredPrompt) return false
  const e = deferredPrompt
  deferredPrompt = null
  emit()
  await e.prompt()
  const { outcome } = await e.userChoice
  if (outcome === 'accepted') {
    installed = true
    emit()
  }
  return outcome === 'accepted'
}

// Ilova allaqachon o'rnatilgan va ekrandagi ikonkadan ochilganmi
export function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  )
}

export function getPlatform() {
  const ua = window.navigator.userAgent
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1)
  if (isIOS) return 'ios'
  if (/Android/i.test(ua)) return 'android'
  return 'desktop'
}
