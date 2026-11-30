<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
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


const navRef = ref<HTMLElement | null>(null)

const pillStyle = ref({
  left: '0px',
  top: '0px',
  width: '0px',
  height: '0px',
})

const cambioDeSeccion = ref(false)

function movePill(id: string) {
  if (!navRef.value) return
  const menubutton = navRef.value.querySelector(`[data-id="${id}"]`) as HTMLElement | null
  if (!menubutton) return

  pillStyle.value = {
    left: `${menubutton.offsetLeft}px`,
    top: `${menubutton.offsetTop}px`,
    width: `${menubutton.offsetWidth}px`,
    height: `${menubutton.offsetHeight}px`,
  }
}

function selectCategory(id: string) {
    cambioDeSeccion.value = true
  activeCategory.value = id
  movePill(id)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onWindowResize() {
  requestAnimationFrame(() => {
    movePill(activeCategory.value)
  })
}

function onKeyDown(event: KeyboardEvent) {
  if (!currentMedia.value) return
  if (event.key === 'Escape') closeLightbox()
  if (event.key === 'ArrowRight') nextMedia()
  if (event.key === 'ArrowLeft') prevMedia()
}

onMounted(() => {
  movePill(activeCategory.value)
  window.addEventListener('resize', onWindowResize)
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('resize', onWindowResize)
  window.removeEventListener('keydown', onKeyDown)
})

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}


const allMedia: { type: string; src: string; title: string }[] = []

for (const item of artworks) {
  allMedia.push({
    type: 'image',
    src: `/images/gallery/${item.category}/${item.image}`,
    title: item.title,
  })
}

for (const item of videos) {
  allMedia.push({
    type: 'video',
    src: `/videos/${item.video}`,
    title: item.title,
  })
}


const currentMedia = ref<{ type: string; src: string; title: string } | null>(null)
let currentIndex = 0

function openLightbox(src: string) {
  currentIndex = allMedia.findIndex((item) => item.src === src)
  currentMedia.value = allMedia[currentIndex] || null
}

function closeLightbox() {
  currentMedia.value = null
}

function nextMedia() {
  if (currentIndex < allMedia.length - 1) {
    currentIndex++
  } else {
    currentIndex = 0
  }
  currentMedia.value = allMedia[currentIndex] || null
}

function prevMedia() {
  if (currentIndex > 0) {
    currentIndex--
  } else {
    currentIndex = allMedia.length - 1
  }
  currentMedia.value = allMedia[currentIndex] || null
}
</script>

<template>
  <main class="min-h-screen bg-stone-900 text-stone-100 pb-24">
    <header class="sticky top-0 z-20 bg-stone-900/90 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-2.5 sm:pb-3 flex items-center justify-between">
        <RouterLink
          to="/"
          class="text-xs tracking-[0.25em] text-stone-400 hover:text-stone-100 transition-colors"
        >
          ← HOME
        </RouterLink>
        <h1 class="luz-titulo font-titulo text-lg sm:text-2xl tracking-[0.45em] pl-[0.45em] text-white">
          GALLERY
        </h1>
        <span class="w-16" aria-hidden="true"></span>
      </div>

      <nav
        ref="navRef"
        class="relative w-fit max-w-[92vw] sm:max-w-none mx-auto px-2 pb-3 sm:pb-4 flex flex-wrap items-center justify-center gap-x-1 sm:gap-x-3 gap-y-1.5 sm:gap-y-2"
      >
        
        <span
          v-if="pillStyle"
          aria-hidden="true"
          :style="pillStyle"
          class="pointer-events-none absolute z-20 rounded-full border border-white/40 bg-white/[0.03] shadow-[inset_0_0_12px_rgba(255,255,255,0.35)] transition-all duration-500 ease-out"
        ></span>

        <button
          v-for="cat in categories"
          :key="cat.id"
          :data-id="cat.id"
          type="button"
          @click="selectCategory(cat.id)"
          class="relative z-10 px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.25em] cursor-pointer group"
        >
          <span
            class="inline-block pl-[0.18em] sm:pl-[0.25em] transition-[transform,scale,color,filter] duration-500"
            :class="
              activeCategory === cat.id
                ? 'text-white scale-[1.15] drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]'
                : 'text-stone-500 scale-100 group-hover:text-stone-300'
            "
          >
            {{ cat.label }}
          </span>
        </button>

        
        <div
          aria-hidden="true"
          class="linea-luz pointer-events-none absolute left-0 right-0 bottom-0 h-px bg-white/75"
        >
          <div class="absolute top-full left-0 right-0 h-8 overflow-hidden">
            <div
              class="h-5 -mt-1 w-full bg-gradient-to-b from-white/40 via-white/15 to-transparent blur-sm"
            ></div>
          </div>
        </div>
      </nav>
    </header>

    <div class="max-w-7xl mx-auto px-6 pt-16 flex flex-col gap-24">
      
      <section
        id="section-digital"
        v-show="activeCategory === 'all' || activeCategory === 'digital'"
        class="scroll-mt-36"
      >
        <h2 class="luz-seccion font-titulo text-sm sm:text-base tracking-[0.35em] text-stone-100 mb-8"
        :class="{ 'sin-espera': cambioDeSeccion }"
        >
          DIGITAL ILLUSTRATION
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in digitalWorks"
            :key="item.id"
            @click="openLightbox(`/images/gallery/${item.category}/${item.image}`)"
            class="aspect-square p-4 flex items-center justify-center overflow-hidden cursor-pointer group"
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

      
      <section
        id="section-traditional"
        v-show="activeCategory === 'all' || activeCategory === 'traditional'"
        class="scroll-mt-36"
      >
        <h2 class="luz-seccion font-titulo text-sm sm:text-base tracking-[0.35em] text-stone-100 mb-8"
        :class="{ 'sin-espera': cambioDeSeccion }"
        >
          TRADITIONAL ILLUSTRATION
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in traditionalWorks"
            :key="item.id"
            @click="openLightbox(`/images/gallery/${item.category}/${item.image}`)"
            class="aspect-square p-4 flex items-center justify-center overflow-hidden cursor-pointer group"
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

      
      <section
        id="section-design"
        v-show="activeCategory === 'all' || activeCategory === 'design'"
        class="scroll-mt-36"
      >
        <h2 class="luz-seccion font-titulo text-sm sm:text-base tracking-[0.35em] text-stone-100 mb-8"
        :class="{ 'sin-espera': cambioDeSeccion }"
        >
          DESIGN
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in designWorks"
            :key="item.id"
            @click="openLightbox(`/images/gallery/${item.category}/${item.image}`)"
            class="aspect-square p-4 flex items-center justify-center overflow-hidden cursor-pointer group"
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

      
      <section
        id="section-videos"
        v-show="activeCategory === 'all' || activeCategory === 'videos'"
        class="scroll-mt-36"
      >
        <h2 class="luz-seccion font-titulo text-sm sm:text-base tracking-[0.35em] text-stone-100 mb-8"
        :class="{ 'sin-espera': cambioDeSeccion }"
        >
          3D & 2D ANIMATION
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div
            v-for="item in videos"
            :key="item.id"
            @click="openLightbox(`/videos/${item.video}`)"
            class="aspect-video p-4 flex items-center justify-center overflow-hidden cursor-pointer group"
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

    <Transition name="visor"> 
    <div
      v-if="currentMedia"
      @click="closeLightbox"
      class="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-12"
    >
      <button
        type="button"
        @click.stop="closeLightbox"
        aria-label="Cerrar visor"
        class="absolute top-5 right-5 text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
      >
        <X class="w-7 h-7" />
      </button>

      <button
        type="button"
        @click.stop="prevMedia"
        aria-label="Anterior"
        class="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2 text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
      >
        <ChevronLeft class="w-8 h-8 sm:w-10 sm:h-10" />
      </button>

      <img
        v-if="currentMedia.type === 'image'"
        :src="currentMedia.src"
        :alt="currentMedia.title"
        @click.stop
        class="max-h-[85vh] max-w-[82vw] object-contain select-none"
      />
      <video
        v-else
        :key="currentMedia.src"
        :src="currentMedia.src"
        controls
        autoplay
        loop
        playsinline
        @click.stop
        class="max-h-[85vh] max-w-[82vw] object-contain"
      />

      <p
          @click.stop
          class="absolute bottom-5 left-1/2 -translate-x-1/2 text-[11px] sm:text-xs tracking-[0.25em] text-stone-400 text-center whitespace-nowrap"
        >
          {{ currentMedia.title }}
        </p>

      <button
        type="button"
        @click.stop="nextMedia"
        aria-label="Siguiente"
        class="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2 text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
      >
        <ChevronRight class="w-8 h-8 sm:w-10 sm:h-10" />
      </button>
    </div>
    </Transition>
  </main>
