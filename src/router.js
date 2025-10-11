import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import CategoriasView from './views/CategoriasView.vue'
import CarritoView from './views/CarritoView.vue'
import LoginView from './views/LoginView.vue'
import RegisterView from './views/RegisterView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/categorias', component: CategoriasView },
  { path: '/carrito', component: CarritoView },
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
