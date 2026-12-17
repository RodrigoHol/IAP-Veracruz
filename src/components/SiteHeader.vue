<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useTheme } from '../composables/useTheme'
import { acervoSections } from '../data/institution'
import { programs } from '../data/programs'

const baseUrl = import.meta.env.BASE_URL
const route = useRoute()
const menuOpen = ref(false)
const programMenuOpen = ref(false)
const acervoMenuOpen = ref(false)
const { isDarkMode, toggleTheme } = useTheme()

const closeMenu = () => {
  menuOpen.value = false
  programMenuOpen.value = false
  acervoMenuOpen.value = false
}

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
  if (!menuOpen.value) {
    programMenuOpen.value = false
    acervoMenuOpen.value = false
  }
}

const openProgramMenu = () => {
  programMenuOpen.value = true
  acervoMenuOpen.value = false
}

const toggleProgramMenu = () => {
  programMenuOpen.value = !programMenuOpen.value
  if (programMenuOpen.value) acervoMenuOpen.value = false
}

const openAcervoMenu = () => {
  acervoMenuOpen.value = true
  programMenuOpen.value = false
}

const toggleAcervoMenu = () => {
  acervoMenuOpen.value = !acervoMenuOpen.value
  if (acervoMenuOpen.value) programMenuOpen.value = false
}

const handlePointerEnter = (menu, event) => {
  if (event.pointerType !== 'mouse') return
  if (menu === 'programs') openProgramMenu()
  else openAcervoMenu()
}

const handlePointerLeave = (menu, event) => {
  if (event.pointerType !== 'mouse') return
  if (menu === 'programs') programMenuOpen.value = false
  else acervoMenuOpen.value = false
}

const handleDropdownFocusOut = (menu, event) => {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    if (menu === 'programs') programMenuOpen.value = false
    else acervoMenuOpen.value = false
  }
}
</script>

<template>

  <header class="site-header">
    <div class="header-inner">
      <RouterLink class="brand" to="/" aria-label="IAP Veracruz, inicio" @click="closeMenu">
        <img
          :src="`${baseUrl}images/iap-logo-horizontal.png`"
          alt="IAP Veracruz — Instituto de Administración Pública"
          width="520"
          height="135"
        />
      </RouterLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="primary-navigation"
        :aria-label="menuOpen ? 'Cerrar menú' : 'Abrir menú'"
        @click="toggleMenu"
      >
        <span class="material-icon" aria-hidden="true">{{ menuOpen ? 'close' : 'menu' }}</span>
      </button>

      <nav id="primary-navigation" class="navigation" :class="{ 'is-open': menuOpen }" aria-label="Navegación principal">
        <RouterLink to="/" @click="closeMenu">Inicio</RouterLink>
        <RouterLink to="/conocenos" @click="closeMenu">Conócenos</RouterLink>
        <div
          class="nav-dropdown"
          :class="{ 'is-expanded': programMenuOpen }"
          @pointerenter="handlePointerEnter('programs', $event)"
          @pointerleave="handlePointerLeave('programs', $event)"
          @focusin="openProgramMenu"
          @focusout="handleDropdownFocusOut('programs', $event)"
          @keydown.esc.stop.prevent="closeMenu"
        >
          <RouterLink class="nav-program-link" to="/profesionalizacion" @click="closeMenu">
            Profesionalización
          </RouterLink>
          <button
            class="dropdown-toggle"
            type="button"
            :aria-expanded="programMenuOpen"
            aria-controls="professionalization-menu"
            :aria-label="programMenuOpen ? 'Ocultar rutas de profesionalización' : 'Mostrar rutas de profesionalización'"
            @click="toggleProgramMenu"
          >
            <span class="material-icon" aria-hidden="true">expand_more</span>
          </button>
          <div id="professionalization-menu" class="dropdown-panel">
            <div class="dropdown-panel-inner">
              <span class="dropdown-heading">Rutas de profesionalización</span>
              <RouterLink
                v-for="program in programs"
                :key="program.slug"
                class="submenu-link"
                :to="{ name: 'program-detail', params: { slug: program.slug } }"
                :aria-label="`Ver programa: ${program.title}`"
                @click="closeMenu"
              >
                <span>{{ program.category }}</span>
                <small>{{ program.title }}</small>
              </RouterLink>
            </div>
          </div>
        </div>
        <div
          class="nav-dropdown"
          :class="{ 'is-expanded': acervoMenuOpen }"
          @pointerenter="handlePointerEnter('acervo', $event)"
          @pointerleave="handlePointerLeave('acervo', $event)"
          @focusin="openAcervoMenu"
          @focusout="handleDropdownFocusOut('acervo', $event)"
          @keydown.esc.stop.prevent="closeMenu"
        >
          <RouterLink class="nav-program-link" to="/acervo" @click="closeMenu">
            Acervo de información
          </RouterLink>
          <button
            class="dropdown-toggle"
            type="button"
            :aria-expanded="acervoMenuOpen"
            aria-controls="acervo-menu"
            :aria-label="acervoMenuOpen ? 'Ocultar apartados de Acervo de información' : 'Mostrar apartados de Acervo de información'"
            @click="toggleAcervoMenu"
          >
            <span class="material-icon" aria-hidden="true">expand_more</span>
          </button>
          <div id="acervo-menu" class="dropdown-panel">
            <div class="dropdown-panel-inner">
              <span class="dropdown-heading">Acervo de información</span>
              <RouterLink
                v-for="item in acervoSections"
                :key="item.id"
                class="acervo-submenu-link"
                :class="{ 'is-current-hash': route.path === '/acervo' && route.hash === item.hash }"
                :to="{ path: '/acervo', hash: item.hash }"
                :aria-label="`Ir a ${item.navLabel}`"
                @click="closeMenu"
              >
                <span>{{ item.navLabel }}</span>
                <small>{{ item.navMeta }}</small>
              </RouterLink>
            </div>
          </div>
        </div>
        <RouterLink to="/contacto" @click="closeMenu">Contacto</RouterLink>
        <RouterLink class="nav-cta" :to="{ name: 'home', hash: '#convocatoria' }" @click="closeMenu">
          Convocatoria
          <span class="material-icon" aria-hidden="true">arrow_outward</span>
        </RouterLink>
        <button
          class="theme-toggle"
          type="button"
          role="switch"
          :aria-checked="isDarkMode"
          aria-label="Modo oscuro"
          :title="isDarkMode ? 'Desactivar modo oscuro' : 'Activar modo oscuro'"
          @click="toggleTheme"
        >
          <span class="theme-toggle-track" aria-hidden="true">
            <span class="theme-toggle-thumb">
              <span class="material-icon">{{ isDarkMode ? 'dark_mode' : 'light_mode' }}</span>
            </span>
          </span>
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header-inner {
  display: flex;
  width: min(var(--content-width), calc(100% - 3rem));
  margin: 0 auto;
  align-items: center;
  justify-content: space-between;
}

