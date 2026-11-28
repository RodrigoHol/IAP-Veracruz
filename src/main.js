import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initTheme } from './composables/useTheme'
import './style.css'

initTheme()

const mountTarget = document.getElementById('app')
const isPrerendered = Boolean(mountTarget?.hasChildNodes())
const app = (isPrerendered ? createSSRApp : createApp)(App)

app.use(router)

router.isReady().then(() => {
  app.mount('#app')
})
