
import GalleryGrid from "@/pages/gallery-grid/GalleryGrid.vue";
import Home from "@/pages/home/Home.vue";
import { createRouter, createWebHashHistory } from "vue-router";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  scrollBehavior() {
    return { top: 0 };
  },

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },

    {
      path: '/gallery',
      name: 'gallery',
      component: GalleryGrid
    },

    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})