.site-header {
  position: sticky;
  z-index: 20;
  top: 0;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-header-background);
  backdrop-filter: blur(14px);
}

.header-inner {
  min-height: 108px;
  gap: 1.5rem;
}

.brand {
  display: inline-flex;
  width: 320px;
  flex: 0 0 auto;
  align-items: center;
}

.brand img {
  display: block;
  width: 100%;
  height: auto;
}

:root[data-theme="dark"] .brand img {
  filter: brightness(0) invert(1);
}

.navigation {
  display: flex;
  align-items: center;
  gap: clamp(0.75rem, 1.3vw, 1.5rem);
}

.navigation a {
  color: var(--color-ink);
  font-size: 0.94rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 180ms ease;
}

.navigation > a,
.nav-program-link {
  white-space: nowrap;
}

.navigation a:hover {
  color: var(--color-primary-text);
}

.navigation a.router-link-active:not(.nav-cta) {
  color: var(--color-primary-text);
}

.nav-dropdown {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.nav-program-link {
  padding: 0.5rem 0;
}

.dropdown-toggle {
  display: grid;
  width: 26px;
  height: 32px;
  padding: 0;
  place-items: center;
  border: 0;
  color: var(--color-ink);
  background: transparent;
  cursor: pointer;
}

.dropdown-toggle .material-icon {
  font-size: 1.2rem;
  transition: transform 180ms ease;
}

.nav-dropdown.is-expanded .dropdown-toggle .material-icon {
  transform: rotate(180deg);
}

.dropdown-panel {
  position: absolute;
  z-index: 3;
  top: 100%;
  left: -1rem;
  display: none;
  width: 292px;
  padding-top: 0.8rem;
}

.nav-dropdown.is-expanded .dropdown-panel {
  display: block;
  animation: dropdown-in 160ms ease both;
}

.dropdown-panel-inner {
  padding: 0.8rem;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  box-shadow: 0 16px 34px rgba(24, 51, 47, 0.16);
}

.dropdown-heading {
  display: block;
  padding: 0.55rem 0.65rem 0.75rem;
  color: var(--color-muted);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.navigation .submenu-link,
.navigation .acervo-submenu-link {
  display: flex;
  padding: 0.7rem 0.65rem;
  flex-direction: column;
  gap: 0.2rem;
  border-top: 1px solid var(--color-border);
  color: var(--color-green-text);
  text-decoration: none;
  transition: background 160ms ease, color 160ms ease;
}

.navigation .submenu-link:hover,
.navigation .submenu-link.router-link-active,
.navigation .acervo-submenu-link:hover,
.navigation .acervo-submenu-link.is-current-hash {
  color: var(--color-primary-text);
  background: var(--color-surface-muted);
}

.navigation .acervo-submenu-link.router-link-active:not(.is-current-hash):not(:hover) {
  color: var(--color-green-text);
  background: transparent;
}

.submenu-link > span,
.acervo-submenu-link > span {
  font-size: 0.78rem;
  font-weight: 700;
}

.submenu-link small,
.acervo-submenu-link small {
  color: var(--color-muted);
  font-size: 0.68rem;
  font-weight: 400;
}

.navigation .nav-cta {
  display: inline-flex;
  min-height: 48px;
  padding: 0 1.2rem;
  align-items: center;
  gap: 0.7rem;
  border-radius: 3px;
  color: #fff;
  background: var(--color-primary);
}

.navigation .nav-cta:hover {
  color: #fff;
  background: #61112b;
}

.theme-toggle {
  display: grid;
  width: 58px;
  height: 36px;
  padding: 0;
  place-items: center;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.theme-toggle-track {
  position: relative;
  width: 58px;
  height: 32px;
  border-radius: 999px;
  background: var(--color-toggle-track);
  transition: background-color 180ms ease;
}

.theme-toggle-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  display: grid;
  width: 26px;
  height: 26px;
  place-items: center;
  border-radius: 50%;
  color: var(--color-toggle-icon);
  background: var(--color-toggle-thumb);
  transition: transform 180ms ease;
}

.theme-toggle[aria-checked="true"] .theme-toggle-thumb {
  transform: translateX(26px);
}

.theme-toggle .material-icon {
  font-size: 1rem;
}

.theme-toggle:hover .theme-toggle-track {
  filter: brightness(0.94);
}

.menu-toggle {
  display: none;
}

@keyframes dropdown-in {
  from {
    opacity: 0;
    transform: translateY(5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1320px) {
  .brand {
    width: 255px;
  }
}

@media (max-width: 1220px) {
  .header-inner {
    min-height: 96px;
  }

  .brand {
    width: 270px;
  }

  .menu-toggle {
    display: grid;
    width: 46px;
    height: 46px;
    padding: 0;
    place-items: center;
    border: 1px solid var(--color-border);
    border-radius: 3px;
    color: var(--color-ink);
    background: transparent;
    cursor: pointer;
  }

  .menu-toggle .material-icon {
    font-size: 1.75rem;
  }

  .navigation {
    position: absolute;
    top: 100%;
    right: 0;
    left: 0;
    display: none;
    padding: 1rem 1.5rem 1.5rem;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    border-bottom: 1px solid var(--color-border);
    background: var(--color-background);
    box-shadow: 0 18px 24px rgba(24, 51, 47, 0.09);
  }

  .navigation.is-open {
    display: flex;
  }

  .navigation a {
    padding: 0.9rem 0.25rem;
  }

  .navigation .nav-cta {
    margin-top: 0.65rem;
    justify-content: center;
  }

  .navigation .theme-toggle {
    align-self: flex-start;
    margin: 0.75rem 0 0.25rem;
  }

  .nav-dropdown {
    display: grid;
    width: 100%;
    grid-template-columns: minmax(0, 1fr) 42px;
    column-gap: 0;
  }

  .nav-program-link {
    display: flex;
    min-height: 48px;
    align-items: center;
  }

  .dropdown-toggle {
    width: 42px;
    height: 48px;
  }

  .dropdown-panel {
    position: static;
    display: none;
    width: auto;
    padding: 0 0 0.5rem;
    grid-column: 1 / -1;
  }

  .nav-dropdown.is-expanded .dropdown-panel {
    display: block;
  }

  .dropdown-panel-inner {
    padding: 0.4rem 0.75rem;
    border: 0;
    border-left: 2px solid var(--color-secondary);
    background: transparent;
    box-shadow: none;
  }

  .dropdown-heading {
    padding: 0.6rem 0.5rem;
  }

  .navigation .submenu-link,
  .navigation .acervo-submenu-link {
    padding: 0.7rem 0.5rem;
  }
}

@media (max-width: 560px) {
  .header-inner {
    width: calc(100% - 2rem);
    min-height: 84px;
  }

  .brand {
    width: 225px;
  }
}
</style>
