<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SocialIcon from './SocialIcon.vue'
import { siteInfo } from '../data/site'
import { getWhatsAppContext, resolveComposerWhatsAppUrl } from '../utils/whatsapp'
import { useMaestriaPromo } from '../composables/useMaestriaPromo'

const { isModalOpen: isPromoModalOpen } = useMaestriaPromo()

const baseUrl = import.meta.env.BASE_URL
const route = useRoute()
const isOpen = ref(false)
const showCallout = ref(false)
const calloutDismissed = ref(false)
const hasOpened = ref(false)
const customMessage = ref('')
const currentTime = ref('')
const rootRef = ref(null)
const triggerRef = ref(null)

let calloutTimer = null
let closeDelayTimer = null

const context = computed(() => getWhatsAppContext(route))

const clearCloseDelay = () => {
  if (closeDelayTimer) {
    clearTimeout(closeDelayTimer)
    closeDelayTimer = null
  }
}

const openPanel = () => {
  clearCloseDelay()
  isOpen.value = true
  hasOpened.value = true
  showCallout.value = false
}

const closePanel = ({ restoreFocus = false } = {}) => {
  clearCloseDelay()
  isOpen.value = false
  if (restoreFocus) {
    triggerRef.value?.focus()
  }
}

const togglePanel = () => {
  if (isOpen.value) {
    closePanel()
  } else {
    openPanel()
  }
}

const dismissCallout = () => {
  calloutDismissed.value = true
  showCallout.value = false
}

const handleOptionClick = () => {
  clearCloseDelay()
  closeDelayTimer = setTimeout(() => {
    closePanel()
  }, 150)
}

const handleComposerSubmit = () => {
  const url = resolveComposerWhatsAppUrl(customMessage.value, context.value)
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
  customMessage.value = ''
  closePanel()
}

const handleDocumentKeydown = (event) => {
  if (event.key === 'Escape' && isOpen.value) {
    event.preventDefault()
    closePanel({ restoreFocus: true })
  }
}

const handleDocumentPointerDown = (event) => {
  if (!isOpen.value || !rootRef.value) return
  const path = typeof event.composedPath === 'function' ? event.composedPath() : []
  if (path.includes(rootRef.value) || rootRef.value.contains(event.target)) return
  closePanel()
}

watch(
  () => route.fullPath,
  () => {
    closePanel()
    customMessage.value = ''
  },
)

onMounted(() => {
  currentTime.value = new Date().toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
  })

  calloutTimer = setTimeout(() => {
    if (!isOpen.value && !calloutDismissed.value) {
      showCallout.value = true
    }
  }, 1200)

  document.addEventListener('keydown', handleDocumentKeydown)
  document.addEventListener('pointerdown', handleDocumentPointerDown)
})

onBeforeUnmount(() => {
  if (calloutTimer) {
    clearTimeout(calloutTimer)
    calloutTimer = null
  }
  clearCloseDelay()
  document.removeEventListener('keydown', handleDocumentKeydown)
  document.removeEventListener('pointerdown', handleDocumentPointerDown)
})
</script>

