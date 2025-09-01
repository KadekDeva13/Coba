<script setup>
defineOptions({ name: 'StandardRoomsPageView' })

import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import { Icon } from '@iconify/vue'
import { useRooms } from '@/composable/useRoom'

const slides = [
  '/roomsuites/room-3.png',
  '/roomsuites/suite-2.png',
  '/roomsuites/standard_room1.png',
  '/roomsuites/RoomsSuites-2.png',
]
const carousel = ref(null)
const goPrev = () => carousel.value?.prev()
const goNext = () => carousel.value?.next()
const { fetchRoomBySlug } = useRooms()
const room = ref(null)
const loading = ref(false)
const error = ref(null)

const load = async () => {
  loading.value = true
  error.value = null
  try {
    const data = await fetchRoomBySlug('standard-room')
    room.value = data
    if (data?.title) document.title = `${data.title} · Holiday Inn Express Bali Sunset Road`
  } catch (e) {
    console.error(e)
    error.value = 'Gagal memuat data kamar.'
  } finally {
    loading.value = false
  }
}

const sectionRef = ref(null)
const showDetail = ref(false)
const pending = ref(false)

const updateState = () => {
  if (!sectionRef.value) return
  const rect = sectionRef.value.getBoundingClientRect()
  const trigger = window.innerHeight * 0.60
  showDetail.value = rect.top < trigger
}
const onScroll = () => {
  if (!pending.value) {
    pending.value = true
    requestAnimationFrame(() => { updateState(); pending.value = false })
  }
}

onMounted(() => {
  load()
  updateState()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', updateState)
  window.addEventListener('load', updateState)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', updateState)
  window.removeEventListener('load', updateState)
})

const isUrl = (s) => typeof s === 'string' && /^https?:\/\//i.test(s || '')
const isInlineSvg = (s) => typeof s === 'string' && s.trim().startsWith('<svg')
</script>

