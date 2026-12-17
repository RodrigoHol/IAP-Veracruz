<script setup>
import AboutSection from '../components/AboutSection.vue'
import PageBanner from '../components/PageBanner.vue'
import { sectionBanners } from '../data/institution'
</script>

<template>
  <div class="page">
    <PageBanner :image="sectionBanners.about">
      <p class="eyebrow">IAP Veracruz · Fundado en 1973</p>
      <h1>Conócenos</h1>
      <p class="hero-lead">
        Más de cinco décadas impulsando la profesionalización de las personas del sector público y el fortalecimiento de la gestión gubernamental en Veracruz.
      </p>

      <nav class="page-anchors" aria-label="Secciones de Conócenos">
        <a href="#instituto">
          <span>Presentación</span>
          <span class="material-icon" aria-hidden="true">south</span>
        </a>
        <a href="#principios">
          <span>Principios</span>
          <span class="material-icon" aria-hidden="true">south</span>
        </a>
        <a href="#instalaciones">
          <span>Instalaciones</span>
          <span class="material-icon" aria-hidden="true">south</span>
        </a>
      </nav>
    </PageBanner>

    <AboutSection />
  </div>
</template>

<style scoped>
.eyebrow {
  margin: 0 0 0.85rem;
  color: var(--banner-kicker);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: var(--banner-heading);
  font-family: var(--font-heading);
  font-size: clamp(3rem, 6vw, 5rem);
  font-weight: 400;
  letter-spacing: -0.05em;
}

.hero-lead {
  max-width: 640px;
  margin: 1.15rem 0 0;
  color: var(--banner-copy);
  font-size: 1rem;
  line-height: 1.7;
}

.page-anchors {
  display: flex;
  margin-top: 2.2rem;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.page-anchors a {
  display: inline-flex;
  min-height: 40px;
  padding: 0 1rem;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid var(--banner-chip-border);
  border-radius: 2px;
  color: var(--banner-heading);
  background: var(--banner-chip-bg);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    border-color 180ms ease,
    color 180ms ease,
    background-color 180ms ease;
}

.page-anchors a:hover {
  border-color: var(--banner-accent);
  color: var(--banner-accent);
}

.page-anchors .material-icon {
  font-size: 1rem;
  color: var(--banner-accent);
}
</style>
