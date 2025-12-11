import { createRouter, createWebHistory } from 'vue-router'

import MainPage from '../Pages/MainPage.vue'
import MenuPage from '../Pages/MenuPage.vue'
import BurgerFull from '../Components/BurgerFull.vue'


const routes = [
  { path: '/', component: MainPage },
  { path: '/menu', component: MenuPage },
  {path: '/burger/:id', component: BurgerFull, props: true}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router