<template>
  <div class="relative">
    <!-- Section 1 -->
    <section id="hero" class="relative overflow-hidden text-white h-screen">
      <div class="absolute inset-0 bg-black/30 z-0 pointer-events-none"></div>

      <Carousel ref="carousel" :items-to-show="1" :wrap-around="true" :autoplay="5000"
        :pause-autoplay-on-hover="true" :mouse-drag="true" :touch-drag="true" :transition="600" class="h-full">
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

      <div class="pointer-events-none absolute inset-x-0 bottom-[18%] sm:bottom-[16%] grid justify-center text-center z-10 px-4">
        <h2 class="text-2xl sm:text-3xl mb-3 sm:mb-4">HOLIDAY INN EXPRESS BALI SUNSET ROAD</h2>
        <h2 class="text-4xl sm:text-5xl font-bold">STANDARD ROOMS</h2>
      </div>
    </section>

    <div v-if="loading" class="text-center py-10">Loading…</div>
    <div v-else-if="error" class="text-center py-10 text-red-600">{{ error }}</div>

    <template v-else-if="room">
      <!-- Section 2 -->

      <section ref="sectionRef"
        class="relative overflow-hidden bg-[url('/bg-section3-facilities.png')] bg-cover bg-center px-4 sm:px-6 py-14 sm:py-20">
        <div class="absolute inset-0 bg-white/30"></div>

        <div class="relative z-10 max-w-6xl mx-auto">
          <div class="relative min-h-[80vh] sm:min-h-screen flex items-start pt-14 sm:pt-20">
            <transition :enter-active-class="'transition-all duration-500'"
              :leave-active-class="'transition-all duration-500'" enter-from-class="opacity-0 translate-y-4"
              enter-to-class="opacity-100 translate-y-0" leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-4">
              <div v-if="!showDetail" class="text-center space-y-4 w-full">
                <h2 class="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-wide text-[#0C3C82]">
                  {{ (room.title || '').toUpperCase() }}
                </h2>
                <p class="max-w-3xl mx-auto text-slate-600 text-sm sm:text-base px-2" v-html="room.excerptHtml"></p>
              </div>
            </transition>

            <transition :enter-active-class="'transition-all duration-500'"
              :leave-active-class="'transition-all duration-500'" enter-from-class="opacity-0 translate-y-4"
              enter-to-class="opacity-100 translate-y-0" leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 translate-y-4">
              <div v-if="showDetail" class="absolute inset-0 flex items-stretch">
                <div class="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-14 w-full">
                  <div class="order-1 lg:order-2 relative w-full lg:w-8/12 h-[300px] sm:h-[420px] lg:h-[640px] flex items-center justify-center">
                    <div class="hidden sm:block absolute -bottom-4 sm:-bottom-6 -right-4 sm:-right-6 w-[92%] h-[88%] sm:h-[90%] rounded-[22px] sm:rounded-[26px] bg-[#0C3C82]"></div>
                    <div class="relative z-10 w-full h-full rounded-[22px] sm:rounded-[26px] overflow-hidden shadow-lg">
                      <img :src="room.images?.[0]" alt="Standard Room" class="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div class="order-2 lg:order-1 w-full lg:w-1/2 space-y-5 sm:space-y-6">
                    <h3 class="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#0C3C82]">
                      {{ (room.title || '').toUpperCase() }}
                    </h3>

                    <div class="grid grid-cols-3 gap-3 sm:gap-4 place-items-center">
                      <div class="flex flex-col items-center gap-2">
                        <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/80 text-[#0C3C82] flex items-center justify-center border">
                          <Icon icon="mdi:bed-king-outline" class="w-6 h-6 sm:w-7 sm:h-7" />
                        </div>
                        <span class="text-[9px] sm:text-[10px] font-semibold tracking-wide text-center uppercase leading-3 text-[#0C3C82]">
                          {{ (room.bed || '').toUpperCase().replaceAll('BED', 'BEDS') }}
                        </span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/80 text-[#0C3C82] flex items-center justify-center border">
                          <Icon icon="mdi:arrow-expand-horizontal" class="w-6 h-6 sm:w-7 sm:h-7" />
                        </div>
                        <span class="text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase text-[#0C3C82]">
                          {{ (room.size || '').toUpperCase() }}
                        </span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/80 text-[#0C3C82] flex items-center justify-center border">
                          <Icon icon="mdi:binoculars" class="w-6 h-6 sm:w-7 sm:h-7" />
                        </div>
                        <span class="text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase text-[#0C3C82]">
                          {{ (room.view || '').toUpperCase() }}
                        </span>
                      </div>
                    </div>

                    <p class="text-slate-600 text-sm sm:text-base leading-6" v-html="room.descriptionHtml"></p>
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </div>
      </section>

      <!-- Section 3  -->
      <section class="px-6 py-16">
        <div class="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-start">
          <div class="rounded-[28px] overflow-hidden shadow">
            <img :src="room.images?.[1]" alt="Room photo"
                 class="w-full h-[420px] sm:h-[520px] lg:h-[560px] xl:h-[620px] object-cover" />
          </div>

          <div class="w-full">
            <h3 class="text-[#0C3C82] text-2xl sm:text-3xl font-extrabold tracking-wide mb-6">
              ROOM FACILITIES
            </h3>

            <ul class="border-y border-[#0C3C82]/15 divide-y divide-[#0C3C82]/15">
              <li v-for="(f, i) in room.facilities" :key="i" class="flex items-center gap-4 py-4">
                <span class="w-6 h-6 text-[#0C3C82] flex items-center justify-center">
                  <template v-if="isInlineSvg(f.icon)">
                    <span class="block w-6 h-6 [&_svg]:w-6 [&_svg]:h-6" v-html="f.icon"></span>
                  </template>
                  <template v-else-if="isUrl(f.icon)">
                    <img :src="f.icon" alt="" class="w-6 h-6" />
                  </template>
                  <template v-else>
                    <Icon :icon="f.icon || 'mdi:checkbox-blank-circle-outline'" class="w-6 h-6" />
                  </template>
                </span>
                <span class="text-[#0C3C82] font-medium">{{ f.text }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Section 4 -->

      <section class="px-6 py-16">
        <div class="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.05fr] gap-10 items-start">
          <div class="w-full">
            <h3 class="text-[#0C3C82] text-2xl sm:text-3xl font-extrabold tracking-wide mb-6">
              ROOM AMENITIES
            </h3>

            <ul class="border-y border-[#0C3C82]/15 divide-y divide-[#0C3C82]/15">
              <li v-for="(a, i) in room.amenities" :key="i" class="flex items-center gap-4 py-5">
                <span class="inline-flex h-9 w-9 items-center justify-center">
                  <template v-if="isInlineSvg(a.icon)">
                    <span class="block w-5 h-5 text-[#0C3C82] [&_svg]:w-5 [&_svg]:h-5" v-html="a.icon"></span>
                  </template>
                  <template v-else-if="isUrl(a.icon)">
                    <img :src="a.icon" alt="" class="w-5 h-5" />
                  </template>
                  <template v-else>
                    <Icon :icon="a.icon || 'mdi:checkbox-blank-circle-outline'" class="w-5 h-5 text-[#0C3C82]" />
                  </template>
                </span>
                <span class="text-[#0C3C82] font-medium">{{ a.text }}</span>
              </li>
            </ul>
          </div>

          <div class="rounded-[28px] overflow-hidden shadow">
            <img :src="room.images?.[2]" alt="Room amenity photo"
                 class="w-full h-[440px] sm:h-[520px] lg:h-[600px] xl:h-[660px] object-cover" />
          </div>
        </div>
      </section>
    </template>
  </div>
</template>
