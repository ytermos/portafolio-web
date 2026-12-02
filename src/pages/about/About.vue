<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Icon } from '@iconify/vue'

const aboutSectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

// --- FORMULARIO DE CONTACTO (simulación) ---
const senderName = ref('')
const senderEmail = ref('')
const messageContent = ref('')
const formSubmitted = ref(false)

// --- CONTENIDO DE ABOUT ---
const portraitImage = '/images/gallery/traditional/paint-selfpotrait.jpg'

const disciplines = [
  'Digital & Traditional Illustration',
  '3D Modelling & Animation',
  'Motion Graphics',
  'Graphic & Web Design',
]

const tools = [
  'Clip Studio Paint',
  'Blender',
  'Adobe After Effects',
  'Adobe Premiere Pro',
  'Vue · TypeScript · CSS',
]

const backgroundItems = [
  {
    year: '2026',
    title: "Bachelor's Degree in Fine Arts",
    detail: 'Universitat Politècnica de València · Ongoing',
  },
  {
    year: '2025–2026',
    title: 'Erasmus+ Exchange Programme',
    detail: 'University of West Attica · Athens, Greece',
  },
  {
    year: '2024–2026',
    title: 'Academic & Personal Projects',
    detail: 'Illustration, animation and digital design',
  },
]
// --------------------------

let sectionObserver: IntersectionObserver | null = null

function submitForm() {
  formSubmitted.value = true
  senderName.value = ''
  senderEmail.value = ''
  messageContent.value = ''

  setTimeout(() => {
    formSubmitted.value = false
  }, 4000)
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  if (!aboutSectionRef.value) return

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0]
      if (!entry) return
      isVisible.value = entry.isIntersecting
    },
    { threshold: 0.15 }
  )

  sectionObserver.observe(aboutSectionRef.value)
})

onUnmounted(() => {
  sectionObserver?.disconnect()
})
</script>

