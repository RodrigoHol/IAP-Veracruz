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
        <div class="promo-banner-marquee">
          <div class="promo-marquee-track">
            <div class="promo-marquee-group">
              <template v-for="repeatIndex in 2" :key="`primary-${repeatIndex}`">
                <span v-for="(item, itemIndex) in MAESTRIA_PROMO.bannerTickerItems" :key="`p-${repeatIndex}-${itemIndex}`" class="promo-marquee-item">
                  <span class="promo-marquee-sep" aria-hidden="true"></span>
                  <span>{{ item }}</span>
                </span>
              </template>
            </div>
            <div class="promo-marquee-group" aria-hidden="true">
              <template v-for="repeatIndex in 2" :key="`clone-${repeatIndex}`">
                <span v-for="(item, itemIndex) in MAESTRIA_PROMO.bannerTickerItems" :key="`c-${repeatIndex}-${itemIndex}`" class="promo-marquee-item">
                  <span class="promo-marquee-sep"></span>
                  <span>{{ item }}</span>
                </span>
              </template>
            </div>
          </div>
        </div>

        <div class="promo-banner-actions">
          <a
            class="promo-banner-cta"
            :href="MAESTRIA_PROMO.enrollmentUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ MAESTRIA_PROMO.bannerCtaLabel }}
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
  border-bottom: 1px solid rgba(186, 134, 74, 0.45);
  color: #fff;
  background: #122a27;
}

.promo-banner-inner {
  display: flex;
  width: min(var(--content-width), calc(100% - 3rem));
  min-height: 46px;
  margin: 0 auto;
  padding: 0.4rem 0;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.promo-banner-marquee {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 3%, #000 97%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 3%, #000 97%, transparent 100%);
}

.promo-marquee-track {
  display: flex;
  width: max-content;
  align-items: center;
  animation: promo-marquee 24s linear infinite;
}

.promo-top-banner:hover .promo-marquee-track,
.promo-top-banner:focus-within .promo-marquee-track {
  animation-play-state: paused;
}

.promo-marquee-group {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
}

.promo-marquee-item {
  display: inline-flex;
  padding-right: 1.4rem;
  align-items: center;
  gap: 0.7rem;
  color: rgba(255, 255, 255, 0.94);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.promo-marquee-sep {
  width: 6px;
  height: 6px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: #d4aa72;
}

.promo-banner-actions {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.55rem;
}

.promo-banner-cta {
  display: inline-flex;
  min-height: 32px;
  padding: 0 1.1rem;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(226, 191, 143, 0.45);
  border-radius: 999px;
  color: #fff;
  background: #7a1737;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 2px 10px rgba(122, 23, 55, 0.35);
  animation: promo-cta-vibe 3.2s ease-in-out infinite;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;
}

.promo-banner-cta:hover,
.promo-banner-cta:focus-visible {
  animation-play-state: paused;
  border-color: #e2bf8f;
  background: #61112b;
  transform: scale(1.03);
}

.promo-banner-close {
  display: grid;
  width: 28px;
  height: 28px;
  padding: 0;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 50%;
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

@keyframes promo-marquee {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

@keyframes promo-cta-vibe {
  0%,
  62%,
  100% {
    transform: scale(1) rotate(0deg);
    box-shadow: 0 2px 10px rgba(122, 23, 55, 0.35), 0 0 0 0 rgba(212, 170, 114, 0);
  }

  68% {
    transform: scale(1.045) rotate(-1.2deg);
    box-shadow: 0 4px 14px rgba(122, 23, 55, 0.55), 0 0 0 4px rgba(212, 170, 114, 0.28);
  }

  74% {
    transform: scale(1.045) rotate(1.2deg);
  }

  80% {
    transform: scale(1.035) rotate(-0.8deg);
  }

  86% {
    transform: scale(1.02) rotate(0.6deg);
    box-shadow: 0 3px 12px rgba(122, 23, 55, 0.4), 0 0 0 7px rgba(212, 170, 114, 0);
  }
}

@media (max-width: 640px) {
  .promo-banner-inner {
    width: calc(100% - 2rem);
    gap: 0.65rem;
  }

  .promo-marquee-item {
    padding-right: 1.1rem;
    font-size: 0.76rem;
  }

  .promo-banner-cta {
    min-height: 30px;
    padding: 0 0.9rem;
    font-size: 0.73rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .promo-banner-marquee {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .promo-marquee-track {
    width: 100%;
    animation: none;
  }

  .promo-marquee-group[aria-hidden="true"] {
    display: none;
  }

  .promo-marquee-group {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .promo-banner-cta {
    animation: none;
  }

  .promo-banner-enter-active,
  .promo-banner-leave-active {
    transition: none;
  }
}
</style>
