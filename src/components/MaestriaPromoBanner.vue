<script setup>
import { useMaestriaPromo } from '../composables/useMaestriaPromo'
import { MAESTRIA_PROMO } from '../utils/promo'

const { isBannerVisible, dismissPromoBanner } = useMaestriaPromo()
</script>

<template>
  <Transition name="promo-banner">
    <div
      v-if="isBannerVisible"
      class="promo-top-banner"
      role="region"
      aria-label="Aviso de inscripción a la Maestría en Administración Pública"
    >
      <div class="promo-banner-inner">
        <div class="promo-banner-copy">
          <span class="promo-banner-dot" aria-hidden="true"></span>
          <p>{{ MAESTRIA_PROMO.bannerText }}</p>
        </div>

        <div class="promo-banner-actions">
          <a
            class="promo-banner-cta"
            :href="MAESTRIA_PROMO.enrollmentUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{{ MAESTRIA_PROMO.bannerCtaLabel }}</span>
            <span class="material-icon" aria-hidden="true">arrow_outward</span>
          </a>
          <button
            class="promo-banner-close"
            type="button"
            aria-label="Ocultar aviso de Maestría"
            @click="dismissPromoBanner"
          >
            <span class="material-icon" aria-hidden="true">close</span>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.promo-top-banner {
  border-bottom: 1px solid rgba(186, 134, 74, 0.4);
  color: #fff;
  background: #122a27;
}

.promo-banner-inner {
  display: flex;
  width: min(var(--content-width), calc(100% - 3rem));
  min-height: 44px;
  margin: 0 auto;
  padding: 0.45rem 0;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
}

.promo-banner-copy {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 0.55rem;
}

.promo-banner-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: #d4aa72;
}

.promo-banner-copy p {
  margin: 0;
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1.35;
}

.promo-banner-actions {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.55rem;
}

.promo-banner-cta {
  display: inline-flex;
  min-height: 30px;
  padding: 0 0.75rem;
  align-items: center;
  gap: 0.3rem;
  border-radius: 3px;
  color: #fff;
  background: #7a1737;
  font-size: 0.74rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 160ms ease;
}

.promo-banner-cta:hover {
  background: #61112b;
}

.promo-banner-cta .material-icon {
  font-size: 0.95rem;
}

.promo-banner-close {
  display: grid;
  width: 28px;
  height: 28px;
  padding: 0;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 3px;
  color: rgba(255, 255, 255, 0.82);
  background: transparent;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    color 160ms ease,
    background-color 160ms ease;
}

.promo-banner-close:hover {
  border-color: rgba(255, 255, 255, 0.5);
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
}

.promo-banner-close .material-icon {
  font-size: 1rem;
}

.promo-banner-enter-active,
.promo-banner-leave-active {
  transition: opacity 180ms ease;
}

.promo-banner-enter-from,
.promo-banner-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .promo-banner-inner {
    width: calc(100% - 2rem);
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .promo-banner-copy {
    flex: 1 1 100%;
  }

  .promo-banner-actions {
    width: 100%;
    justify-content: space-between;
  }
}

@media (prefers-reduced-motion: reduce) {
  .promo-banner-enter-active,
  .promo-banner-leave-active {
    transition: none;
  }
}
</style>
