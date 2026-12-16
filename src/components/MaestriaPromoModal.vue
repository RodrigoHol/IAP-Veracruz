<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useMaestriaPromo } from '../composables/useMaestriaPromo'
import { MAESTRIA_PROMO } from '../utils/promo'

const baseUrl = import.meta.env.BASE_URL
const { isModalOpen, initPromoLifecycle, closePromoModal, cleanupPromoLifecycle } = useMaestriaPromo()

const dialogRef = ref(null)
const closeButtonRef = ref(null)
let previousActiveElement = null
let previousBodyOverflow = ''
let ctaCloseTimer = null

const clearCtaTimer = () => {
  if (ctaCloseTimer) {
    clearTimeout(ctaCloseTimer)
    ctaCloseTimer = null
  }
}

const unlockBodyScroll = () => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = previousBodyOverflow
}

const handleKeydown = (event) => {
  if (event.key === 'Escape' && isModalOpen.value) {
    event.preventDefault()
    closePromoModal()
  }
}

const handleCtaClick = () => {
  clearCtaTimer()
  ctaCloseTimer = setTimeout(() => {
    closePromoModal()
  }, 150)
}

watch(isModalOpen, async (open) => {
  if (typeof document === 'undefined') return

  if (open) {
    previousActiveElement = document.activeElement
    previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    await nextTick()
    if (closeButtonRef.value) {
      closeButtonRef.value.focus()
    } else {
      dialogRef.value?.focus()
    }
  } else {
    unlockBodyScroll()
    if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
      previousActiveElement.focus()
    }
    previousActiveElement = null
  }
})

onMounted(() => {
  initPromoLifecycle()
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  clearCtaTimer()
  cleanupPromoLifecycle()
  if (typeof document !== 'undefined') {
    document.removeEventListener('keydown', handleKeydown)
    if (isModalOpen.value) {
      unlockBodyScroll()
    }
  }
})
</script>

<template>
  <Transition name="promo-modal">
    <div
      v-if="isModalOpen"
      class="promo-overlay"
      role="presentation"
      @click.self="closePromoModal"
    >
      <section
        ref="dialogRef"
        class="promo-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-modal-title"
        tabindex="-1"
      >
        <h2 id="promo-modal-title" class="visually-hidden">
          {{ MAESTRIA_PROMO.prefix }} {{ MAESTRIA_PROMO.title }} — {{ MAESTRIA_PROMO.ctaLabel }}
        </h2>

        <button
          ref="closeButtonRef"
          class="promo-close"
          type="button"
          aria-label="Cerrar anuncio de inscripción"
          @click="closePromoModal"
        >
          <span class="material-icon" aria-hidden="true">close</span>
        </button>

        <div class="promo-poster-stage">
          <img
            class="promo-flyer-img"
            :src="`${baseUrl}${MAESTRIA_PROMO.flyerImage}`"
            :alt="MAESTRIA_PROMO.flyerAlt"
            :width="MAESTRIA_PROMO.flyerWidth"
            :height="MAESTRIA_PROMO.flyerHeight"
            decoding="async"
          />

          <div class="promo-poster-action-zone">
            <a
              class="promo-poster-cta"
              :href="MAESTRIA_PROMO.enrollmentUrl"
              target="_blank"
              rel="noopener noreferrer"
              @click="handleCtaClick"
            >
              <span>{{ MAESTRIA_PROMO.ctaLabel }}</span>
              <span class="material-icon" aria-hidden="true">arrow_outward</span>
            </a>
          </div>
        </div>

        <footer class="promo-footer-bar">
          <RouterLink
            class="promo-secondary-link"
            :to="MAESTRIA_PROMO.secondaryRoute"
            @click="closePromoModal"
          >
            {{ MAESTRIA_PROMO.secondaryLabel }}
          </RouterLink>
          <button
            class="promo-dismiss-btn"
            type="button"
            @click="closePromoModal"
          >
            Continuar navegando
          </button>
        </footer>
      </section>
    </div>
  </Transition>
</template>

<style scoped>
.promo-overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: grid;
  padding: 0.75rem;
  place-items: center;
  background: rgba(18, 42, 39, 0.7);
  backdrop-filter: blur(4px);
}

.promo-dialog {
  position: relative;
  width: min(460px, calc(100vw - 1.5rem), calc((100dvh - 6.5rem) * 0.75));
  min-width: 280px;
  max-height: calc(100dvh - 1.5rem);
  overflow-y: auto;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  color: var(--color-ink);
  background: var(--color-surface);
  box-shadow: 0 24px 60px rgba(18, 42, 39, 0.36);
}

:root[data-theme="dark"] .promo-dialog {
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
}

.promo-close {
  position: absolute;
  z-index: 3;
  top: 0.65rem;
  right: 0.65rem;
  display: grid;
  width: 2.2rem;
  height: 2.2rem;
  padding: 0;
  place-items: center;
  border: 1px solid rgba(24, 51, 47, 0.22);
  border-radius: 50%;
  color: #18332f;
  background: rgba(252, 251, 248, 0.94);
  box-shadow: 0 4px 12px rgba(18, 42, 39, 0.22);
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease;
}

.promo-close:hover {
  border-color: #7a1737;
  color: #7a1737;
  background: #fff;
}

.promo-close .material-icon {
  font-size: 1.2rem;
}

.promo-poster-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  container-type: inline-size;
  overflow: hidden;
  background: #f2ebe0;
}

.promo-flyer-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.promo-poster-action-zone {
  position: absolute;
  z-index: 2;
  top: 49.5%;
  left: 7.5%;
  display: flex;
  width: 32.5%;
  height: 21%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2.2cqw;
}

.promo-poster-cta {
  display: inline-flex;
  width: 100%;
  padding: 3.1cqw 3.4cqw;
  align-items: center;
  justify-content: center;
  gap: 1.4cqw;
  border: 1.5px solid rgba(255, 255, 255, 0.5);
  border-radius: 2.4cqw;
  color: #fff;
  background: #7a1737;
  box-shadow: 0 10px 24px rgba(18, 42, 39, 0.36);
  font-size: 3.5cqw;
  font-weight: 700;
  line-height: 1.15;
  text-align: center;
  text-decoration: none;
  transition: background-color 180ms ease;
}

.promo-poster-cta:hover {
  background: #5d0f28;
}

.promo-poster-cta .material-icon {
  font-size: 3.7cqw;
}

.promo-footer-bar {
  display: flex;
  padding: 0.7rem 1rem;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem 0.9rem;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
}

.promo-secondary-link,
.promo-dismiss-btn {
  padding: 0.25rem 0;
  border: 0;
  background: transparent;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
}

.promo-secondary-link {
  color: var(--color-primary-text);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.promo-dismiss-btn {
  color: var(--color-muted);
}

.promo-dismiss-btn:hover {
  color: var(--color-green-text);
}

.promo-modal-enter-active,
.promo-modal-leave-active {
  transition: opacity 200ms ease;
}

.promo-modal-enter-active .promo-dialog,
.promo-modal-leave-active .promo-dialog {
  transition: transform 200ms ease, opacity 200ms ease;
}

.promo-modal-enter-from,
.promo-modal-leave-to {
  opacity: 0;
}

.promo-modal-enter-from .promo-dialog,
.promo-modal-leave-to .promo-dialog {
  opacity: 0;
  transform: translateY(10px) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .promo-modal-enter-active,
  .promo-modal-leave-active,
  .promo-modal-enter-active .promo-dialog,
  .promo-modal-leave-active .promo-dialog {
    transition: none;
  }
}
</style>
