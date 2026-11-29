<script setup lang="ts">
import Autoplay from 'embla-carousel-autoplay'
import { Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,} from '@/components/ui/carousel'
import { artworks, videos } from '@/pages/gallery-grid/data'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { ref, onMounted, onUnmounted } from 'vue'

// Filtramos solo las de categoría "digital" y cogemos las 5 primeras para el carrusel
const digitalCarousel = artworks
  .filter((item) => item.category === 'digital')
  .slice(0, 5)

const autoplayDigital = Autoplay({
  delay: 4500,
  stopOnInteraction: false,
})

const traditionalCarousel = artworks
  .filter((item) => item.category === 'traditional')
  .slice(0, 5)

const designCarousel = artworks.filter((item) => item.category === 'design')

const autoplayTraditional = Autoplay({
  delay: 5200,
  stopOnInteraction: false,
})

const autoplayDesign = Autoplay({
  delay: 5800,
  stopOnInteraction: false,
})

const autoplayVideos = Autoplay({
  delay: 7000,
  stopOnInteraction: false,
})

const galleryRef = ref<HTMLElement | null>(null)
const galleryVisible = ref(false)
let galleryObserver: IntersectionObserver | null = null

onMounted(() => {
  galleryObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        galleryVisible.value = true
      }
    },
    { threshold: 0, rootMargin: '0px 0px -120px 0px' }
  )

  if (galleryRef.value) {
    galleryObserver.observe(galleryRef.value)
  }

sectionsObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.target === digitalRef.value) digitalVisible.value = entry.isIntersecting
        if (entry.target === traditionalRef.value) traditionalVisible.value = entry.isIntersecting
        if (entry.target === designRef.value) designVisible.value = entry.isIntersecting
        if (entry.target === videosRef.value) videosVisible.value = entry.isIntersecting
      }
    },
    { threshold: 0.85 }
  )

  if (digitalRef.value) sectionsObserver.observe(digitalRef.value)
  if (traditionalRef.value) sectionsObserver.observe(traditionalRef.value)
  if (designRef.value) sectionsObserver.observe(designRef.value)
  if (videosRef.value) sectionsObserver.observe(videosRef.value)

})

onUnmounted(() => {
  galleryObserver?.disconnect()
  sectionsObserver?.disconnect()
})

const digitalRef = ref<HTMLElement | null>(null)
const traditionalRef = ref<HTMLElement | null>(null)
const designRef = ref<HTMLElement | null>(null)
const videosRef = ref<HTMLElement | null>(null)

const digitalVisible = ref(false)
const traditionalVisible = ref(false)
const designVisible = ref(false)
const videosVisible = ref(false)

let sectionsObserver: IntersectionObserver | null = null

</script>

