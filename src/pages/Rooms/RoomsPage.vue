<script setup>
import { ref, onMounted, computed } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import { Icon } from '@iconify/vue'
import { useRooms } from '@/composable/useRoom'

const slides = [
  '/roomsuites/RoomsSuites-1.png',
  '/roomsuites/RoomsSuites-2.png',
  '/roomsuites/RoomsSuites-3.png',
  '/roomsuites/RoomsSuites-4.png',
]

const carousel = ref(null)
const goPrev = () => carousel.value?.prev()
const goNext = () => carousel.value?.next()

const { rooms, loading, error, fetchRooms } = useRooms()
onMounted(fetchRooms)

const introTitle = 'ROOMS & SUITES'
const introText = 'Discover our collection of rooms and suites, designed with smart functionality and contemporary style to ensure a restful stay in the heart of Bali.'


const safeRooms = computed(() => Array.isArray(rooms.value) ? rooms.value : [])
const findByTitle = (needle) => {
  const n = String(needle || '').toLowerCase()
  return safeRooms.value.find(r => String(r?.title || '').toLowerCase().includes(n))
}

const standardRoom = computed(() =>
  findByTitle('standard') || safeRooms.value[0] || {
    title: 'Standard Room',
    slug: 'standard-room',
    images: ['/roomsuites/standard_room1.png', '/roomsuites/room-3.png'],
    facilitiesShort: ['2 Twin Beds or 1 Queen', '30 sqm', 'Pool View'],
    description: 'Comfortable, modern room—perfect for both business and leisure stays in Bali.',
  }
)

const suiteRoom = computed(() =>
  findByTitle('one bedroom suite') || findByTitle('suite') || safeRooms.value[1] || {
    title: 'One Bedroom Suite',
    slug: 'one-bedroom-suite',
    images: ['/roomsuites/onebed_1.png', '/roomsuites/standard_room2.png'],
    facilitiesShort: ['1 King Bed', '57 sqm', 'Pool View'],
    description: 'Spacious suite with curated comforts for an elevated stay.',
  }
)

const firstImg  = (arr) => (Array.isArray(arr) && arr[0]) || '/placeholder-room.jpg'
const secondImg = (arr) => (Array.isArray(arr) && arr[1]) || firstImg(arr)

const getFromList = (list, re) => (Array.isArray(list) ? list.find(s => re.test(String(s))) : '')
const normalizeSize = (s) => {
  let t = String(s || '')
  if (/^\d+(\.\d+)?$/.test(t)) t = `${t} SQM`
  t = t.replace(/m2|m²/gi, 'SQM')
  return t
}
const toUpper = (s) => String(s || '').toUpperCase()
const toUpperBeds = (s) => toUpper(s).replaceAll('BED', 'BEDS')

const display = (room) => {
  const list = room?.facilitiesShort
  const bed  = room?.bed  || getFromList(list, /bed/i)   || ''
  const size = room?.size || getFromList(list, /(sqm|m²|m2|\d+\s*(m|sqm))/i) || ''
  const view = room?.view || getFromList(list, /view/i)  || ''
  return {
    bed : toUpperBeds(bed),
    size: toUpper(normalizeSize(size)),
    view: toUpper(view),
  }
}
</script>

