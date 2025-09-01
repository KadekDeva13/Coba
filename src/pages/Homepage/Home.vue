<script setup>
defineOptions({ name: 'HomePageView' })

import AnimationRoomsHome from '@/components/AnimationRoomsHome.vue'
import SpecialOffers from '@/components/SpecialOffers.vue'
import { ref, onMounted, computed } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import { Icon } from '@iconify/vue'
import { useRooms } from '@/composable/useRoom'
import { useOffers } from '@/composable/useOffers'

const slides = [
  '/homepage/bg-home.png',
  '/homepage/bg-home-1.png',
  '/homepage/bg-home-2.png',
  '/homepage/bg-home-3.png',
  '/homepage/bg-home-4.png'
]

const carousel = ref(null)
const goPrev = () => carousel.value?.prev()
const goNext = () => carousel.value?.next()

const amenities = [
  { icon: 'mdi:ice-cream', label: 'KIDS EAT FREE' },
  { icon: 'mdi:parking', label: 'ON-SITE PARKING' },
  { icon: 'mdi:smoking-off', label: 'SMOKE-FREE HOTEL' },
  { icon: 'mdi:bread-slice-outline', label: 'FREE BREAKFAST' },
  { icon: 'mdi:pool', label: 'POOL' },
  { icon: 'mdi:wifi', label: 'WI-FI ACCESS' },
  { icon: 'mdi:dumbbell', label: 'FITNESS CENTER' },
  { icon: 'mdi:silverware-fork-knife', label: 'ON-SITE RESTAURANT' },
]

const { rooms: apiRooms, loading: roomsLoading, error: roomsError, fetchRooms } = useRooms()

const rawRooms = computed(() => {
  const v = apiRooms.value
  if (Array.isArray(v)) return v
  return v?.items || v?.data || v?.rooms || []
})

const findByTitle = (needle) => {
  const n = String(needle || '').toLowerCase()
  return rawRooms.value.find(r => String(r?.title || '').toLowerCase().includes(n))
}

const makeHomeRoom = (r, fallbackTitle) => {
  if (!r) return null

  const images = Array.isArray(r.images)
    ? r.images.map(i => (typeof i === 'string' ? i : (i?.url || i?.src || ''))).filter(Boolean)
    : []

  const facilities = (r.facilitiesShort && r.facilitiesShort.length)
    ? r.facilitiesShort
    : [r.bed, r.size, r.view].filter(Boolean).slice(0, 3)

  return {
    title: (r.title || fallbackTitle || '').toUpperCase(),
    images,
    facilities,
    slug: r.slug || '',
  }
}

const standardRoom = computed(() =>
  makeHomeRoom(findByTitle('standard') || rawRooms.value[0], 'Standard Room')
)

const suiteRoom = computed(() =>
  makeHomeRoom(findByTitle('one bedroom suite') || findByTitle('suite') || rawRooms.value[1], 'One Bedroom Suite')
)

const homeRooms = computed(() => {
  const list = [standardRoom.value, suiteRoom.value].filter(Boolean)
  if (list.length === 1) return [...list, list[0]]
  return list
})

const { offers: apiOffers, loading: offersLoading, error: offersError, fetchOffers } = useOffers()
const homeOffers = computed(() => (Array.isArray(apiOffers.value) ? apiOffers.value : []).slice(0, 4))

onMounted(() => {
  fetchRooms()
  fetchOffers()
})
</script>

