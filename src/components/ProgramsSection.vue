<script setup>
import { RouterLink } from 'vue-router'
import { programs } from '../data/programs'

const isUpcoming = (program) => program.availability === 'upcoming'
</script>

<template>
  <section id="oferta" class="programs">
    <div class="section-shell">
      <div class="programs-heading">
        <div>
          <p class="section-kicker">Profesionalización</p>
          <h2>Conocimiento que impulsa <em>el cambio.</em></h2>
          <p class="heading-copy">
            Posgrados y rutas de especialización diseñados para los desafíos de las instituciones.
          </p>
        </div>
      </div>

      <div class="program-grid">
        <article
          v-for="program in programs"
          :key="program.slug"
          class="program-card"
          :class="{ 'is-upcoming': isUpcoming(program) }"
        >
          <div v-if="isUpcoming(program)" class="program-ticker" aria-label="Próximamente">
            <div class="program-ticker-track">
              <div class="program-ticker-group">
                <span v-for="n in 4" :key="`primary-${n}`" class="program-ticker-item">
                  <span class="program-ticker-dot" aria-hidden="true"></span>
                  <span>Próximamente</span>
                </span>
              </div>
              <div class="program-ticker-group" aria-hidden="true">
                <span v-for="n in 4" :key="`clone-${n}`" class="program-ticker-item">
                  <span class="program-ticker-dot"></span>
                  <span>Próximamente</span>
                </span>
              </div>
            </div>
          </div>
          <div class="program-card-status">
            <span v-if="!isUpcoming(program)" class="program-status">
              <span class="material-icon" aria-hidden="true">check_circle</span>
              Oferta vigente
            </span>
            <span v-else-if="program.period" class="program-status">
              <span class="material-icon" aria-hidden="true">event</span>
              Periodo: {{ program.period }}
            </span>
          </div>
          <h3>{{ program.title }}</h3>
          <p>{{ program.summary }}</p>
          <RouterLink :to="{ name: 'program-detail', params: { slug: program.slug } }">
            {{ isUpcoming(program) ? 'Ver información' : 'Consultar programa' }}
            <span class="material-icon" aria-hidden="true">arrow_outward</span>
          </RouterLink>
        </article>
      </div>

      <RouterLink class="all-programs" to="/profesionalizacion">
        Explorar el catálogo académico <span class="material-icon" aria-hidden="true">arrow_forward</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.programs {
  padding: 6.5rem 0;
  background: var(--color-section);
}

.section-shell {
  width: min(var(--content-width), calc(100% - 3rem));
  margin: 0 auto;
}

.programs-heading {
  margin-bottom: 2.5rem;
}

.programs-heading > div {
  max-width: 780px;
}

.section-kicker {
  margin: 0 0 0.75rem;
  color: var(--color-secondary-text);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

h2,
h3 {
  font-family: var(--font-heading);
  font-weight: 400;
}

h2 {
  margin: 0;
  color: var(--color-green-text);
  font-size: clamp(2.4rem, 4.3vw, 3.8rem);
  letter-spacing: -0.05em;
  line-height: 1.06;
}

h2 em {
  color: var(--color-primary-text);
  font-weight: 400;
}

.heading-copy {
  max-width: 630px;
  margin: 1.15rem 0 0;
  color: var(--color-muted);
  font-size: 0.95rem;
  line-height: 1.7;
}

.program-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.program-card {
  position: relative;
  isolation: isolate;
  display: flex;
  min-height: 305px;
  padding: 1.6rem 1.5rem 1.35rem;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 2px;
  background: var(--color-surface);
  box-shadow: 0 4px 16px rgba(24, 51, 47, 0.035);
  transition:
    border-color 280ms ease,
    box-shadow 280ms ease,
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.program-card::before {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--color-secondary), transparent 82%);
  content: "";
}

.program-card.is-upcoming::before {
  display: none;
}

.program-card:hover,
.program-card:focus-within {
  border-color: var(--color-secondary-text);
  box-shadow: 0 14px 30px rgba(24, 51, 47, 0.09);
  transform: translateY(-3px);
}

.program-card-status {
  min-height: 1.65rem;
  margin-bottom: 0.55rem;
}

.program-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-primary-text);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.program-status .material-icon {
  font-size: 1rem;
}

.program-ticker {
  margin: -1.6rem -1.5rem 0.9rem;
  padding: 0.36rem 0;
  overflow: hidden;
  border-bottom: 1px solid rgba(122, 23, 55, 0.16);
  color: var(--color-primary-text);
  background: rgba(122, 23, 55, 0.085);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
}

:root[data-theme="dark"] .program-ticker {
  border-bottom-color: rgba(232, 164, 183, 0.22);
  background: rgba(232, 164, 183, 0.12);
}

.program-ticker-track {
  display: flex;
  width: max-content;
  align-items: center;
  animation: upcoming-ticker 14s linear infinite;
}

.program-ticker-group {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
}

.program-ticker-item {
  display: inline-flex;
  padding-right: 1rem;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  white-space: nowrap;
}

.program-ticker-dot {
  width: 5px;
  height: 5px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--color-secondary);
}

@keyframes upcoming-ticker {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

h3 {
  margin: 0.15rem 0 0.65rem;
  color: var(--color-green-text);
  font-size: 1.55rem;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.program-card p {
  margin: 0 0 1.25rem;
  color: var(--color-muted);
  font-size: 0.87rem;
  line-height: 1.7;
}

.program-card a {
  display: flex;
  margin-top: auto;
  padding-top: 0.95rem;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--color-border);
  color: var(--color-primary-text);
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
  transition: color 180ms ease;
}

.program-card a:hover {
  color: var(--color-green-text);
}

.program-card a .material-icon {
  transition: transform 220ms ease;
}

.program-card a:hover .material-icon {
  transform: translate(2px, -2px);
}

.all-programs {
  display: inline-flex;
  margin-top: 1.8rem;
  padding-bottom: 0.35rem;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid var(--color-primary);
  color: var(--color-primary-text);
  font-size: 0.83rem;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 920px) {
  .program-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .programs {
    padding: 4.5rem 0;
  }

  .section-shell {
    width: calc(100% - 2rem);
  }

  .program-grid {
    grid-template-columns: 1fr;
  }

  .program-card {
    min-height: 250px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .program-ticker {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .program-ticker-track {
    width: 100%;
    justify-content: center;
    animation: none;
  }

  .program-ticker-group[aria-hidden="true"] {
    display: none;
  }

  .program-ticker-item:nth-child(n + 2) {
    display: none;
  }
}
</style>
