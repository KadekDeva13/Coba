<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const open = ref(false)
const drawer = ref(null)
const isOnHero = ref(true)
let heroObserver = null

const HERO_SELECTOR = '#hero'

function setupHeroObserver() {
  if (heroObserver) {
    heroObserver.disconnect()
    heroObserver = null
  }

  const el = document.querySelector(HERO_SELECTOR)
  if (!el) {
    isOnHero.value = false
    return
  }

  heroObserver = new IntersectionObserver(
    (entries) => {
      const e = entries[0]
      isOnHero.value = e.isIntersecting && e.intersectionRatio >= 0.4
    },
    {
      root: null,
      threshold: [0, 0.4, 1.0],
      rootMargin: '0px',
    }
  )
  heroObserver.observe(el)
}
const menus = [
  'HOME', 'ROOMS & SUITES', 'FACILITIES',
  'DINING', 'MEETINGS & EVENTS', 'SPECIAL OFFERS',
  'LOCAL AREA', 'GALLERY', 'CONTACT US'
]

const PATHS = {
  HOME: '/', 'ROOMS & SUITES': '/rooms-and-suites', FACILITIES: '/facilities',
  DINING: '/dining', 'MEETINGS & EVENTS': '/meetings-and-events',
  'SPECIAL OFFERS': '/special-offers', 'LOCAL AREA': '/local-area',
  GALLERY: '/gallery', 'CONTACT US': '/contact-us'
}

const pathOf = (label) => PATHS[label] ?? '/'
const onNavigate = () => { open.value = false }
const isActive = (label) => route.path === pathOf(label)

watch(open, async (v) => {
  if (v) {
    document.body.classList.add('overflow-hidden')
    await nextTick()
    drawer.value?.focus()
  } else {
    document.body.classList.remove('overflow-hidden')
  }
})

onMounted(() => {
  document.body.classList.remove('overflow-hidden')
  setupHeroObserver()
})

watch(() => route.fullPath, () => {
  nextTick(() => setupHeroObserver())
})

onBeforeUnmount(() => {
  document.body.classList.remove('overflow-hidden')
  if (heroObserver) heroObserver.disconnect()
})

</script>


