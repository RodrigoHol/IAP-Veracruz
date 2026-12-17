import { ref } from 'vue'
import {
  PROMO_MODAL_DELAY_MS,
  markPromoBannerDismissed,
  markPromoModalSeen,
  shouldShowPromoBanner,
  shouldShowPromoModal,
} from '../utils/promo'

const isModalOpen = ref(false)
const isBannerVisible = ref(false)
let initialized = false
let openTimer = null

const getBrowserSessionStorage = () => {
  if (typeof window === 'undefined') return null
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

const clearOpenTimer = () => {
  if (openTimer) {
    clearTimeout(openTimer)
    openTimer = null
  }
}

const initPromoLifecycle = () => {
  if (initialized) return
  initialized = true

  const storage = getBrowserSessionStorage()
  if (shouldShowPromoModal(storage)) {
    openTimer = setTimeout(() => {
      openTimer = null
      markPromoModalSeen(getBrowserSessionStorage())
      isModalOpen.value = true
      isBannerVisible.value = false
    }, PROMO_MODAL_DELAY_MS)
  } else {
    isBannerVisible.value = shouldShowPromoBanner(storage)
  }
}

const closePromoModal = () => {
  clearOpenTimer()
  const storage = getBrowserSessionStorage()
  markPromoModalSeen(storage)
  isModalOpen.value = false
  isBannerVisible.value = shouldShowPromoBanner(storage)
}

const dismissPromoBanner = () => {
  const storage = getBrowserSessionStorage()
  markPromoBannerDismissed(storage)
  isBannerVisible.value = false
}

const cleanupPromoLifecycle = () => {
  clearOpenTimer()
  initialized = false
}

export const useMaestriaPromo = () => ({
  isModalOpen,
  isBannerVisible,
  initPromoLifecycle,
  closePromoModal,
  dismissPromoBanner,
  cleanupPromoLifecycle,
})
