<script setup>
import { RouterLink } from 'vue-router'
import { acervoSections, homeAcervoMedia } from '../data/institution'

const baseUrl = import.meta.env.BASE_URL
</script>

<template>
  <section id="acervo" class="library section-shell">
    <div class="library-photo">
      <div class="library-photo-frame">
        <img
          :src="`${baseUrl}${homeAcervoMedia.image}`"
          :alt="homeAcervoMedia.alt"
          :width="homeAcervoMedia.width"
          :height="homeAcervoMedia.height"
          loading="lazy"
          decoding="async"
        />
        <span class="library-photo-note">{{ homeAcervoMedia.note }}</span>
      </div>
    </div>

    <div class="library-copy">
      <p class="section-kicker">Acervo de información</p>
      <h2>Ideas que abren <em>nuevos caminos.</em></h2>
      <p>
        Explora nuestras Cápsulas, conoce la convocatoria abierta de la revista Transforma Veracruz y consulta próximamente la Biblioteca virtual.
      </p>

      <div class="acervo-shortcuts" role="list" aria-label="Apartados de Acervo de información">
        <RouterLink
          v-for="item in acervoSections"
          :key="item.id"
          class="acervo-shortcut"
          role="listitem"
          :to="{ path: '/acervo', hash: item.hash }"
        >
          <span class="shortcut-icon" aria-hidden="true">
            <span class="material-icon">{{ item.icon }}</span>
          </span>
          <span class="shortcut-copy">
            <strong>{{ item.title }}</strong>
            <small :class="{ 'is-open': item.id === 'Transforma-Veracruz' }">{{ item.status }}</small>
          </span>
          <span class="material-icon shortcut-arrow" aria-hidden="true">arrow_outward</span>
        </RouterLink>
      </div>

      <RouterLink class="library-link" to="/acervo">
        Explorar acervo de información
        <span class="material-icon" aria-hidden="true">arrow_outward</span>
      </RouterLink>
      <span class="library-index" aria-hidden="true">02 — ACERVO</span>
    </div>
  </section>
</template>

<style scoped>
.section-shell {
  width: min(var(--content-width), calc(100% - 3rem));
  margin: 0 auto;
}

.library {
  display: grid;
  padding: 7rem 0;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: clamp(3rem, 7vw, 6rem);
}

.library-photo {
  position: relative;
  padding: 0 1rem 1rem 0;
}

.library-photo::before {
  position: absolute;
  top: 1rem;
  right: 0;
  bottom: 0;
  left: 1rem;
  border: 1px solid var(--color-border);
  content: "";
}

.library-photo-frame {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--color-surface-muted);
}

.library-photo-frame::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(18, 42, 39, 0) 45%, rgba(18, 42, 39, 0.78) 100%);
  content: "";
  pointer-events: none;
}

.library-photo-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.library-photo-note {
  position: absolute;
  z-index: 1;
  right: 1.5rem;
  bottom: 1.35rem;
  left: 1.5rem;
  color: #fff;
  font-size: 1.05rem;
  font-style: italic;
  text-align: right;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
}

.library-copy {
  position: relative;
  padding-bottom: 2.2rem;
}

.section-kicker {
  margin: 0 0 0.8rem;
  color: var(--color-secondary-text);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

h2 {
  margin: 0;
  color: var(--color-green-text);
  font-family: var(--font-heading);
  font-size: clamp(2.4rem, 4.2vw, 3.8rem);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 1.02;
}

h2 em {
  color: var(--color-primary-text);
  font-weight: 400;
}

.library-copy > p:not(.section-kicker) {
  max-width: 460px;
  margin: 1.15rem 0 0;
  color: var(--color-muted);
  font-size: 0.95rem;
  line-height: 1.75;
}

.acervo-shortcuts {
  display: grid;
  margin-top: 1.5rem;
  gap: 0.65rem;
}

.acervo-shortcut {
  display: flex;
  padding: 0.75rem 0.9rem;
  align-items: center;
  gap: 0.85rem;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-green-text);
  text-decoration: none;
  transition: border-color 180ms ease, background-color 180ms ease, transform 180ms ease;
}

.acervo-shortcut:hover {
  transform: translateX(3px);
  border-color: var(--color-primary);
  background: var(--color-surface-soft);
}

.shortcut-icon {
  display: grid;
  width: 2.3rem;
  height: 2.3rem;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 3px;
  color: var(--color-primary-text);
  background: var(--color-surface-soft);
}

.shortcut-copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 0.12rem;
}

.shortcut-copy strong {
  font-size: 0.88rem;
  font-weight: 700;
  line-height: 1.25;
}

.shortcut-copy small {
  color: var(--color-muted);
  font-size: 0.72rem;
  font-weight: 600;
}

.shortcut-copy small.is-open {
  color: var(--color-primary-text);
}

.shortcut-arrow {
  flex: 0 0 auto;
  color: var(--color-muted);
  font-size: 1.1rem;
  transition: color 180ms ease;
}

.acervo-shortcut:hover .shortcut-arrow {
  color: var(--color-primary-text);
}

.library-link {
  display: inline-flex;
  margin-top: 1.5rem;
  padding: 0.85rem 0;
  align-items: center;
  gap: 1.5rem;
  border-bottom: 1px solid var(--color-primary);
  color: var(--color-primary-text);
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
}

.library-index {
  position: absolute;
  right: 0;
  bottom: 0;
  color: #96978e;
  font-size: 0.65rem;
  letter-spacing: 0.15em;
}

@media (max-width: 860px) {
  .library {
    padding: 5rem 0;
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .library-copy {
    padding-bottom: 2.5rem;
  }
}

@media (max-width: 600px) {
  .section-shell {
    width: calc(100% - 2rem);
  }
}
</style>
