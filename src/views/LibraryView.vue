<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import PageBanner from '../components/PageBanner.vue'
import SocialIcon from '../components/SocialIcon.vue'
import { acervoSections, revistaConvocatoria, sectionBanners } from '../data/institution'
import { socialLinks } from '../data/site'
import { sanitizeExternalUrl, sanitizeText } from '../utils/security'
import { buildWhatsAppUrl } from '../utils/whatsapp'

const searchQuery = ref('')
const selectedTopic = ref('Todos')
const topics = ['Todos', 'Administración Pública', 'Gestión Municipal', 'Derecho Administrativo', 'Revistas IAP']
const publications = []
const hasPublications = computed(() => publications.length > 0)

const youtubeChannel = computed(() => {
  const youtube = socialLinks.find((item) => item.id === 'youtube')
  const safeHref = sanitizeExternalUrl(youtube?.href)
  return safeHref ? { ...youtube, safeHref } : null
})

const revistaWhatsappUrl = computed(() => sanitizeExternalUrl(buildWhatsAppUrl(revistaConvocatoria.whatsappMessage)))

const filteredPublications = computed(() => {
  const query = sanitizeText(searchQuery.value, 120).toLocaleLowerCase('es-MX')
  return publications
    .filter((publication) => {
      const matchesTopic = selectedTopic.value === 'Todos' || publication.topic === selectedTopic.value
      const matchesQuery = !query || `${publication.title} ${publication.author}`.toLocaleLowerCase('es-MX').includes(query)
      return matchesTopic && matchesQuery
    })
    .map((publication) => ({
      ...publication,
      safePdf: sanitizeExternalUrl(publication.pdf),
    }))
})
</script>