<template>
  <div ref="rootRef" class="wa-widget">
    <Transition name="wa-panel">
      <section
        v-if="isOpen"
        id="whatsapp-menu-panel"
        class="wa-panel"
        role="dialog"
        aria-modal="false"
        aria-label="WhatsApp Business del IAP Veracruz"
        @click.stop
      >
        <header class="wa-panel-header">
          <div class="wa-header-brand">
            <span class="wa-avatar" aria-hidden="true">
              <img :src="`${baseUrl}images/iap-logo.png`" alt="" width="34" height="34" />
              <span class="wa-status-dot"></span>
            </span>
            <div class="wa-header-copy">
              <strong>IAP Veracruz</strong>
              <span class="wa-online-status">En línea · WhatsApp Business</span>
              <span class="wa-context-tag">{{ context.sectionLabel }}</span>
            </div>
          </div>
          <button
            class="wa-close"
            type="button"
            aria-label="Cerrar chat de WhatsApp Business"
            @click.stop="closePanel({ restoreFocus: true })"
          >
            <span class="material-icon" aria-hidden="true">close</span>
          </button>
        </header>

        <div class="wa-chat-body">
          <div class="wa-incoming-bubble">
            <span class="wa-bubble-sender">IAP Veracruz</span>
            <p class="wa-bubble-text">{{ context.welcomeMessage }}</p>
            <div class="wa-bubble-meta">
              <span>{{ siteInfo.whatsapp.display }}</span>
              <span v-if="currentTime">{{ currentTime }}</span>
            </div>
          </div>

          <div v-if="context.contextualOptions.length" class="wa-group">
            <p class="wa-group-label">Consultas sobre esta sección</p>
            <ul class="wa-options">
              <li v-for="option in context.contextualOptions" :key="option.id">
                <a
                  class="wa-option wa-option--featured"
                  :href="option.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  @click="handleOptionClick"
                >
                  <span class="wa-option-text">
                    <strong>{{ option.title }}</strong>
                    <small>{{ option.description }}</small>
                  </span>
                  <span class="material-icon wa-option-arrow" aria-hidden="true">arrow_outward</span>
                </a>
              </li>
            </ul>
          </div>

          <div v-if="context.generalOptions.length" class="wa-group">
            <p class="wa-group-label">
              {{ context.contextualOptions.length ? 'Otras opciones' : '¿En qué te podemos ayudar?' }}
            </p>
            <ul class="wa-options">
              <li v-for="option in context.generalOptions" :key="option.id">
                <a
                  class="wa-option"
                  :href="option.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  @click="handleOptionClick"
                >
                  <span class="wa-option-text">
                    <strong>{{ option.title }}</strong>
                    <small>{{ option.description }}</small>
                  </span>
                  <span class="material-icon wa-option-arrow" aria-hidden="true">arrow_outward</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <form class="wa-composer" @submit.prevent="handleComposerSubmit">
          <label class="visually-hidden" for="wa-custom-message">Escribir mensaje para WhatsApp Business</label>
          <input
            id="wa-custom-message"
            v-model="customMessage"
            type="text"
            maxlength="300"
            autocomplete="off"
            :placeholder="context.inputPlaceholder"
          />
          <button class="wa-send-btn" type="submit" aria-label="Enviar mensaje por WhatsApp">
            <SocialIcon network="whatsapp" />
          </button>
        </form>
      </section>
    </Transition>

    <div class="wa-launcher-row">
      <Transition name="wa-callout">
        <div v-if="!isOpen && showCallout && !calloutDismissed && !isPromoModalOpen" class="wa-callout">
          <button
            class="wa-callout-action"
            type="button"
            @click.stop="openPanel"
          >
            {{ context.calloutText }}
          </button>
          <button
            class="wa-callout-close"
            type="button"
            aria-label="Ocultar aviso de WhatsApp"
            @click.stop="dismissCallout"
          >
            <span class="material-icon" aria-hidden="true">close</span>
          </button>
        </div>
      </Transition>

      <button
        ref="triggerRef"
        class="wa-trigger"
        :class="{ 'is-open': isOpen }"
        type="button"
        :aria-expanded="isOpen"
        aria-controls="whatsapp-menu-panel"
        :aria-label="isOpen ? 'Cerrar chat de WhatsApp Business' : 'Abrir chat de WhatsApp Business del IAP Veracruz'"
        @click.stop="togglePanel"
      >
        <span v-if="!isOpen && !hasOpened" class="wa-unread-badge" aria-hidden="true">1</span>
        <span class="wa-trigger-layer wa-trigger-layer--whatsapp" aria-hidden="true">
          <SocialIcon network="whatsapp" />
        </span>
        <span class="wa-trigger-layer wa-trigger-layer--close" aria-hidden="true">
          <span class="material-icon">close</span>
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.wa-widget {
  position: fixed;
  z-index: 40;
  right: 1.35rem;
  bottom: 1.35rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.75rem;
}

.wa-launcher-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.wa-callout {
  display: inline-flex;
  max-width: min(260px, calc(100vw - 6.75rem));
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 0.5rem 0.45rem 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
  box-shadow: 0 10px 28px rgba(18, 42, 39, 0.16);
}

.wa-callout-action {
  padding: 0.2rem 0.25rem;
  border: 0;
  color: var(--color-green-text);
  background: transparent;
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1.25;
  text-align: left;
  cursor: pointer;
}

.wa-callout-action:hover {
  color: var(--color-primary-text);
}

