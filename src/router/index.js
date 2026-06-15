import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LandscapesView from '../views/LandscapesView.vue'
import SearchView from '../views/SearchView.vue'
import LiujiangView from '../views/LiujiangView.vue'
import FoodView from '../views/FoodView.vue'
import CultureView from '../views/CultureView.vue'
import CityView from '../views/CityView.vue'
import AboutView from '../views/AboutView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/landscapes' },
    { path: '/home', name: 'home', component: HomeView },
    { path: '/landscapes', name: 'landscapes', component: LandscapesView },
    { path: '/liujiang', name: 'liujiang', component: LiujiangView },
    { path: '/food', name: 'food', component: FoodView },
    { path: '/culture', name: 'culture', component: CultureView },
    { path: '/city', name: 'city', component: CityView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/search', name: 'search', component: SearchView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

export default router