<template>
  <div class="page">
    <PageBanner :image="sectionBanners.acervo">
      <p class="eyebrow">Acervo de información · IAP Veracruz</p>
      <h1>Conocimiento para transformar la gestión pública.</h1>
      <p class="hero-lead">
        Consulta nuestras cápsulas, conoce la convocatoria de la revista {{ revistaConvocatoria.name }} y explora próximamente la biblioteca virtual.
      </p>
      <nav class="banner-quick-nav" aria-label="Apartados del Acervo de información">
        <a
          v-for="item in acervoSections"
          :key="item.id"
          class="quick-pill"
          :class="{ 'is-open-call': item.id === 'Transforma-Veracruz' }"
          :href="item.hash"
        >
          <span class="material-icon" aria-hidden="true">{{ item.icon }}</span>
          <span>{{ item.navLabel }}</span>
          <small>{{ item.status }}</small>
        </a>
      </nav>
    </PageBanner>

    <div class="page-shell acervo-content">
      <section id="capsulas" class="acervo-section" aria-labelledby="capsulas-title">
        <div class="section-heading">
          <div>
            <p class="section-kicker">01 · Divulgación</p>
            <h2 id="capsulas-title">Cápsulas</h2>
          </div>
          <span class="status-badge is-upcoming">Próximamente</span>
        </div>

        <div class="status-panel">
          <span class="panel-icon" aria-hidden="true">
            <span class="material-icon">play_circle</span>
          </span>
          <div class="panel-body">
            <h3>Cápsulas en preparación</h3>
            <p>
              Próximamente compartiremos piezas breves de análisis y divulgación sobre administración pública, políticas públicas y gestión gubernamental en Veracruz.
            </p>
            <a
              v-if="youtubeChannel"
              class="panel-link"
              :href="youtubeChannel.safeHref"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon network="youtube" />
              <span>Seguir el canal oficial de YouTube</span>
              <span class="material-icon" aria-hidden="true">arrow_outward</span>
            </a>
          </div>
        </div>
      </section>

      <section id="Transforma-Veracruz" class="acervo-section" aria-labelledby="revista-title">
        <div class="section-heading">
          <div>
            <p class="section-kicker">02 · Revista institucional</p>
            <h2 id="revista-title">{{ revistaConvocatoria.name }}</h2>
          </div>
          <span class="status-badge is-open">{{ revistaConvocatoria.badge }}</span>
        </div>

        <article class="revista-card">
          <div class="revista-header">
            <span class="revista-mark" aria-hidden="true">
              <span class="material-icon">article</span>
            </span>
            <div>
              <p class="revista-kicker">Convocatoria de artículos</p>
              <h3>Participa en la próxima edición de {{ revistaConvocatoria.name }}</h3>
            </div>
          </div>

          <p class="revista-lead">{{ revistaConvocatoria.lead }}</p>

          <div class="revista-facts">
            <div class="revista-fact">
              <span class="material-icon" aria-hidden="true">calendar_month</span>
              <div>
                <strong>{{ revistaConvocatoria.receptionLabel }}</strong>
                <span>{{ revistaConvocatoria.receptionWindow }}</span>
              </div>
            </div>
            <div class="revista-fact">
              <span class="material-icon" aria-hidden="true">info</span>
              <div>
                <strong>Bases y envío</strong>
                <span>Lineamientos detallados y canal oficial próximamente</span>
              </div>
            </div>
          </div>

          <p class="revista-note">{{ revistaConvocatoria.pendingDetails }}</p>

          <div class="revista-actions">
            <a
              v-if="revistaWhatsappUrl"
              class="cta-whatsapp"
              :href="revistaWhatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Solicitar orientación por WhatsApp Business sobre la revista Transforma Veracruz"
            >
              <SocialIcon network="whatsapp" />
              <span>Solicitar orientación por WhatsApp</span>
              <span class="material-icon" aria-hidden="true">arrow_outward</span>
            </a>
            <RouterLink class="cta-secondary" to="/contacto">
              <span>Ver canales de contacto</span>
              <span class="material-icon" aria-hidden="true">arrow_forward</span>
            </RouterLink>
          </div>
        </article>
      </section>

      <section id="biblioteca-virtual" class="acervo-section" aria-labelledby="biblioteca-title">
        <div class="section-heading">
          <div>
            <p class="section-kicker">03 · Publicaciones y consulta</p>
            <h2 id="biblioteca-title">Biblioteca virtual</h2>
          </div>
          <span class="status-badge is-upcoming">{{ hasPublications ? `${filteredPublications.length} títulos` : 'Próximamente' }}</span>
        </div>

        <div class="catalog-tools" :class="{ 'is-disabled': !hasPublications }">
          <label class="search-field">
            <span class="visually-hidden">Buscar por título o autor</span>
            <span class="material-icon search-icon" aria-hidden="true">search</span>
            <input
              v-model="searchQuery"
              type="search"
              maxlength="120"
              :disabled="!hasPublications"
              :placeholder="hasPublications ? 'Buscar por título o autor' : 'Búsqueda disponible próximamente'"
            />
          </label>
          <label class="topic-select">
            <span class="visually-hidden">Filtrar por eje temático</span>
            <select v-model="selectedTopic" :disabled="!hasPublications">
              <option v-for="topic in topics" :key="topic" :value="topic">{{ topic }}</option>
            </select>
          </label>
        </div>

        <div v-if="filteredPublications.length" class="publication-grid">
          <article v-for="publication in filteredPublications" :key="publication.title" class="publication-card">
            <img :src="publication.cover" :alt="`Portada de ${publication.title}`" loading="lazy" decoding="async" />
            <span>{{ publication.topic }} · {{ publication.year }}</span>
            <h3>{{ publication.title }}</h3>
            <p>{{ publication.author }}</p>
            <a v-if="publication.safePdf" :href="publication.safePdf" target="_blank" rel="noopener noreferrer">
              Consultar publicación
              <span class="material-icon" aria-hidden="true">arrow_outward</span>
            </a>
          </article>
        </div>

        <div v-else class="catalog-empty" role="status">
          <span class="empty-mark"><span class="material-icon" aria-hidden="true">menu_book</span></span>
          <h3>{{ searchQuery || selectedTopic !== 'Todos' ? 'No encontramos títulos con esos filtros.' : 'Biblioteca virtual disponible próximamente.' }}</h3>
          <p>
            El listado oficial de títulos, autores, años y archivos de consulta aún se encuentra en integración.
            Muy pronto podrás buscar y consultar aquí las publicaciones del IAP Veracruz.
          </p>
          <button v-if="searchQuery || selectedTopic !== 'Todos'" type="button" @click="searchQuery = ''; selectedTopic = 'Todos'">
            Limpiar búsqueda
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.page-shell {
  width: min(var(--content-width), calc(100% - 3rem));
  margin: 0 auto;
}