.wa-callout-close {
  display: grid;
  width: 1.5rem;
  height: 1.5rem;
  padding: 0;
  flex: 0 0 auto;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: var(--color-muted);
  background: transparent;
  cursor: pointer;
}

.wa-callout-close:hover {
  color: var(--color-ink);
  background: var(--color-surface-muted);
}

.wa-callout-close .material-icon {
  font-size: 0.95rem;
}

.wa-trigger {
  position: relative;
  display: grid;
  width: 60px;
  height: 60px;
  padding: 0;
  flex: 0 0 auto;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #fff;
  background: #25d366;
  box-shadow: 0 10px 26px rgba(18, 42, 39, 0.28);
  cursor: pointer;
  touch-action: manipulation;
  transition:
    background-color 180ms ease,
    box-shadow 180ms ease;
}

.wa-trigger::before {
  position: absolute;
  inset: -4px;
  border: 2px solid rgba(37, 211, 102, 0.45);
  border-radius: 50%;
  pointer-events: none;
  content: '';
  animation: wa-pulse 2.6s ease-out infinite;
}

.wa-trigger.is-open::before {
  animation: none;
  opacity: 0;
}

.wa-trigger:hover {
  background: #1da851;
  box-shadow: 0 14px 30px rgba(18, 42, 39, 0.34);
}

.wa-unread-badge {
  position: absolute;
  z-index: 2;
  top: -2px;
  right: -2px;
  display: grid;
  width: 1.25rem;
  height: 1.25rem;
  place-items: center;
  border: 2px solid var(--color-background);
  border-radius: 50%;
  color: #fff;
  background: var(--color-primary);
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1;
  pointer-events: none;
}

.wa-trigger-layer {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.wa-trigger-layer--whatsapp {
  opacity: 1;
  transform: scale(1) rotate(0deg);
}

.wa-trigger-layer--whatsapp :deep(.social-icon) {
  width: 1.9rem;
  height: 1.9rem;
}

.wa-trigger-layer--close {
  opacity: 0;
  transform: scale(0.75) rotate(-45deg);
}

.wa-trigger-layer--close .material-icon {
  font-size: 1.65rem;
}

.wa-trigger.is-open .wa-trigger-layer--whatsapp {
  opacity: 0;
  transform: scale(0.75) rotate(45deg);
}

.wa-trigger.is-open .wa-trigger-layer--close {
  opacity: 1;
  transform: scale(1) rotate(0deg);
}

.wa-panel {
  display: flex;
  width: min(372px, calc(100vw - 1.5rem));
  max-height: min(76vh, 560px);
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  box-shadow: 0 18px 44px rgba(18, 42, 39, 0.26);
}

.wa-panel-header {
  display: flex;
  padding: 0.9rem 1rem;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  border-bottom: 2px solid rgba(186, 134, 74, 0.55);
  color: #fff;
  background: #122a27;
}

.wa-header-brand {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 0.75rem;
}

.wa-avatar {
  position: relative;
  display: grid;
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  background: #fff;
}

.wa-avatar img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.wa-status-dot {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 11px;
  height: 11px;
  border: 2px solid #122a27;
  border-radius: 50%;
  background: #25d366;
}

.wa-header-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 0.1rem;
}

.wa-header-copy strong {
  font-family: var(--font-heading);
  font-size: 0.98rem;
  font-weight: 400;
  line-height: 1.2;
}

.wa-online-status {
  color: #8ce5ae;
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.25;
}