<template>

    <div ref="galleryRef" class="relative w-full pt-48 pb-24 overflow-x-clip">
    
    <div
      class="linea-central pointer-events-none"
      :class="{ 'is-active': galleryVisible }"
    ></div>

    <div class="relative z-10 max-w-4xl mx-auto px-30 sm:px-20 flex flex-col gap-60">
        
        <section ref="digitalRef" class="w-full flex flex-col items-center relative bg-stone-900 py-9">
            <div class="relative w-full"> 

            <div
            class="linea-lateral linea-izq pointer-events-none "
            :class="{ 'is-active': digitalVisible }"
            ></div>
            <div
            class="linea-lateral linea-der pointer-events-none "
            :class="{ 'is-active': digitalVisible }"
            ></div>

            <Carousel :opts="{ loop: true, duration: 45 }" :plugins="[autoplayDigital]" class="w-full">
                
                <CarouselContent>
                    <CarouselItem v-for="item in digitalCarousel" :key="item.id">
                        <RouterLink
                        to="/gallery" class="h-[340px] sm:h-[460px] md:h-[540px] flex items-center justify-center cursor-pointer">
                            <img
                            :src="`/images/gallery/${item.category}/${item.image}`"
                            :alt="item.title"
                            class="max-h-full max-w-full object-contain"
                            />
                        </RouterLink>
                    </CarouselItem>
                </CarouselContent>
                    <CarouselPrevious class="border-none bg-transparent shadow-none text-stone-300 hover:text-stone-100 hover:bg-transparent cursor-pointer">
                        <ChevronLeft class="size-7" :stroke-width="1.75" />
                    </CarouselPrevious>
                    <CarouselNext class="border-none bg-transparent shadow-none text-stone-300 hover:text-stone-100 hover:bg-transparent cursor-pointer">
                        <ChevronRight class="size-7" :stroke-width="1.75" />
                    </CarouselNext>
               </Carousel>
               </div>
               <div class="mt-6 flex flex-col items-center text-center">
                    <h2 class="titulo-luz font-titulo text-lg sm:text-xl tracking-[0.4em] pl-[0.3em] text-stone-100"
                    :class="{ 'is-active': digitalVisible }">
                    DIGITAL ILLUSTRATION
                    </h2>
                    
                    <RouterLink
                    to="/gallery"
                    class="mt-2 text-xs tracking-[0.25em] pl-[0.25em] text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
                    >
                    Go to gallery
                    </RouterLink>
                </div>
            
        </section>

        
        <section ref="traditionalRef" class="w-full flex flex-col items-center relative bg-stone-900 py-9">
            <div class="relative w-full">   

            <div
            class="linea-lateral linea-izq pointer-events-none "
            :class="{ 'is-active': traditionalVisible }"
            ></div>
            <div
            class="linea-lateral linea-der pointer-events-none "
            :class="{ 'is-active': traditionalVisible }"
            ></div>

            <Carousel :opts="{ loop: true, duration: 45 }" :plugins="[autoplayTraditional]" class="w-full">
                <CarouselContent>
                <CarouselItem v-for="item in traditionalCarousel" :key="item.id">
                    <RouterLink
                        to="/gallery" class="h-[340px] sm:h-[460px] md:h-[540px] flex items-center justify-center cursor-pointer"> 
                        <img
                        :src="`/images/gallery/${item.category}/${item.image}`"
                        :alt="item.title"
                        class="max-h-full max-w-full object-contain"
                        />
                    </RouterLink>
                </CarouselItem>
                </CarouselContent>
                    <CarouselPrevious class="border-none bg-transparent shadow-none text-stone-300 hover:text-stone-100 hover:bg-transparent cursor-pointer">
                        <ChevronLeft class="size-7" :stroke-width="1.75" />
                    </CarouselPrevious>
                    <CarouselNext class="border-none bg-transparent shadow-none text-stone-300 hover:text-stone-100 hover:bg-transparent cursor-pointer">
                        <ChevronRight class="size-7" :stroke-width="1.75" />
                    </CarouselNext>
            </Carousel>
            </div>
            <div class="mt-6 flex flex-col items-center text-center">
                <h2 class="titulo-luz font-titulo text-lg sm:text-xl tracking-[0.4em] pl-[0.3em] text-stone-100"
                :class="{ 'is-active': traditionalVisible }">
                TRADITIONAL ILLUSTRATION
                </h2>
                <RouterLink
                to="/gallery"
                class="mt-2 text-xs tracking-[0.25em] pl-[0.25em] text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
                >
                Go to gallery
                </RouterLink>
            </div>
        </section>

        
        <section ref="designRef" class="w-full flex flex-col items-center relative bg-stone-900 py-9">
            <div class="relative w-full"> 

                <div
                class="linea-lateral linea-izq pointer-events-none "
                :class="{ 'is-active': designVisible }"
                ></div>
                <div
                class="linea-lateral linea-der pointer-events-none "
                :class="{ 'is-active': designVisible }"
                ></div>

            <Carousel :opts="{ loop: true, duration: 45 }" :plugins="[autoplayDesign]" class="w-full">
                <CarouselContent>
                    <CarouselItem v-for="item in designCarousel" :key="item.id">
                        <RouterLink
                        to="/gallery" class="h-[340px] sm:h-[460px] md:h-[540px] flex items-center justify-center cursor-pointer">
                            <img
                            :src="`/images/gallery/${item.category}/${item.image}`"
                            :alt="item.title"
                            class="max-h-full max-w-full object-contain"
                            />
                        </RouterLink>
                    </CarouselItem>
                </CarouselContent>
                    <CarouselPrevious class="border-none bg-transparent shadow-none text-stone-300 hover:text-stone-100 hover:bg-transparent cursor-pointer">
                        <ChevronLeft class="size-7" :stroke-width="1.75" />
                    </CarouselPrevious>
                    <CarouselNext class="border-none bg-transparent shadow-none text-stone-300 hover:text-stone-100 hover:bg-transparent cursor-pointer">
                        <ChevronRight class="size-7" :stroke-width="1.75" />
                    </CarouselNext>
            </Carousel>
            </div>
            <div class="mt-6 flex flex-col items-center text-center">
                <h2 class="titulo-luz font-titulo text-lg sm:text-xl tracking-[0.4em] pl-[0.3em] text-stone-100"
                :class="{ 'is-active': designVisible }">
                DESIGN
                </h2>
                <RouterLink
                to="/gallery"
                class="mt-2 text-xs tracking-[0.25em] pl-[0.25em] text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
                >
                Go to gallery
                </RouterLink>
            </div>
        </section>
    

        <section ref="videosRef" class="w-full flex flex-col items-center relative bg-stone-900 py-9">
            <div class="relative w-full"> 

                <div
                class="linea-lateral linea-izq pointer-events-none "
                :class="{ 'is-active': videosVisible }"
                ></div>
                <div
                class="linea-lateral linea-der pointer-events-none "
                :class="{ 'is-active': videosVisible }"
                ></div>

                <Carousel :opts="{ loop: true, duration: 45 }" :plugins="[autoplayVideos]" class="w-full">
                    <CarouselContent>
                        <CarouselItem v-for="item in videos" :key="item.id">
                            <RouterLink
                            to="/gallery" class="h-[340px] sm:h-[460px] md:h-[540px] flex items-center justify-center cursor-pointer">
                                <video
                                :src="`/videos/${item.video}`"
                                autoplay
                                loop
                                muted
                                playsinline
                                class="max-h-full max-w-full object-contain pointer-events-none"
                                />
                            </RouterLink>
                        </CarouselItem>
                    </CarouselContent>
                        <CarouselPrevious class="border-none bg-transparent shadow-none text-stone-300 hover:text-stone-100 hover:bg-transparent cursor-pointer">
                            <ChevronLeft class="size-7" :stroke-width="1.75" />
                        </CarouselPrevious>
                        <CarouselNext class="border-none bg-transparent shadow-none text-stone-300 hover:text-stone-100 hover:bg-transparent cursor-pointer">
                            <ChevronRight class="size-7" :stroke-width="1.75" />
                        </CarouselNext>
                </Carousel>
                </div>
            <div class="mt-6 flex flex-col items-center text-center">
                <h2 class="titulo-luz font-titulo text-lg sm:text-xl tracking-[0.4em] pl-[0.3em] text-stone-100"
                :class="{ 'is-active': videosVisible }">
                3D & 2D ANIMATION
                </h2>
                <RouterLink
                to="/gallery"
                class="mt-2 text-xs tracking-[0.25em] pl-[0.25em] text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
                >
                Go to gallery
                </RouterLink>
            </div>
        </section>
    </div>