.eyebrow,
.section-kicker {
  margin: 0 0 0.75rem;
  color: var(--banner-kicker);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

h1,
h2,
h3 {
  font-family: var(--font-heading);
  font-weight: 400;
}

h1 {
  max-width: 850px;
  margin: 0;
  color: var(--banner-heading);
  font-size: clamp(2.5rem, 5vw, 4.1rem);
  letter-spacing: -0.05em;
  line-height: 1.05;
}

.hero-lead {
  max-width: 660px;
  margin: 1rem 0 0;
  color: var(--banner-copy);
  line-height: 1.7;
}

.banner-quick-nav {
  display: flex;
  margin-top: 1.75rem;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.quick-pill {
  display: inline-flex;
  padding: 0.55rem 0.9rem;
  align-items: center;
  gap: 0.55rem;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 3px;
  color: var(--banner-heading);
  background: rgba(24, 51, 47, 0.45);
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  backdrop-filter: blur(8px);
  transition: border-color 180ms ease, background-color 180ms ease;
}

.quick-pill:hover {
  border-color: var(--color-secondary);
  background: rgba(24, 51, 47, 0.72);
}

.quick-pill.is-open-call {
  border-color: rgba(212, 170, 114, 0.75);
}

.quick-pill .material-icon {
  color: var(--banner-kicker);
  font-size: 1.1rem;
}

.quick-pill small {
  padding-left: 0.45rem;
  border-left: 1px solid rgba(255, 255, 255, 0.24);
  color: var(--banner-copy);
  font-size: 0.68rem;
  font-weight: 500;
}

.acervo-content {
  display: flex;
  padding: 4.5rem 0 6rem;
  flex-direction: column;
  gap: 4.5rem;
}

.acervo-section {
  scroll-margin-top: 8rem;
}

.section-heading {
  display: flex;
  margin-bottom: 1.5rem;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
}

.section-kicker {
  color: var(--color-secondary-text);
}

h2 {
  margin: 0;
  color: var(--color-green-text);
  font-size: clamp(2rem, 4vw, 3rem);
  letter-spacing: -0.04em;
}

.status-badge {
  display: inline-flex;
  padding: 0.38rem 0.8rem;
  align-items: center;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}

.status-badge.is-upcoming {
  border: 1px solid var(--color-border);
  color: var(--color-muted);
  background: var(--color-surface-soft);
}

.status-badge.is-open {
  border: 1px solid var(--color-primary);
  color: #fff;
  background: var(--color-primary);
}

.status-panel {
  display: flex;
  padding: 2rem;
  align-items: flex-start;
  gap: 1.5rem;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}

.panel-icon,
.revista-mark {
  display: grid;
  width: 3rem;
  height: 3rem;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 3px;
  color: var(--color-primary-text);
  background: var(--color-surface-soft);
}

.panel-icon .material-icon,
.revista-mark .material-icon {
  font-size: 1.6rem;
}

.panel-body h3 {
  margin: 0 0 0.5rem;
  color: var(--color-green-text);
  font-size: 1.55rem;
}

.panel-body p {
  max-width: 680px;
  margin: 0;
  color: var(--color-muted);
  line-height: 1.7;
}

.panel-link {
  display: inline-flex;
  margin-top: 1.25rem;
  padding: 0.65rem 1rem;
  align-items: center;
  gap: 0.55rem;
  border: 1px solid var(--color-border);
  border-radius: 3px;
  color: var(--color-green-text);
  background: var(--color-surface-soft);
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  transition: border-color 180ms ease, color 180ms ease;
}

.panel-link:hover {
  border-color: var(--color-primary);
  color: var(--color-primary-text);
}

.revista-card {
  padding: 2.25rem;
  border: 1px solid var(--color-border);
  border-top: 3px solid var(--color-primary);
  background: var(--color-surface);
}

.revista-header {
  display: flex;
  align-items: center;
  gap: 1.15rem;
}

.revista-kicker {
  margin: 0 0 0.3rem;
  color: var(--color-secondary-text);
  font-size: 0.69rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.revista-header h3 {
  margin: 0;
  color: var(--color-green-text);
  font-size: clamp(1.5rem, 2.8vw, 2rem);
}

.revista-lead {
  max-width: 780px;
  margin: 1.35rem 0 0;
  color: var(--color-ink);
  font-size: 1.04rem;
  line-height: 1.75;
}

.revista-facts {
  display: grid;
  margin-top: 1.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.revista-fact {
  display: flex;
  padding: 1rem 1.15rem;
  align-items: flex-start;
  gap: 0.85rem;
  border: 1px solid var(--color-border);
  background: var(--color-surface-soft);
}

.revista-fact .material-icon {
  margin-top: 0.15rem;
  color: var(--color-primary-text);
  font-size: 1.35rem;
}

.revista-fact strong {
  display: block;
  color: var(--color-green-text);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.revista-fact span {
  display: block;
  margin-top: 0.25rem;
  color: var(--color-ink);
  font-size: 0.92rem;
  line-height: 1.5;
}

.revista-note {
  max-width: 780px;
  margin: 1.35rem 0 0;
  color: var(--color-muted);
  font-size: 0.92rem;
  line-height: 1.7;
}

.revista-actions {
  display: flex;
  margin-top: 1.65rem;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.cta-whatsapp,
.cta-secondary {
  display: inline-flex;
  min-height: 46px;
  padding: 0 1.2rem;
  align-items: center;
  gap: 0.55rem;
  border-radius: 3px;
  font-size: 0.84rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease;
}

.cta-whatsapp {
  color: #fff;
  background: #14532d;
}

.cta-whatsapp:hover {
  background: #0f3f22;
}

.cta-secondary {
  border: 1px solid var(--color-border);
  color: var(--color-green-text);
  background: var(--color-surface-soft);
}

.cta-secondary:hover {
  border-color: var(--color-primary);
  color: var(--color-primary-text);
}

.catalog-tools {
  display: flex;
  margin-bottom: 2rem;
  gap: 0.8rem;
}

.catalog-tools.is-disabled {
  opacity: 0.62;
}

.catalog-tools input:disabled,
.catalog-tools select:disabled {
  cursor: not-allowed;
}

.search-field,
.topic-select {
  display: flex;
  min-height: 48px;
  align-items: center;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}

.search-field {
  flex: 1;
  padding: 0 0.8rem;
  gap: 0.65rem;
}

.search-field .search-icon {
  font-size: 1.25rem;
  flex: 0 0 auto;
  color: var(--color-muted);
}

input,
select {
  min-width: 0;
  border: 0;
  color: var(--color-ink);
  background: transparent;
  font: inherit;
  font-size: 0.82rem;
}

.search-field input {
  width: 100%;
  height: 44px;
}

.topic-select {
  width: min(280px, 42%);
  padding: 0 0.8rem;
}

.topic-select select {
  width: 100%;
  height: 44px;
}

.catalog-empty {
  display: flex;
  min-height: 290px;
  padding: 2rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px dashed var(--color-border);
  background: var(--color-surface-soft);
  text-align: center;
}

.empty-mark {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid var(--color-secondary);
  border-radius: 50%;
  color: var(--color-primary-text);
}

.empty-mark .material-icon {
  font-size: 1.45rem;
}

.catalog-empty h3 {
  margin: 1rem 0 0.45rem;
  color: var(--color-green-text);
  font-size: 1.6rem;
}

.catalog-empty p {
  max-width: 620px;
  margin: 0;
  color: var(--color-muted);
  font-size: 0.86rem;
  line-height: 1.7;
}

.catalog-empty button {
  margin-top: 1rem;
  padding: 0.65rem 0.9rem;
  border: 0;
  color: #fff;
  background: var(--color-primary);
  cursor: pointer;
}

@media (max-width: 720px) {
  .revista-facts {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .page-shell {
    width: calc(100% - 2rem);
  }

  .acervo-content {
    padding: 3.5rem 0 4.5rem;
    gap: 3.5rem;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .status-panel,
  .revista-card {
    padding: 1.5rem;
  }

  .status-panel {
    flex-direction: column;
    gap: 1rem;
  }

  .catalog-tools {
    flex-direction: column;
  }

  .topic-select {
    width: 100%;
  }

  .catalog-empty {
    min-height: 250px;
    padding: 1.5rem;
  }
}
</style>
