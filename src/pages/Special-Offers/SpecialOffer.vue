<script setup>
import { ref, onMounted } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import SpecialOffers from '@/components/SpecialOffers.vue'
import { useOffers } from '@/composable/useOffers'

const slides = [
  '/SO/SO-1.png',
  '/SO/SO-2.png',
  '/SO/SO-3.png',
  '/SO/SO-4.png',
  '/SO/SO-5.png',
]

const { offers, loading, error, fetchOffers } = useOffers()
onMounted(fetchOffers)

const carousel = ref(null)
const goPrev = () => carousel.value?.prev()
const goNext = () => carousel.value?.next()
</script>

<template>
  <!--Section 1-->
  <div class="relative">
    <section id="hero" class="relative overflow-hidden text-white h-screen">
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
        <h2 class="text-2xl sm:text-3xl mb-3 sm:mb-4">HOLIDAY INN EXPRESS BALI SUNSET ROAD</h2>
        <h2 class="text-4xl sm:text-5xl font-bold">SPECIAL OFFERS</h2>
      </div>
    </section>

    <!--Section 2-->
    <section class="bg-white py-12 sm:py-16">
      <div class="max-w-5xl mx-auto px-4 text-center">
        <h2 class="mt-4 text-[#0a2f6f] text-2xl sm:text-3xl font-extrabold uppercase tracking-wider">
          SPECIAL OFFERS
        </h2>
        <p class="mt-4 text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover our latest promotions curated to elevate your stay.
        </p>
      </div>
    </section>

    <!--Section 3-->
    <section class="bg-white">
      <div class="max-w-6xl mx-auto px-4 py-8">
        <div v-if="loading" class="text-center text-slate-500">Loading offers…</div>
        <div v-else-if="error" class="text-center text-red-600">Failed to load offers: {{ error }}</div>
        <SpecialOffers v-else :offers="offers" title="SPECIAL OFFERS" />
      </div>
    </section>
  </div>
</template>
