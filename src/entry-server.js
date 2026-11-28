import { createSSRApp } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { createAppRouter } from './router'
import { getRouteSeo } from './utils/seo'

export const renderRoute = async (url) => {
  const app = createSSRApp(App)
  const router = createAppRouter(createMemoryHistory('/'))

  app.use(router)
  await router.push(url)
  await router.isReady()

  const html = await renderToString(app)
  const seo = getRouteSeo(router.currentRoute.value)

  return { html, seo }
}