.wa-context-tag {
  overflow: hidden;
  color: rgba(255, 255, 255, 0.74);
  font-size: 0.69rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wa-close {
  display: grid;
  width: 2rem;
  height: 2rem;
  padding: 0;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 6px;
  color: #fff;
  background: transparent;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease;
}

.wa-close:hover {
  border-color: rgba(255, 255, 255, 0.55);
  background: rgba(255, 255, 255, 0.12);
}

.wa-close .material-icon {
  font-size: 1.2rem;
}

.wa-chat-body {
  padding: 0.95rem 1rem 1rem;
  overflow-y: auto;
  background-color: #efeae2;
  background-image: radial-gradient(rgba(24, 51, 47, 0.08) 1px, transparent 1px);
  background-size: 16px 16px;
}

:root[data-theme="dark"] .wa-chat-body {
  background-color: #18201d;
  background-image: radial-gradient(rgba(232, 225, 213, 0.07) 1px, transparent 1px);
}

.wa-incoming-bubble {
  position: relative;
  padding: 0.78rem 0.9rem;
  border: 1px solid rgba(24, 51, 47, 0.08);
  border-radius: 2px 10px 10px 10px;
  background: var(--color-surface);
  box-shadow: 0 2px 8px rgba(18, 42, 39, 0.08);
}

.wa-bubble-sender {
  display: block;
  margin-bottom: 0.25rem;
  color: var(--color-primary-text);
  font-size: 0.69rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.wa-bubble-text {
  margin: 0;
  color: var(--color-ink);
  font-size: 0.81rem;
  line-height: 1.48;
}

.wa-bubble-meta {
  display: flex;
  margin-top: 0.45rem;
  justify-content: space-between;
  gap: 0.5rem;
  color: var(--color-muted);
  font-size: 0.66rem;
}

.wa-group {
  margin-top: 0.95rem;
}

.wa-group-label {
  margin: 0 0 0.45rem;
  color: var(--color-green-text);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.wa-options {
  display: flex;
  margin: 0;
  padding: 0;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
}

.wa-option {
  display: flex;
  padding: 0.65rem 0.78rem;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  color: var(--color-green-text);
  background: var(--color-surface);
  box-shadow: 0 2px 6px rgba(18, 42, 39, 0.05);
  text-decoration: none;
  transition:
    border-color 160ms ease,
    background-color 160ms ease,
    box-shadow 160ms ease;
}

.wa-option--featured {
  border-left: 3px solid #25d366;
}

.wa-option:hover {
  border-color: #25d366;
  background: var(--color-surface-soft);
  box-shadow: 0 4px 10px rgba(18, 42, 39, 0.09);
}

.wa-option-text {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 0.12rem;
}

.wa-option-text strong {
  color: var(--color-ink);
  font-size: 0.79rem;
  font-weight: 700;
  line-height: 1.3;
}

.wa-option-text small {
  color: var(--color-muted);
  font-size: 0.7rem;
  line-height: 1.35;
}

.wa-option-arrow {
  flex: 0 0 auto;
  color: var(--color-primary-text);
  font-size: 1.05rem;
}

.wa-composer {
  display: flex;
  padding: 0.7rem 0.85rem;
  align-items: center;
  gap: 0.55rem;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
}

.wa-composer input {
  min-width: 0;
  flex: 1;
  height: 40px;
  padding: 0 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  color: var(--color-ink);
  background: var(--color-surface-soft);
  font: inherit;
  font-size: 0.8rem;
}

.wa-composer input::placeholder {
  color: var(--color-muted);
}

.wa-send-btn {
  display: grid;
  width: 40px;
  height: 40px;
  padding: 0;
  flex: 0 0 auto;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #fff;
  background: #25d366;
  cursor: pointer;
  transition: background-color 160ms ease;
}

.wa-send-btn:hover {
  background: #1da851;
}

.wa-send-btn :deep(.social-icon) {
  width: 1.15rem;
  height: 1.15rem;
}

.wa-panel-enter-active,
.wa-panel-leave-active,
.wa-callout-enter-active,
.wa-callout-leave-active {
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.wa-panel-leave-active,
.wa-callout-leave-active {
  pointer-events: none;
}

.wa-panel-enter-from,
.wa-panel-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.97);
}

.wa-callout-enter-from,
.wa-callout-leave-to {
  opacity: 0;
  transform: translateX(8px);
}

@keyframes wa-pulse {
  0% {
    opacity: 0.75;
    transform: scale(1);
  }
  70% {
    opacity: 0;
    transform: scale(1.22);
  }
  100% {
    opacity: 0;
    transform: scale(1.22);
  }
}

@media (max-width: 560px) {
  .wa-widget {
    right: 0.9rem;
    bottom: 0.9rem;
  }

  .wa-trigger {
    width: 54px;
    height: 54px;
  }

  .wa-trigger-layer--whatsapp :deep(.social-icon) {
    width: 1.65rem;
    height: 1.65rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wa-trigger::before {
    animation: none;
    opacity: 0;
  }

  .wa-trigger,
  .wa-trigger-layer,
  .wa-option,
  .wa-panel-enter-active,
  .wa-panel-leave-active,
  .wa-callout-enter-active,
  .wa-callout-leave-active {
    transition: none;
  }
}
</style>
