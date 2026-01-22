import { createRouter, createWebHistory } from 'vue-router'
import { FilmsPage } from '@/pages/films'
import { CinemaPage } from '@/pages/cinema'

export const routes = [
  {
    path: '/',
    name: 'films',
    text: 'Фильмы',
    component: FilmsPage,
  },
  {
    path: '/cinema',
    name: 'cinema',
    text: 'Кинотеатры',
    component: CinemaPage,
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
