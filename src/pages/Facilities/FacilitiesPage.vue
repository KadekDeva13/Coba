<script setup>
import Card from '@/components/Card.vue'
import { ref, onMounted, computed } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import { Icon } from '@iconify/vue'
import { useFacilities } from '@/composable/useFacilities'

const slides = [
  '/facilities/facilities-1.png',
  '/facilities/facilities-2.png',
  '/facilities/facilities-3.png',
  '/facilities/facilities-4.png',
  '/facilities/facilities-5.png'
]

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

const rows = ref([
  { id: 'details', title: 'HOTEL DETAILS', open: true },
  { id: 'activities', title: 'ACTIVITIES', open: false },
  { id: 'parking', title: 'PARKING & TRANSPORTATION', open: false },
  { id: 'services', title: 'SERVICES', open: false },
])

const hotelInfo = [
  'Front desk: 62-361-2014900',
  'Reservations: 62-361-2089989',
  'Email: reservation.dpssr@ihg.com',
  'Check-in: 3:00 PM',
  'Check-out: 12:00 PM',
  'Late checkout available',
  'Minimum check-in age: 17',
  'Total floors: 6',
  'Total rooms: 72',
  'Accessible rooms: 1',
  'Languages spoken: English, Indonesian, Chinese',
  'Credit cards accepted: American Express, Visa, MasterCard, Diners Club, Carte Blanche, JCB'
]

const toggle = (i) => (rows.value[i].open = !rows.value[i].open)
const accessibility = ['Registration desk']
const convenience = ['Complimentary filtered water', 'Connecting rooms available']
const carousel = ref(null)
const goPrev = () => carousel.value?.prev()
const goNext = () => carousel.value?.next()

const { facilities, loading, error, fetchFacilities } = useFacilities()
onMounted(fetchFacilities)

const facilityCards = computed(() =>
  facilities.value.map((f, i) => ({
    key: f.id ?? f.slug ?? i,
    title: (f.title || '').toUpperCase(),
    subtitle: 'HOTEL FACILITIES',
    image: f.images?.[0] || '/facilities/placeholder.png',
    imagePosition: i % 2 === 0 ? 'left' : 'right',
    hours: f.hours || null,
    location: f.location || null,
    facilities: (f.bullets && f.bullets.length) ? f.bullets : undefined,
    description: f.descriptionText || undefined,
  }))
)

</script>