<template>
  <div class="relative">
    <!-- Section 1 -->
    <section id="hero" class="relative overflow-hidden text-white h-screen">
      <Carousel ref="carousel" :items-to-show="1" :wrap-around="true" :autoplay="5000" :pause-autoplay-on-hover="true"
        :mouse-drag="true" :touch-drag="true" :transition="600" class="h-full">
        <Slide v-for="(img, i) in slides" :key="i">
          <div class="relative h-screen w-full">
            <img :src="img" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          </div>
        </Slide>
      </Carousel>

      <div class="pointer-events-none absolute inset-0 bg-black/30"></div>
      <button @click="goPrev"
        class="absolute left-4 bottom-24 sm:bottom-20 z-20 bg-white/30 hover:bg-white/50 text-white rounded-full p-3 transition"
        aria-label="Previous slide">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button @click="goNext"
        class="absolute right-4 bottom-24 sm:bottom-20 z-20 bg-white/30 hover:bg-white/50 text-white rounded-full p-3 transition"
        aria-label="Next slide">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <div
        class="pointer-events-none absolute inset-x-0 bottom-[18%] sm:bottom-[16%] grid justify-center text-center z-10 px-4">
        <h2 class="text-2xl sm:text-3xl mb-3 sm:mb-4">HOLIDAY INN EXPRESS BALI SUNSET ROAD</h2>
        <h2 class="text-4xl sm:text-5xl font-bold">ROOMS & SUITES</h2>
      </div>
    </section>

    <!-- Section 2 -->
    <section class="relative overflow-hidden bg-[url('/bg-section3-facilities.png')] bg-cover bg-center px-6 py-20">
      <div class="absolute inset-0 bg-white/30"></div>
      <div class="relative max-w-4xl mx-auto text-center z-10">
        <h2 class="text-[#002D72] text-3xl sm:text-4xl font-extrabold tracking-wide">{{ introTitle }}</h2>
        <p class="mt-6 text-[#002D72]/90 text-base sm:text-lg leading-relaxed">{{ introText }}</p>
      </div>
    </section>

    <div v-if="loading" class="max-w-6xl mx-auto px-6 py-12 text-center">Loading rooms…</div>
    <div v-else-if="error" class="max-w-6xl mx-auto px-6 py-12 text-center text-red-600">
      Failed to load rooms: {{ error }}
    </div>

    <!-- Section 3 -->
    <section v-else class="relative overflow-hidden py-10 px-4 lg:py-16 lg:px-6">
      <div class="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between gap-14">
        <div class="relative flex-shrink-0 lg:w-1/2 max-w-md">
          <div class="absolute top-10 -right-6 w-[55%] h-[65%] rounded-3xl bg-[#0C3C82] hidden sm:block"></div>
          <div class="relative z-10 w-full rounded-3xl overflow-hidden shadow-lg aspect-[3/4]">
            <img :src="firstImg(standardRoom.images)" :alt="standardRoom.title" class="w-full h-full object-cover">
          </div>
        </div>

        <div class="w-full lg:w-1/2 space-y-6">
          <h2 class="text-center lg:text-left text-2xl sm:text-5xl font-medium tracking-tight text-[#0C3C82]">
            {{ (standardRoom.title || 'Standard Room').toUpperCase() }}
          </h2>
          <div class="grid grid-cols-3 gap-3 sm:gap-4 place-items-center">
            <div class="flex flex-col items-center gap-2">
              <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/80 text-[#0C3C82] flex items-center justify-center border">
                <Icon icon="mdi:bed-king-outline" class="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <span class="text-[9px] sm:text-[10px] font-semibold tracking-wide text-center uppercase leading-3 text-[#0C3C82]">
                {{ display(standardRoom).bed }}
              </span>
            </div>
            <div class="flex flex-col items-center gap-2">
              <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/80 text-[#0C3C82] flex items-center justify-center border">
                <Icon icon="mdi:arrow-expand-horizontal" class="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <span class="text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase text-[#0C3C82]">
                {{ display(standardRoom).size }}
              </span>
            </div>
            <div class="flex flex-col items-center gap-2">
              <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/80 text-[#0C3C82] flex items-center justify-center border">
                <Icon icon="mdi:binoculars" class="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <span class="text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase text-[#0C3C82]">
                {{ display(standardRoom).view }}
              </span>
            </div>
          </div>

          <p class="text-slate-600 text-sm leading-6 text-center lg:text-left">
            {{ standardRoom.excerpt || standardRoom.description || 'Comfortable, modern room—perfect for both business and leisure stays in Bali.' }}
          </p>

          <div class="flex flex-col items-center lg:items-start gap-3 w-full">
            <RouterLink :to="standardRoom.slug ? `/rooms-and-suites/${standardRoom.slug}` : '#'"
              class="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl border border-[#0C3C82] text-[#0C3C82] hover:bg-[#0C3C82] hover:text-white transition w-full lg:w-auto"
              :class="!standardRoom.slug && 'pointer-events-none opacity-60'">
              View Details
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z" />
              </svg>
            </RouterLink>
          </div>

          <img :src="secondImg(standardRoom.images)" :alt="`${standardRoom.title} detail`"
            class="rounded-3xl object-cover shadow-lg mt-2 hidden lg:block">
        </div>
      </div>
    </section>

    <!-- Section 4 -->
    <section v-if="!loading && !error" class="relative overflow-hidden py-16 px-6">
      <div class="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between gap-14">
        <div class="relative flex-shrink-0 lg:w-1/2 max-w-md">
          <div class="absolute top-12 -right-6 w-[55%] h-[80%] rounded-3xl bg-[#0C3C82] hidden sm:block"></div>
          <div class="relative z-10 w-full rounded-3xl overflow-hidden shadow-lg aspect-[3/4]">
            <img :src="firstImg(suiteRoom.images)" :alt="suiteRoom.title" class="w-full h-full object-cover">
          </div>
        </div>

        <div class="w-full lg:w-1/2 space-y-6">
          <h2 class="text-center lg:text-left text-2xl sm:text-5xl font-medium tracking-tight text-[#0C3C82]">
            {{ (suiteRoom.title || 'One Bedroom Suite').toUpperCase() }}
          </h2>
          <div class="grid grid-cols-3 gap-3 sm:gap-4 place-items-center">
            <div class="flex flex-col items-center gap-2">
              <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/80 text-[#0C3C82] flex items-center justify-center border">
                <Icon icon="mdi:bed-king-outline" class="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <span class="text-[9px] sm:text-[10px] font-semibold tracking-wide text-center uppercase leading-3 text-[#0C3C82]">
                {{ display(suiteRoom).bed }}
              </span>
            </div>
            <div class="flex flex-col items-center gap-2">
              <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/80 text-[#0C3C82] flex items-center justify-center border">
                <Icon icon="mdi:arrow-expand-horizontal" class="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <span class="text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase text-[#0C3C82]">
                {{ display(suiteRoom).size }}
              </span>
            </div>
            <div class="flex flex-col items-center gap-2">
              <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/80 text-[#0C3C82] flex items-center justify-center border">
                <Icon icon="mdi:binoculars" class="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <span class="text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase text-[#0C3C82]">
                {{ display(suiteRoom).view }}
              </span>
            </div>
          </div>

          <p class="text-slate-600 text-sm leading-6 text-center lg:text-left">
            {{ suiteRoom.excerpt || suiteRoom.description || 'Spacious suite with curated comforts for an elevated stay.' }}
          </p>

          <div class="flex flex-col items-center lg:items-start gap-3 w-full">
            <RouterLink :to="suiteRoom.slug ? `/rooms-and-suites/${suiteRoom.slug}` : '#'"
              class="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl border border-[#0C3C82] text-[#0C3C82] hover:bg-[#0C3C82] hover:text-white transition w-full lg:w-auto"
              :class="!suiteRoom.slug && 'pointer-events-none opacity-60'">
              View Details
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z" />
              </svg>
            </RouterLink>
          </div>

          <img :src="secondImg(suiteRoom.images)" :alt="`${suiteRoom.title} detail`"
            class="rounded-3xl object-cover shadow-lg mt-2 hidden lg:block">
        </div>
      </div>
    </section>
  </div>
</template>