<template>
  <!--Section 1-->
  <div id="hero" class="relative">
    <section class="relative overflow-hidden text-white h-screen">
      <Carousel
        ref="carousel"
        :items-to-show="1"
        :wrap-around="true"
        :autoplay="5000"
        :pause-autoplay-on-hover="true"
        :mouse-drag="true"
        :touch-drag="true"
        :transition="600"
        class="h-full"
      >
        <Slide v-for="(img, i) in slides" :key="i">
          <div class="relative h-screen w-full">
            <img :src="img" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          </div>
        </Slide>
      </Carousel>

      <div class="pointer-events-none absolute inset-0 bg-black/30"></div>

      <button
        @click="goPrev"
        class="absolute left-4 bottom-24 sm:bottom-20 z-20 bg-white/30 hover:bg-white/50 text-white rounded-full p-3 transition"
        aria-label="Previous slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        @click="goNext"
        class="absolute right-4 bottom-24 sm:bottom-20 z-20 bg-white/30 hover:bg-white/50 text-white rounded-full p-3 transition"
        aria-label="Next slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div class="pointer-events-none absolute inset-x-0 bottom-[18%] sm:bottom-[16%] grid justify-center text-center z-10 px-4">
        <h2 class="text-2xl sm:text-3xl mb-3 sm:mb-4">WELCOME TO</h2>
        <h2 class="text-4xl sm:text-5xl font-bold">HOLIDAY INN EXPRESS <br />BALI SUNSET ROAD</h2>
      </div>
    </section>
  </div>

  <!-- SECTION 2 -->
  <section class="relative overflow-hidden text-white">
    <div class="absolute inset-0 bg-[url('/bg-section.png')] bg-repeat bg-center bg-[length:320px_320px] opacity-100"></div>
    <div class="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center mt-4">
      <h2 class="text-3xl font-bold">HOLIDAY INN EXPRESS BALI SUNSET ROAD</h2>
      <p class="leading-relaxed opacity-90">
        Just 12 minutes from Ngurah Rai Airport, we're your ideal base for business or leisure.
        Enjoy modern rooms, free Wi-Fi, a refreshing pool, 24/7 fitness center, and our
        complimentary Express Start Breakfast.
      </p>
      <p class="leading-relaxed opacity-90 mt-6">
        Indulge at Indonesia's first EXPRESS Café &amp; Bar and explore nearby gems like
        Kuta Beach, Seminyak Square, and Beachwalk Shopping Centre. Everything you need for a
        perfect Bali getaway!
      </p>
    </div>
  </section>

  <!-- SECTION 3 -->
  <section id="rooms-amenities" class="relative bg-[url('/bg-section1.png')] bg-cover bg-center">
    <div class="absolute inset-0 bg-white/0"></div>

    <div class="py-12 sm:py-16">
      <h2 class="text-[#042f6f] text-2xl sm:text-3xl font-extrabold tracking-wide text-center mb-10">
        ROOMS & SUITES
      </h2>

      <div v-if="roomsLoading" class="text-center py-6">Loading rooms…</div>
      <div v-else-if="roomsError" class="text-center py-6 text-red-600">{{ roomsError }}</div>
      <AnimationRoomsHome v-else :rooms="homeRooms" />
    </div>

    <!--  AMENITIES -->
    <div class="pt-4 pb-12 sm:pb-16">
      <h2 class="text-[#042f6f] text-2xl sm:text-3xl font-extrabold tracking-wide text-center mb-10">
        HOTEL AMENITIES
      </h2>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-6 text-center">
        <div v-for="(item, idx) in amenities" :key="idx" class="flex flex-col items-center">
          <div class="bg-[#e6f2ff] rounded-full w-20 h-20 flex items-center justify-center mb-3">
            <Icon :icon="item.icon" class="text-[#042f6f] w-10 h-10" />
          </div>
          <p class="text-[#042f6f] text-sm font-semibold tracking-wide">{{ item.label }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 4 -->
  <section id="dining" class="bg-white py-12 sm:py-16">
    <div class="px-4">
      <div class="overflow-hidden shadow-lg rounded-none">
        <img src="/homepage/bg-home-2.png" alt="Express Cafe & Bar" class="w-full h-auto object-cover" />
      </div>
      <div class="mt-8 text-center mx-auto max-w-[22rem] sm:max-w-3xl">
        <p class="text-[#042f6f] uppercase tracking-[0.18em] text-[13px] font-semibold">Dining</p>

        <h2 class="text-[#042f6f] text-2xl font-extrabold mt-1">EXPRESS CAFE &amp; BAR</h2>

        <p class="mt-3 text-[13.5px] leading-6 text-gray-700">
          Experience a culinary adventure at Holiday Inn Express Bali Sunset Road.
          The Express Cafe &amp; Bar provides all-day dining with a diverse menu.
          Enjoy delectable dishes and drinks in a cozy ambiance.
        </p>
        <RouterLink
          to="/dining"
          class="sm:hidden inline-flex items-center gap-2 mt-4 text-[#042f6f] font-semibold text-[13.5px]"
          aria-label="View details dining"
        >
          View Details
          <span class="inline-flex h-5 w-5 items-center justify-center rounded-full ring-1 ring-[#042f6f]">
            <svg viewBox="0 0 20 20" fill="none" class="h-3.5 w-3.5">
              <path d="M7 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </RouterLink>
      </div>
    </div>
  </section>

  <!--Section 5-->
  <section id="special-offers" class="bg-[url('/bg-section3-facilities.png')]">
    <div v-if="offersLoading" class="text-center py-10">Loading offers…</div>
    <div v-else-if="offersError" class="text-center py-10 text-red-600">{{ offersError }}</div>
    <SpecialOffers v-else :offers="homeOffers" title="SPECIAL OFFERS" />
  </section>
</template>