<template>
  <!--Section 1-->
  <div id="hero" class="relative">
    <section class="relative overflow-hidden text-white h-screen">
      <Carousel ref="carousel" :items-to-show="1" :wrap-around="true" :autoplay="5000" :pause-autoplay-on-hover="true"
        :mouse-drag="true" :touch-drag="true" :transition="600" class="h-full">
        <Slide v-for="(img, i) in slides" :key="i">
          <div class="realtive h-screen w-full">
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
        <h2 class="text-4xl sm:text-5xl font-bold">FACILITIES</h2>
      </div>
    </section>
  </div>

  <!--SECTION 2-->
  <section class="bg-white py-12 sm:py-16">
    <div class="max-w-5xl mx-auto px-4 text-center">
      <h2 class="mt-4 text-[#0a2f6f] text-2xl sm:text-3xl font-extrabold uppercase tracking-wider">
        HOTEL FACILITIES
      </h2>
      <p class="mt-4 text-gray-600 max-w-3xl mx-auto leading-relaxed">
        Our hotel is designed to balance wellness and relaxation with two signature facilities. Guests can stay active
        any time of the day at the Fitness Center, open 24 hours and equipped with treadmills, stationary bicycles,
        stair steppers, and free weights. For leisure, the outdoor Swimming Pool offers the perfect spot to refresh and
        unwind between 10:00 AM and 6:00 PM, surrounded by a modern and relaxing atmosphere. Whether you want to keep up
        with your workout routine or simply relax by the water, we provide the right space for both.
      </p>
    </div>
  </section>

  <!--SECTION 3-->
  <section id="facilities-list" class="bg-white py-12 sm:py-16">
    <div class="max-w-6xl mx-auto px-4 space-y-10 md:space-y-12">
      <div v-if="loading" class="text-center text-slate-500">Loading facilities…</div>
      <div v-else-if="error" class="text-center text-red-600">Failed to load facilities: {{ error }}</div>
      <Card v-else v-for="card in facilityCards" :key="card.key" variant="facility" :title="card.title"
        :subtitle="card.subtitle" :image="card.image" :image-position="card.imagePosition" :hours="card.hours"
        :location="card.location || undefined" :description="card.description" :facilities="card.facilities" />
      <template v-if="!loading && !error && facilityCards.length === 0">
      </template>
    </div>
  </section>


  <!--SECTION 4-->
  <section class="relative py-12 sm:py-16">
    <div class="absolute inset-0 bg-[url('/bg-section.png')] bg-cover bg-center"></div>
    <div class="absolute inset-0 bg-[#0a2f6f]/85"></div>

    <div class="relative max-w-6xl mx-auto px-4">
      <h2 class="text-center text-white text-2xl sm:text-3xl font-extrabold uppercase tracking-wider mb-10">
        HOTEL AMENITIES
      </h2>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-10 place-items-center">
        <div v-for="(amenity, index) in amenities" :key="index" class="text-center">
          <div class="mx-auto w-20 h-20 rounded-full ring-1 ring-white/60 flex items-center justify-center">
            <Icon :icon="amenity.icon" class="w-9 h-9 text-white" />
          </div>
          <p class="mt-3 text-[11px] sm:text-xs tracking-wider uppercase text-white/90">
            {{ amenity.label }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!--Section 5-->
  <section class="bg-white py-12 sm:py-16">
    <div class="max-w-6xl mx-auto px-4">
      <h2 class="text-center text-[#0a2f6f] text-2xl sm:text-3xl font-extrabold uppercase tracking-wide mb-6">
        AT THIS HOTEL
      </h2>

      <div class="rounded-md border border-slate-200 overflow-hidden">
        <div v-for="(row, i) in rows" :key="row.id" class="border-t border-slate-200 first:border-t-0">
          <button type="button"
            class="w-full flex items-center justify-between py-4 px-4 text-left hover:bg-slate-50 focus:outline-none"
            @click="toggle(i)">
            <span class="text-[#0a2f6f] font-semibold uppercase tracking-wide text-sm">
              {{ row.title }}
            </span>
            <span class="ml-4 inline-flex items-center justify-center w-6 h-6 rounded-full ring-1 ring-[#0a2f6f]">
              <svg v-if="row.open" xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24"
                fill="none" stroke="#0a2f6f" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6" />
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none"
                stroke="#0a2f6f" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M18 15l-6-6-6 6" />
              </svg>
            </span>
          </button>

          <div v-show="row.open" class="px-4 pb-6">
            <div v-if="row.id === 'details'" class="grid md:grid-cols-2 gap-8 text-[13px] leading-6 text-slate-700">
              <div>
                <h3 class="text-[#0a2f6f] font-semibold mb-2">Hotel information</h3>
                <ul class="space-y-1">
                  <li v-for="(item, idx) in hotelInfo" :key="idx">{{ item }}</li>
                </ul>
              </div>

              <div class="space-y-6">
                <div>
                  <h3 class="text-[#0a2f6f] font-semibold mb-2">Accessibility</h3>
                  <ul class="space-y-1">
                    <li v-for="(item, idx) in accessibility" :key="idx">{{ item }}</li>
                  </ul>
                </div>

                <div>
                  <h3 class="text-[#0a2f6f] font-semibold mb-2">For your convenience</h3>
                  <ul class="space-y-1">
                    <li v-for="(item, idx) in convenience" :key="idx">{{ item }}</li>
                  </ul>
                </div>
              </div>
            </div>
            <div v-else class="hidden md:block h-0"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>