</div>
</template>


<style scoped>
.linea-central {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 24px;
  bottom: 0;
  width: 3px;
  z-index: 0;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    var(--color-stone-300, #d6d3d1) 180px,
    var(--color-stone-300, #d6d3d1) 100%
  );
  clip-path: inset(0 0 100% 0);
  transition: clip-path 3.8s cubic-bezier(0.3, 0.5, 0.25, 1);
}

.linea-central.is-active {
  clip-path: inset(0 0 0 0);
  transition: clip-path 6s ease-in;
}


.linea-lateral {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  height: 5px;
  width: 18vw;
  opacity: 0;

  transition: clip-path 0.4s ease-in, opacity 0.2s ease 0.55s;
}

.linea-izq {
  right: calc(100% + 4.5rem);
  background: linear-gradient(to left, #d6d3d1, transparent);
  clip-path: inset(0 100% 0 0);
}

.linea-der {
  left: calc(100% + 4.5rem);
  background: linear-gradient(to right, #d6d3d1, transparent);
  clip-path: inset(0 0 0 100%);
}


.linea-lateral.is-active {
  clip-path: inset(0 0 0 0);
  opacity: 1;
  transition: clip-path 1.2s ease-out, opacity 0.35s ease 0s;
}


.titulo-luz {
  font-weight: 500;          
  opacity: 0.35;
  text-shadow: none;
  
  animation: apagar-luz 1s 0.1s both;
}

.titulo-luz.is-active {
  animation: encender-luz 1.15s 1.05s both;
}


@keyframes encender-luz {
  0%, 8% {
    opacity: 0.35;
    color: #e7e5e4;
    text-shadow: none;
  }
  11%, 19% {
    opacity: 0.8;
    color: #ffffff;
    text-shadow:
      0 0 8px rgba(255, 255, 255, 0.55),
      0 0 20px rgba(255, 145, 55, 0.22);
  }
  22%, 41% {
    opacity: 0.3;
    color: #e7e5e4;
    text-shadow: none;
  }
  44%, 51% {
    opacity: 0.95;
    color: #ffffff;
    text-shadow:
      0 0 10px rgba(255, 255, 255, 0.75),
      0 0 24px rgba(255, 244, 232, 0.45),
      0 0 36px rgba(255, 145, 55, 0.28);
  }
  54%, 66% {
    opacity: 0.3;
    text-shadow: none;
  }
  68%, 73% {
    opacity: 1;
    color: #ffffff;
    text-shadow:
      0 0 10px rgba(255, 255, 255, 0.8),
      0 0 24px rgba(255, 244, 232, 0.5),
      0 0 38px rgba(255, 145, 55, 0.3);
  }
  75%, 79% {
    opacity: 0.32;
    text-shadow: none;
  }
  81%, 84% {
    opacity: 1;
    color: #ffffff;
    text-shadow:
      0 0 8px rgba(255, 255, 255, 0.85),
      0 0 22px rgba(255, 244, 232, 0.55),
      0 0 38px rgba(255, 145, 55, 0.32);
  }
  86%, 89% {
    opacity: 0.38;
    text-shadow: none;
  }
  91%, 93% {
    opacity: 1;
    color: #ffffff;
    text-shadow:
      0 0 8px rgba(255, 255, 255, 0.9),
      0 0 22px rgba(255, 244, 232, 0.55),
      0 0 40px rgba(255, 145, 55, 0.34);
  }
  95% {
    opacity: 0.5;
    text-shadow: none;
  }
  
  97%, 100% {
    opacity: 1;
    color: #ffffff;
    text-shadow:
      0 0 8px rgba(255, 255, 255, 0.9),
      0 0 20px rgba(255, 244, 232, 0.6),
      0 0 40px rgb(255, 146, 58);
  }
}


@keyframes apagar-luz {
  0% {
    opacity: 1;
    color: #ffffff;
    text-shadow:
      0 0 8px rgba(255, 255, 255, 0.9),
      0 0 20px rgba(255, 244, 232, 0.6),
      0 0 40px rgba(255, 145, 55, 0.36);
  }
  4%, 7% {
    opacity: 0.35;
    text-shadow: none;
  }
  9%, 12% {
    opacity: 1;
    color: #ffffff;
    text-shadow:
      0 0 8px rgba(255, 255, 255, 0.85),
      0 0 20px rgba(255, 244, 232, 0.5),
      0 0 36px rgba(255, 145, 55, 0.3);
  }
  14%, 18% {
    opacity: 0.3;
    text-shadow: none;
  }
  20%, 24% {
    opacity: 0.95;
    color: #ffffff;
    text-shadow:
      0 0 8px rgba(255, 255, 255, 0.75),
      0 0 20px rgba(255, 244, 232, 0.45),
      0 0 32px rgba(255, 145, 55, 0.28);
  }
  27%, 35% {
    opacity: 0.3;
    text-shadow: none;
  }
  38%, 45% {
    opacity: 0.85;
    color: #ffffff;
    text-shadow:
      0 0 8px rgba(255, 255, 255, 0.6),
      0 0 22px rgba(255, 145, 55, 0.25);
  }
  49%, 67% {
    opacity: 0.28;
    text-shadow: none;
  }
 
  70%, 77% {
    opacity: 0.65;
    color: #f5f5f4;
    text-shadow:
      0 0 8px rgba(255, 255, 255, 0.35),
      0 0 18px rgba(255, 145, 55, 0.25);
  }
  82%, 100% {
    opacity: 0.35;
    color: #e7e5e4;
    text-shadow: none;
  }
}

@media (max-width: 639px) {
  .linea-lateral {
    height: 4px;
    width: 15vw;
  }

  .linea-izq {
    right: calc(100% + 3.2rem);
  }

  .linea-der {
    left: calc(100% + 3.2rem);
  }
}
</style>