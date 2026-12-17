import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { getProgramBySlug } from '../data/programs'
import { applyRouteSeo } from '../utils/seo'
import HomeView from '../views/HomeView.vue'

const AboutView = () => import('../views/AboutView.vue')
const ProfessionalizationView = () => import('../views/ProfessionalizationView.vue')
const ProgramDetailView = () => import('../views/ProgramDetailView.vue')
const LibraryView = () => import('../views/LibraryView.vue')
const ContactView = () => import('../views/ContactView.vue')
const NotFoundView = () => import('../views/NotFoundView.vue')

export const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Inicio' } },
  { path: '/conocenos', name: 'about', component: AboutView, meta: { title: 'Conócenos' } },
  {
    path: '/profesionalizacion',
    name: 'professionalization',
    component: ProfessionalizationView,
    meta: { title: 'Profesionalización' },
  },
  {
    path: '/profesionalizacion/cursos',
    redirect: { name: 'program-detail', params: { slug: 'microcredenciales' } },
  },
  {
    path: '/profesionalizacion/:slug',
    name: 'program-detail',
    component: ProgramDetailView,
    props: true,
    meta: { title: 'Programa académico' },
    beforeEnter: (to) =>
      typeof to.params.slug === 'string' && getProgramBySlug(to.params.slug)
        ? true
        : { name: 'not-found' },
  },
  { path: '/acervo', name: 'acervo', component: LibraryView, meta: { title: 'Acervo de información' } },
  { path: '/biblioteca', redirect: { name: 'acervo' } },
  { path: '/contacto', name: 'contact', component: ContactView, meta: { title: 'Contacto' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { title: 'Página no encontrada' } },
]

export const createAppRouter = (history) => {
  const router = createRouter({
    history,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash, top: 120, behavior: 'smooth' }
      return { top: 0 }
    },
    routes,
  })

  router.afterEach((to) => {
    applyRouteSeo(to)
  })

  return router
}

const defaultHistory =
  typeof window !== 'undefined'
    ? createWebHistory(import.meta.env.BASE_URL)
    : createMemoryHistory(import.meta.env.BASE_URL)

const router = createAppRouter(defaultHistory)

export default router
