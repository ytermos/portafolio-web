<script setup lang="ts">
import { ref } from 'vue'
import { artworks, videos } from './data'

const digitalWorks = artworks.filter((item) => item.category === 'digital')
const traditionalWorks = artworks.filter((item) => item.category === 'traditional')
const designWorks = artworks.filter((item) => item.category === 'design')

const activeCategory = ref('all')

const categories = [
  { id: 'all', label: 'ALL' },
  { id: 'digital', label: 'DIGITAL' },
  { id: 'traditional', label: 'TRADITIONAL' },
  { id: 'design', label: 'DESIGN' },
  { id: 'videos', label: 'ANIMATION' },
]

function selectCategory(id: string) {
  activeCategory.value = id
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <main class="min-h-screen bg-stone-900 text-stone-100 pb-24">
    <header class="sticky top-0 z-20 bg-stone-900/90 backdrop-blur-md border-b border-stone-800">
      <div class="max-w-7xl mx-auto px-6 pt-5 pb-3 flex items-center justify-between">
        <RouterLink
          to="/"
          class="text-xs tracking-[0.25em] text-stone-400 hover:text-stone-100 transition-colors"
        >
          ← HOME
        </RouterLink>
        <h1 class="font-titulo text-sm sm:text-base tracking-[0.4em] pl-[0.4em] text-stone-200">
          GALLERY
        </h1>
        <span class="w-16" aria-hidden="true"></span>
      </div>

      <nav class="max-w-xs sm:max-w-7xl mx-auto px-6 pb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          @click="selectCategory(cat.id)"
          class="text-xs tracking-[0.25em] pl-[0.25em] pb-1 border-b transition-colors cursor-pointer"
          :class="
            activeCategory === cat.id
              ? 'text-stone-100 border-stone-100'
              : 'text-stone-500 border-transparent hover:text-stone-300'
          "
        >
          {{ cat.label }} 
        </button>
      </nav>
    </header>

    <div class="max-w-7xl mx-auto px-6 pt-16 space-y-24">
      <!-- 1. DIGITAL -->
      <section id="section-digital"
        v-if="activeCategory === 'all' || activeCategory === 'digital'"
        class="scroll-mt-36">

        <h2 class="font-titulo text-sm sm:text-base tracking-[0.35em] text-stone-300 mb-8">
          DIGITAL ILLUSTRATION
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in digitalWorks"
            :key="item.id"
            class="aspect-square  p-4 flex items-center justify-center overflow-hidden cursor-pointer group"
          >
            <img
              :src="`/images/gallery/${item.category}/${item.image}`"
              :alt="item.title"
              loading="lazy"
              class="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
        <div class="mt-10 flex justify-center"> 
        <button
            type="button"
            @click="scrollToSection('section-digital')"
            class="text-xs tracking-[0.25em] pl-[0.25em] text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
          >
            ↑ BACK TO DIGITAL
          </button>
          </div>
      </section>

      <!-- 2. TRADITIONAL -->
      <section
  id="section-traditional"
  v-if="activeCategory === 'all' || activeCategory === 'traditional'"
  class="scroll-mt-36"
>
        <h2 class="font-titulo text-sm sm:text-base tracking-[0.35em] text-stone-300 mb-8">
          TRADITIONAL ILLUSTRATION
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in traditionalWorks"
            :key="item.id"
            class="aspect-square  p-4 flex items-center justify-center overflow-hidden cursor-pointer group"
          >
            <img
              :src="`/images/gallery/${item.category}/${item.image}`"
              :alt="item.title"
              loading="lazy"
              class="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
        <div class="mt-10 flex justify-center">
    <button
      type="button"
      @click="scrollToSection('section-traditional')"
      class="text-xs tracking-[0.25em] pl-[0.25em] text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
    >
      ↑ BACK TO TRADITIONAL
    </button>
  </div>
      </section>

      <!-- 3. DESIGN -->
      <section
  id="section-design"
  v-if="activeCategory === 'all' || activeCategory === 'design'"
  class="scroll-mt-36"
>
        <h2 class="font-titulo text-sm sm:text-base tracking-[0.35em] text-stone-300 mb-8">
          DESIGN
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in designWorks"
            :key="item.id"
            class="aspect-square  p-4 flex items-center justify-center overflow-hidden cursor-pointer group"
          >
            <img
              :src="`/images/gallery/${item.category}/${item.image}`"
              :alt="item.title"
              loading="lazy"
              class="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
        <div class="mt-10 flex justify-center">
    <button
      type="button"
      @click="scrollToSection('section-design')"
      class="text-xs tracking-[0.25em] pl-[0.25em] text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
    >
      ↑ BACK TO DESIGN
    </button>
  </div>
      </section>

      <!-- 4. ANIMATION / VIDEOS -->
      <section
        id="section-videos"
        v-if="activeCategory === 'all' || activeCategory === 'videos'"
        class="scroll-mt-36"
        >
        <h2 class="font-titulo text-sm sm:text-base tracking-[0.35em] text-stone-300 mb-8">
          3D & 2D ANIMATION
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div
            v-for="item in videos"
            :key="item.id"
            class="aspect-video  p-4 flex items-center justify-center overflow-hidden cursor-pointer group"
          >
            <video
              :src="`/videos/${item.video}`"
              autoplay
              loop
              muted
              playsinline
              class="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
        <div class="mt-10 flex justify-center">
    <button
      type="button"
      @click="scrollToSection('section-videos')"
      class="text-xs tracking-[0.25em] pl-[0.25em] text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
    >
      ↑ BACK TO ANIMATION
    </button>
  </div>
      </section>
    </div>
  </main>
</template>