</template>

<style scoped>
/* 1. GALLERY: dos parpadeos intermedios y se queda encendida (0s -> 1.2s) */
@keyframes encender-luz {
  0% {
    opacity: 0.15;
    text-shadow: none;
  }
  22% {
    opacity: 0.95;
    text-shadow: 0 0 18px rgba(255, 255, 255, 0.85);
  }
  32% {
    opacity: 0.2;
    text-shadow: none;
  }
  52% {
    opacity: 1;
    text-shadow: 0 0 24px rgba(255, 255, 255, 0.95);
  }
  62% {
    opacity: 0.35;
    text-shadow: 0 0 6px rgba(255, 255, 255, 0.3);
  }
  78% {
    opacity: 1;
    text-shadow: 0 0 26px rgba(255, 255, 255, 1);
  }
  100% {
    opacity: 1;
    text-shadow:
      0 0 10px rgba(255, 255, 255, 0.9),
      0 0 26px rgba(255, 255, 255, 0.55);
  }
}

.luz-titulo {
  animation: encender-luz 1.2s linear forwards;
}

/* 2. LÍNEA DEL MENÚ: nace desde el centro cuando acaba GALLERY (1.2s -> 2.3s) */
@keyframes abrir-linea {
  0% {
    opacity: 0;
    transform: scaleX(0);
  }
  100% {
    opacity: 1;
    transform: scaleX(1);
  }
}

.linea-luz {
  transform-origin: center;
  animation: abrir-linea 1.1s ease-out 1.2s both;
}

/* 3. TÍTULOS DE SECCIÓN: siempre visibles, pasan lento de gris apagado a blanco con luz (2.3s -> 3.9s) */
@keyframes encender-seccion {
  0% {
    color: #a8a29e;
    text-shadow:
      0 0 0 rgba(255, 255, 255, 0),
      0 0 0 rgba(255, 255, 255, 0),
      0 0 0 rgba(255, 255, 255, 0);
  }
  100% {
    color: #ffffff;
    text-shadow:
      0 0 1px rgba(255, 255, 255, 0.9),
      0 0 12px rgba(255, 255, 255, 0.65),
      0 0 24px rgba(255, 255, 255, 0.35);
  }
}

.luz-seccion {
  animation: encender-seccion 0.8s ease-out 2.3s both;
}

.luz-seccion.sin-espera {
  animation-delay: 0.15s;
}

.visor-enter-active,
.visor-leave-active {
  transition: opacity 0.25s ease;
}

.visor-enter-from,
.visor-leave-to {
  opacity: 0;
}
</style>