<template>
  <header :class="[
    'fixed inset-x-0 top-0 z-[60] h-[64px] lg:h-[72px] transition-colors duration-300',
    'backdrop-blur-[2px]',
    isOnHero ? 'bg-transparent' : 'bg-[#042f6f]/95 shadow-md'
  ]">
    <div class="w-full px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-[1fr_auto_1fr] items-center">
        <div class="flex items-center justify-self-start mt-4">
          <button class="grid place-items-center w-11 h-11  text-white hover:bg-white/10" @click="open = true"
            aria-label="Open menu">
            <span class="sr-only">Open menu</span>
            <span class="flex flex-col gap-[6px]">
              <i class="block h-[2px] w-6 bg-white/90 rounded"></i>
              <i class="block h-[2px] w-6 bg-white/90 rounded"></i>
              <i class="block h-[2px] w-6 bg-white/90 rounded"></i>
            </span>
          </button>
          <span class="hidden sm:block h-6 w-px bg-white/90 mx-3"></span>

          <router-link to="/special-offers"
            class="hidden sm:inline-flex items-center gap-2 h-11 px-4 text-white font-semibold tracking-wide hover:text-white/80">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2">
              <path
                d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0l-7.17-7.17a2 2 0 0 1-.59-1.41V5a2 2 0 0 1 2-2h7a2 2 0 0 1 1.41.59l7.17 7.17a2 2 0 0 1 0 2.83z" />
              <circle cx="7.5" cy="7.5" r="1.5" />
            </svg>
            <span>SPECIAL OFFERS</span>
          </router-link>
        </div>

        <a href="/" class="justify-self-center inline-fle mt-3">
          <img src="@/assets/logo.png" alt="Holiday Inn Express" class="h-8 lg:h-9 object-contain" />
        </a>

        <div class="flex items-center gap-3 justify-self-end">
          <router-link to="/contact-us"
            class="hidden md:inline-flex items-center gap-2 h-11 px-4 text-white font-semibold tracking-wide hover:text-white/80 mt-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M3 5a2 2 0 012-2h3.3a1 1 0 01.95.69l1.35 4.05a1 1 0 01-.5 1.2l-2.2 1.1a11.1 11.1 0 005.52 5.52l1.1-2.2a1 1 0 011.2-.5l4.05 1.35A1 1 0 0121 17.7V21a2 2 0 01-2 2h-1C9.82 23 1 14.18 1 4V3a2 2 0 012-2z" />
            </svg>
            <span>CONTACT US</span>
          </router-link>

          <router-link to="/"
            class="hidden md:inline-flex items-center gap-2 h-11 px-4 rounded-md border border-white/30 text-white font-semibold tracking-wide hover:bg-white/10 mt-2">
            BOOK NOW
          </router-link>
        </div>
      </div>
    </div>
  </header>




  <div v-if="open" class="fixed inset-0 bg-black/50 backdrop-blur-[1px] z-[70]" @click="open = false"></div>

  <aside class="fixed inset-y-0 left-0 w-[90vw] max-w-sm z-[80] text-white grid grid-rows-[auto,1fr,auto]
           shadow-2xl overflow-hidden transform transition-transform duration-300 will-change-transform"
    :class="open ? 'translate-x-0' : '-translate-x-full'" role="dialog" aria-modal="true" tabindex="-1" ref="drawer"
    @keydown.esc="open = false">
    <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('/Background.png');"></div>
    <div class="absolute inset-0 bg-gradient-to-b from-[#0f2a50]/90 to-[#14355f]/90"></div>

    <div class="relative flex items-center justify-between px-4 pt-4 pb-2">
      <button class="text-white text-2xl p-2 rounded focus:outline-none focus:ring-2 focus:ring-white/60"
        @click="open = false" aria-label="Close">
        ✕
      </button>
            <router-link to="/"
            class="hidden md:inline-flex items-center gap-2 h-11 px-4 rounded-md border border-white/30 text-white font-semibold tracking-wide hover:bg-white/10 mt-2">
            BOOK NOW
          </router-link>
    </div>
    


    <nav class="relative overflow-y-auto">
      <router-link v-for="(m, i) in menus" :key="i" :to="pathOf(m)" @click="onNavigate(m)"
        class="flex items-center justify-between px-4 py-3 font-bold tracking-wide hover:bg-white/10"
        :class="isActive(m) ? 'bg-white/10' : ''">
        <span>{{ m }}</span>
        <span class="text-lg opacity-90">›</span>
      </router-link>
    </nav>

    <footer class="relative px-4 py-4 text-sm space-y-2">
      <div class="flex items-center gap-2 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="white">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 5a2 2 0 012-2h3.3a1 1 0 01.95.69l1.35 4.05a1 1 0 01-.5 1.2l-2.2 1.1a11.1 11.1 0 005.52 5.52l1.1-2.2a1 1 0 011.2-.5l4.05 1.35A1 1 0 0121 17.7V21a2 2 0 01-2 2h-1C9.82 23 1 14.18 1 4V3a2 2 0 012-2z" />
        </svg>
        Reservation : 001 803 016 0061
      </div>

      <div class="flex items-center gap-2 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="white">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 5a2 2 0 012-2h3.3a1 1 0 01.95.69l1.35 4.05a1 1 0 01-.5 1.2l-2.2 1.1a11.1 11.1 0 005.52 5.52l1.1-2.2a1 1 0 011.2-.5l4.05 1.35A1 1 0 0121 17.7V21a2 2 0 01-2 2h-1C9.82 23 1 14.18 1 4V3a2 2 0 012-2z" />
        </svg>
        Front desk : 62-361-2014900
      </div>

      <div class="flex items-center gap-2 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="white">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4 6h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 8l-10 6L2 8" />
        </svg>
        reservation.dpssr@ihg.com
      </div>

      <div class="flex items-center gap-2 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="white">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11a3 3 0 100-6 3 3 0 000 6z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 22s8-4.5 8-10a8 8 0 10-16 0c0 5.5 8 10 8 10z" />
        </svg>
        Jl. Sunset Road, No. 99X Kuta, Bali
      </div>
    </footer>
  </aside>
</template>