<template>
  <div
    ref="aboutSectionRef"
    :class="{ activo: isVisible }"
    class="about-fondo relative min-h-screen text-stone-900 pb-16 px-6 overflow-hidden"
  >
    <!-- LÍNEA VERTICAL CONTINUANDO DESDE GALLERY HASTA ANTES DE ABOUT -->
    <div class="w-full h-40 sm:h-52 flex justify-center mb-8 pointer-events-none">
      <div class="linea-vertical-about w-[3px] h-full"></div>
    </div>

    <div class="max-w-5xl mx-auto flex flex-col gap-20 sm:gap-24">
      <!-- ENCABEZADO INVERTIDO -->
      <header class="flex flex-col items-center">
        <h2
          class="sombra-titulo font-titulo text-lg sm:text-2xl tracking-[0.45em] pl-[0.45em] pb-4"
        >
          ABOUT
        </h2>

        <div class="relative w-full max-w-md h-[1.5px]">
          <div
            aria-hidden="true"
            class="linea-oscura pointer-events-none absolute inset-0 bg-stone-900/85"
          >
            <div class="absolute top-full left-0 right-0 h-8 overflow-hidden">
              <div
                class="h-5 -mt-1 w-full bg-gradient-to-b from-stone-900/35 via-stone-900/15 to-transparent blur-sm"
              ></div>
            </div>
          </div>
        </div>
      </header>

      <!-- BLOQUE 1: BIO + AUTORRETRATO -->
      <div class="bloque-entrada bloque-1 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
        <!-- Texto a la izquierda (el retrato mira hacia aquí) -->
        <div class="md:col-span-7 order-2 md:order-1 flex flex-col gap-5 text-stone-900/90">
          <p class="text-xs tracking-[0.3em] text-stone-800/80 uppercase">
            YAGO TERRER · PORTFOLIO
          </p>

          <p class="text-base sm:text-lg leading-relaxed font-medium text-stone-900">
            I'm a Fine Arts student and multidisciplinary creative with a strong interest in
            digital media, visual storytelling and video games. My work explores different ways of
            bringing ideas and worlds to life through illustration, 3D animation and design.
          </p>

          <p class="text-sm sm:text-base leading-relaxed text-stone-900/80">
            I enjoy experimenting with different techniques and combining traditional and digital
            processes to develop visual concepts—exploring the relationship between colour, form,
            movement and atmosphere.
          </p>

          <div class="pt-2 flex items-center gap-3 text-xs tracking-[0.22em] text-stone-900/85">
            <span class="w-2 h-2 rounded-full bg-stone-900 shadow-[0_0_8px_rgba(28,25,23,0.6)]"></span>
            <span>OPEN TO COLLABORATIONS</span>
          </div>
        </div>

        <!-- Autorretrato a la derecha -->
        <div class="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
          <div
            class="relative w-64 sm:w-72 md:w-full max-w-[320px] p-2 border border-stone-900/25 bg-stone-900/[0.04] shadow-[0_20px_50px_-15px_rgba(28,25,23,0.45)]"
          >
            <img
              :src="portraitImage"
              alt="Autorretrato de Yago Terrer"
              class="w-full aspect-[4/5] object-cover object-top block"
            />
          </div>
        </div>
      </div>

      <!-- BLOQUE 2: DISCIPLINAS Y HERRAMIENTAS -->
      <div
        class="bloque-entrada bloque-2 grid grid-cols-1 sm:grid-cols-2 gap-12 pt-12 border-t border-stone-900/20"
      >
        <div>
          <h3 class="sombra-seccion font-titulo text-xs sm:text-sm tracking-[0.35em] text-stone-900 mb-6">
            DISCIPLINES
          </h3>
          <div class="flex flex-col gap-3 text-sm sm:text-base text-stone-900/85">
            <p
              v-for="item in disciplines"
              :key="item"
              class="flex items-center gap-3"
            >
              <span class="w-3 h-px bg-stone-900/50"></span>
              <span>{{ item }}</span>
            </p>
          </div>
        </div>

        <div>
          <h3 class="sombra-seccion font-titulo text-xs sm:text-sm tracking-[0.35em] text-stone-900 mb-6">
            TOOLS
          </h3>
          <div class="flex flex-col gap-3 text-sm sm:text-base text-stone-900/85">
            <p
              v-for="tool in tools"
              :key="tool"
              class="flex items-center gap-3"
            >
              <span class="w-3 h-px bg-stone-900/50"></span>
              <span>{{ tool }}</span>
            </p>
          </div>
        </div>
      </div>

      <!-- BLOQUE 3: FORMACIÓN Y EXPERIENCIA -->
      <div class="bloque-entrada bloque-3 pt-12 border-t border-stone-900/20">
        <h3 class="sombra-seccion font-titulo text-xs sm:text-sm tracking-[0.35em] text-stone-900 mb-6">
          EDUCATION & EXPERIENCE
        </h3>

        <div class="flex flex-col">
          <div
            v-for="entry in backgroundItems"
            :key="entry.year + entry.title"
            class="py-4 border-b border-stone-900/15 last:border-b-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
          >
            <div class="flex items-baseline gap-5">
              <span class="sm:w-28 shrink-0 text-xs tracking-[0.25em] text-stone-900/65 font-semibold">
                {{ entry.year }}
              </span>
              <span class="text-sm sm:text-base font-medium text-stone-900">
                {{ entry.title }}
              </span>
            </div>
            <span class="text-xs sm:text-sm text-stone-900/70 sm:text-right">
              {{ entry.detail }}
            </span>
          </div>
        </div>
      </div>

      <!-- BLOQUE 4: CONTACTO Y CIERRE -->
      <footer class="bloque-entrada bloque-4 pt-12 border-t border-stone-900/20 flex flex-col gap-10">
        <div class="w-full max-w-xl mx-auto flex flex-col items-center gap-6">
          <h3 class="sombra-seccion font-titulo text-xs sm:text-sm tracking-[0.35em] text-stone-900">
            CONTACT
          </h3>

          <form @submit.prevent="submitForm" class="w-full flex flex-col gap-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                v-model="senderName"
                type="text"
                required
                placeholder="NAME"
                class="w-full px-4 py-3 bg-stone-900/[0.04] border border-stone-900/30 text-sm text-stone-900 placeholder:text-stone-900/50 placeholder:text-xs placeholder:tracking-[0.2em] focus:outline-none focus:border-stone-900 transition-colors"
              />
              <input
                v-model="senderEmail"
                type="email"
                required
                placeholder="EMAIL"
                class="w-full px-4 py-3 bg-stone-900/[0.04] border border-stone-900/30 text-sm text-stone-900 placeholder:text-stone-900/50 placeholder:text-xs placeholder:tracking-[0.2em] focus:outline-none focus:border-stone-900 transition-colors"
              />
            </div>

            <textarea
              v-model="messageContent"
              rows="4"
              required
              placeholder="MESSAGE"
              class="w-full px-4 py-3 bg-stone-900/[0.04] border border-stone-900/30 text-sm text-stone-900 placeholder:text-stone-900/50 placeholder:text-xs placeholder:tracking-[0.2em] focus:outline-none focus:border-stone-900 transition-colors resize-none"
            ></textarea>

            <div class="flex flex-col items-center gap-3 pt-2">
              <button
                type="submit"
                class="px-7 py-2 rounded-full border border-stone-900/45 bg-stone-900/[0.04] shadow-[inset_0_0_12px_rgba(28,25,23,0.18)] hover:bg-stone-900 hover:text-stone-100 text-[11px] tracking-[0.25em] pl-[calc(1.75rem+0.25em)] text-stone-900 transition-all duration-300 cursor-pointer"
              >
                SEND MESSAGE
              </button>

              <p
                v-if="formSubmitted"
                class="text-xs tracking-[0.2em] text-stone-900 font-medium"
              >
                SUCCESSFULLY UPLOADED ✓
              </p>
            </div>
          </form>

          <!-- ICONOS DE REDES SOCIALES (ICONIFY) -->
          <div class="flex flex-wrap items-center justify-center gap-5 pt-3">
            <a
              aria-label="Instagram"
              title="Instagram"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full border border-stone-900/35 bg-stone-900/[0.04] flex items-center justify-center text-stone-900/80 hover:bg-stone-900 hover:text-[#ffebd6] hover:border-stone-900 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(28,25,23,0.28)] transition-all duration-300 cursor-pointer"
            >
              <Icon icon="mdi:instagram" class="w-5 h-5" />
            </a>

            <a
              aria-label="ArtStation"
              title="ArtStation"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full border border-stone-900/35 bg-stone-900/[0.04] flex items-center justify-center text-stone-900/80 hover:bg-stone-900 hover:text-[#ffebd6] hover:border-stone-900 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(28,25,23,0.28)] transition-all duration-300 cursor-pointer"
            >
              <Icon icon="mdi:artstation" class="w-5 h-5" />
            </a>

            <a
              aria-label="LinkedIn"
              title="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full border border-stone-900/35 bg-stone-900/[0.04] flex items-center justify-center text-stone-900/80 hover:bg-stone-900 hover:text-[#ffebd6] hover:border-stone-900 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(28,25,23,0.28)] transition-all duration-300 cursor-pointer"
            >
              <Icon icon="mdi:linkedin" class="w-5 h-5" />
            </a>
          </div>
        </div>

        <div class="pt-6 border-t border-stone-900/15 flex items-center justify-between text-[11px] tracking-[0.25em] text-stone-900/65">
          <span>© 2026 YAGO TERRER</span>
          <button
            type="button"
            @click="scrollToTop"
            class="hover:text-stone-950 transition-colors cursor-pointer"
          >
            ↑ BACK TO TOP
          </button>
        </div>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* Degradado naranja muy claro, sacado del halo más luminoso de la portada */
.about-fondo {
  background: linear-gradient(
    to bottom,
    transparent 0px,
    rgba(255, 217, 179, 0.45) 120px,
    #ffd9b3 250px,
    #ffebd6 100%
  );
}

/* Línea vertical: baja al entrar y se recoge hacia arriba al salir */
.linea-vertical-about {
  background: linear-gradient(
    to bottom,
    transparent 0%,
    var(--color-stone-800, #292524) 45%,
    var(--color-stone-900, #1c1917) 100%
  );
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 0.65s cubic-bezier(0.3, 0.5, 0.25, 1);
}

.activo .linea-vertical-about {
  transform: scaleY(1);
  transition: transform 0.85s cubic-bezier(0.3, 0.5, 0.25, 1);
}

/* Estado inicial antes de llegar con el scroll */
.sombra-titulo {
  opacity: 0;
  color: transparent;
  font-weight: 400;
  text-shadow: 0 0 38px rgba(0, 0, 0, 0);
}

.linea-oscura,
.bloque-entrada {
  opacity: 0;
}

.linea-oscura {
  transform: scaleX(0);
  transform-origin: center;
}

/* Título ABOUT: entra en sombra negra densa y se materializa fino, sin saltos */
@keyframes materializar-about {
  0% {
    opacity: 0;
    color: transparent;
    text-shadow:
      0 0 36px rgba(0, 0, 0, 0),
      0 0 18px rgba(0, 0, 0, 0);
  }
  30% {
    opacity: 1;
    color: transparent;
    text-shadow:
      0 0 10px rgba(0, 0, 0, 1),
      0 0 22px rgba(0, 0, 0, 0.95),
      0 0 36px rgba(0, 0, 0, 0.85);
  }
  65% {
    opacity: 1;
    color: rgba(12, 10, 9, 0.65);
    text-shadow:
      0 0 6px rgba(0, 0, 0, 0.85),
      0 0 14px rgba(0, 0, 0, 0.55);
  }
  100% {
    opacity: 1;
    color: #1c1917;
    text-shadow: none;
  }
}

.activo .sombra-titulo {
  animation: materializar-about 1.45s ease-out 0.65s forwards;
}

/* Línea horizontal debajo de ABOUT abriéndose desde el centro */
@keyframes abrir-linea-oscura {
  0% {
    opacity: 0;
    transform: scaleX(0);
  }
  100% {
    opacity: 1;
    transform: scaleX(1);
  }
}

.activo .linea-oscura {
  animation: abrir-linea-oscura 0.9s ease-out 1.55s forwards;
}

/* Entrada escalonada de los bloques */
@keyframes subir-bloque {
  0% {
    opacity: 0;
    transform: translateY(18px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.activo .bloque-entrada {
  animation: subir-bloque 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.activo .bloque-1 { animation-delay: 1.75s; }
.activo .bloque-2 { animation-delay: 1.95s; }
.activo .bloque-3 { animation-delay: 2.15s; }
.activo .bloque-4 { animation-delay: 2.35s; }

/* Sombra sutil en los subtítulos de sección */
.sombra-seccion {
  text-shadow:
    0 1px 1px rgba(28, 25, 23, 0.18),
    0 0 14px rgba(28, 25, 23, 0.22);
}
</style>