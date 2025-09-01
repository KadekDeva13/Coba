<script setup>
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import { ref, computed } from 'vue'
import { Icon } from '@iconify/vue'
import { useRouter } from 'vue-router'

defineOptions({ name: 'AppCard' })

const props = defineProps({
  title: { type: String, default: '' },
  images: { type: Array, default: () => [] },
  image: { type: String, default: '' },
  facilities: { type: Array, default: () => [] },
  variant: { type: String, default: 'default' },
  maintitle: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  imagePosition: { type: String, default: 'right' },
  hours: { type: String, default: '' },
  description: { type: String, default: '' },
  cuisine: String,
  located: String,
  breakfastNote: String,
  alldayNote: String,
  schedule: Object,
  addOns: Array
})

const firstImageSrc = computed(() => {
  if (props.image) return props.image
  const v = props.images?.[0]
  if (!v) return ''
  return typeof v === 'string' ? v : (v.path || v.url || v.src || '')
})

const carousel = ref(null)
const prev = (e) => { e?.preventDefault?.(); e?.stopPropagation?.(); carousel.value?.prev() }
const next = (e) => { e?.preventDefault?.(); e?.stopPropagation?.(); carousel.value?.next() }

const onBlockClick = (e) => { e?.preventDefault?.(); e?.stopPropagation?.() }
const onBlockDown = (e) => { e?.stopPropagation?.() }
const onBlockUp = (e) => { e?.stopPropagation?.() }

const iconFor = (label = '') => {
  const l = label.toLowerCase()
  if (l.includes('twin') || l.includes('king') || l.includes('queen') || l.includes('bed')) return 'bed'
  if (l.includes('sqm') || l.includes('m²') || l.includes('meter')) return 'ruler'
  if (l.includes('pool')) return 'pool'
  if (l.includes('view')) return 'view'
  return 'dot'
}

const routeMap = {
  'STANDARD ROOM': '/standard-rooms',
  'ONE BEDROOM SUITE': '/one-bedroom-suite',
}

const detailHref = computed(() => {
  const key = (props.title || '').trim().toUpperCase()
  return routeMap[key] || '/rooms-and-suites'
})

const router = useRouter()
const goToDetail = (e) => { e?.stopPropagation?.(); e?.preventDefault?.(); router.push(detailHref.value) }
</script>

<template>
  <div>
    <!-- Card Meeting -->
    <article v-if="variant === 'meeting'" class="relative w-full max-w-[1100px] mx-auto rounded-3xl overflow-hidden shadow-lg bg-white">
      <div class="grid md:grid-cols-2">
        <div :class="['relative min-h-[240px] md:min-h-[360px]', imagePosition === 'left' ? 'order-1 md:order-1' : 'order-1 md:order-2']">
          <img v-if="firstImageSrc" :src="firstImageSrc" :alt="maintitle || title" class="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div :class="['flex items-center', imagePosition === 'left' ? 'md:order-2' : 'md:order-1']"
             :style="{ backgroundImage: `url('/bg-section3-facilities.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }">
          <div class="w-full p-6 md:p-8 lg:p-10">
            <h3 class="text-[#0a2f6f] text-2xl sm:text-3xl font-extrabold tracking-wide uppercase">
              {{ maintitle }}
            </h3>
            <div class="h-0.5 w-12 bg-[#0a2f6f] my-3"></div>
            <div v-for="(add, index) in addOns" :key="index" class="flex items-center gap-2 my-3 text-[#0a2f6f]">
              <span class="inline-block w-5 h-5 shrink-0 [&>svg]:w-full [&>svg]:h-full [&>svg]:block" v-html="add.icon" aria-hidden="true" />
              <span>{{ add.text }}</span>
            </div>

            <div v-if="description" class="text-sm text-slate-700 leading-relaxed mb-4" v-html="description"></div>
          </div>
        </div>
      </div>
    </article>

    <!-- Card Dining -->
    <article v-if="variant === 'dining'"
             class="relative w-full max-w-[1100px] mx-auto rounded-3xl overflow-hidden shadow-lg bg-white">
      <div class="grid md:grid-cols-2">
        <div :class="[
          'relative min-h-[240px] md:min-h-[360px]',
          imagePosition === 'left' ? 'order-1 md:order-1' : 'order-1 md:order-2'
        ]">
          <img v-if="firstImageSrc" :src="firstImageSrc" :alt="maintitle || title"
               class="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div :class="['flex items-center', imagePosition === 'left' ? 'md:order-2' : 'md:order-1']" :style="{
          backgroundImage: `url('/bg-section3-facilities.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }">
          <div class="w-full p-6 md:p-8 lg:p-10">
            <p class="text-xs tracking-widest text-[#2860b7] font-semibold">RESTAURANT</p>
            <h3 class="mt-1 text-[#0a2f6f] text-2xl sm:text-3xl font-extrabold tracking-wide uppercase">
              {{ maintitle || title }}
            </h3>

            <div v-for="(add, index) in addOns" :key="index" class="flex items-center gap-2 my-3 text-[#0a2f6f]">
              <span class="inline-block w-5 h-5 shrink-0 [&>svg]:w-full [&>svg]:h-full [&>svg]:block" v-html="add.icon" aria-hidden="true" />
              <span>{{ add.text }}</span>
            </div>
            <div class="mt-4 grid gap-3 text-[13px] sm:text-sm text-[#0a2f6f]">
              <div class="grid grid-cols-3 sm:grid-cols-4 gap-2 items-start">
                <div class="col-span-1 font-semibold uppercase">{{ schedule.breakfast.title }}</div>
                <div class="col-span-2 sm:col-span-3">
                  <div>{{ schedule.breakfast.days }}</div>
                  <div class="opacity-80">{{ schedule.breakfast.times }}</div>
                </div>
              </div>
              <div class="grid grid-cols-3 sm:grid-cols-4 gap-2 items-start">
                <div class="col-span-1 font-semibold uppercase">{{ schedule.lunch.title }}</div>
                <div class="col-span-2 sm:col-span-3">
                  <div>{{ schedule.lunch.days }}</div>
                  <div class="opacity-80">{{ schedule.lunch.times }}</div>
                </div>
              </div>
              <div class="grid grid-cols-3 sm:grid-cols-4 gap-2 items-start">
                <div class="col-span-1 font-semibold uppercase">{{ schedule.dinner.title }}</div>
                <div class="col-span-2 sm:col-span-3">
                  <div>{{ schedule.dinner.days }}</div>
                  <div class="opacity-80">{{ schedule.dinner.times }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>

    <!-- Card Local Area -->
    <article v-if="variant === 'local-area'"
             class="relative w-full max-w-[1100px] mx-auto rounded-3xl overflow-hidden shadow-lg bg-white">
      <div class="grid md:grid-cols-2">
        <div :class="[
          'relative min-h-[240px] md:min-h-[360px]',
          imagePosition === 'left' ? 'order-1 md:order-1' : 'order-1 md:order-2'
        ]">
          <img v-if="firstImageSrc" :src="firstImageSrc" :alt="maintitle || title"
               class="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div :class="[
          'flex items-center',
          imagePosition === 'left' ? 'md:order-2' : 'md:order-1'
        ]" :style="{
          backgroundImage: `url('/bg-section3-facilities.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }">
          <div class="w-full p-6 md:p-10">
            <p class="text-xs tracking-widest text-[#2860b7] font-semibold mb-2">
              {{ subtitle || '' }}
            </p>

            <h3 class="text-3xl md:text-4xl font-extrabold text-[#0a2f6f] tracking-wide mb-4">
              {{ maintitle }}
            </h3>

            <h2 class="text-lg md:text-xl font-semibold text-[#0a2f6f]">
              {{ title }}
            </h2>

            <div class="h-0.5 w-12 bg-[#0a2f6f]/70 my-3"></div>

            <div v-if="location" class="text-[13px] text-slate-700 mb-1">
              <span class="font-semibold">Location:</span> {{ location }}
            </div>
            <p v-if="description" class="text-sm text-slate-700 leading-relaxed mb-4">
              {{ description }}
            </p>
            <a href="#"
               class="inline-flex items-center justify-center px-5 py-2 border border-[#0a2f6f] text-[#0a2f6f] rounded-md font-medium hover:bg-[#0a2f6f] hover:text-white transition">
              Learn More
              <svg xmlns="http://www.w3.org/2000/svg" class="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </article>

    <!-- Card Facilities -->
    <article v-if="variant === 'facility'"
             class="relative w-full max-w-[1100px] mx-auto rounded-3xl overflow-hidden shadow-lg bg-white">
      <div class="grid md:grid-cols-2">
        <div :class="[
          'relative min-h-[240px] md:min-h-[360px]',
          imagePosition === 'left' ? 'order-1 md:order-1' : 'order-1 md:order-2'
        ]">
          <img v-if="firstImageSrc" :src="firstImageSrc" :alt="maintitle || title"
               class="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div :class="[
          'flex items-center',
          imagePosition === 'left' ? 'md:order-2' : 'md:order-1'
        ]" :style="{
          backgroundImage: `url('/bg-section3-facilities.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }">
          <div class="w-full p-6 md:p-10">
            <p class="text-xs tracking-widest text-[#2860b7] font-semibold mb-2">
              {{ subtitle || 'HOTEL FACILITIES' }}
            </p>
            <h3 class="text-2xl md:text-3xl font-extrabold text-[#0a2f6f]">
              {{ title }}
            </h3>

            <div class="h-0.5 w-12 bg-[#0a2f6f]/70 my-3"></div>

            <div v-if="location" class="text-[13px] text-slate-700 mb-1">
              <span class="font-semibold">Location:</span> {{ location }}
            </div>
            <div v-if="hours" class="text-[13px] text-slate-700 mb-4">
              <span class="font-semibold">Hours of operation:</span> {{ hours }}
            </div>

            <p v-if="description" class="text-sm text-slate-700 leading-relaxed mb-4">
              {{ description }}
            </p>

            <ul v-if="facilities?.length" class="list-disc pl-5 space-y-1 text-sm text-slate-800">
              <li v-for="(f, i) in facilities" :key="i">{{ f }}</li>
            </ul>
          </div>
        </div>
      </div>
    </article>

    <!-- Card Home -->
    <article v-else class="relative w-full max-w-[720px] mx-auto rounded-2xl overflow-hidden shadow-xl">
      <div class="relative z-0">
        <div
          class="relative"
          @click.stop="onBlockClick"
          @mousedown.stop="onBlockDown"
          @mouseup.stop="onBlockUp"
          @pointerdown.stop="onBlockDown"
          @pointerup.stop="onBlockUp"
          @touchstart.stop="onBlockDown"
          @touchend.stop="onBlockUp"
        >
          <Carousel
            ref="carousel"
            :items-to-show="1"
            :wrap-around="true"
            :autoplay="0"
            :mouse-drag="true"
            :touch-drag="true"
            :transition="500"
            class="w-full"
          >
            <Slide v-for="(img, i) in images" :key="i">
              <img
                class="w-full h-[420px] object-cover select-none transition-transform duration-300 hover:scale-[1.02]
                       [animation:kenburns-soft_6s_ease-out_both]"
                :src="img"
                :alt="`${title} - ${i + 1}`"
                loading="lazy"
                draggable="false"
              />
            </Slide>
          </Carousel>

          <div class="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
          <button
            type="button"
            @click.capture.stop.prevent="prev"
            @mousedown.capture.stop
            @mouseup.capture.stop
            @pointerdown.capture.stop
            @pointerup.capture.stop
            @touchstart.capture.stop
            @touchend.capture.stop
            class="absolute bottom-4 right-20 z-[999] rounded-full w-11 h-11 grid place-items-center
                   bg-white/70 hover:bg-white/90 text-[#0f2a50] shadow"
            aria-label="Previous image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            @click.capture.stop.prevent="next"
            @mousedown.capture.stop
            @mouseup.capture.stop
            @pointerdown.capture.stop
            @pointerup.capture.stop
            @touchstart.capture.stop
            @touchend.capture.stop
            class="absolute bottom-4 right-6 z-[999] rounded-full w-11 h-11 grid place-items-center
                   bg-white/70 hover:bg-white/90 text-[#0f2a50] shadow"
            aria-label="Next image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <!-- Teks & CTA -->
        <div class="absolute left-0 right-0 bottom-0 z-20 p-5 sm:p-6">
          <h3 class="text-white text-2xl font-extrabold tracking-wide mb-2">
            {{ title }}
          </h3>

          <ul class="space-y-1">
            <li v-for="(f, i) in facilities" :key="i" class="flex items-center gap-2 text-white/90 text-[15px] leading-tight">
              <svg v-if="iconFor(f) === 'bed'" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="white">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 7h18M4 7v10m16-10v10M4 14h16M7 14V9m10 5V9" />
              </svg>
              <Icon v-else-if="iconFor(f) === 'ruler'" icon="mdi:arrow-expand-horizontal" class="w-6 h-6 sm:w-4 sm:h-4 text-white" />
              <svg v-else-if="iconFor(f) === 'pool'" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="white">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 18c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M9 11V7a2 2 0 114 0v4" />
              </svg>
              <svg v-else-if="iconFor(f) === 'view'" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="white">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zm10-3a3 3 0 100 6 3 3 0 000-6z" />
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-2.5 h-2.5" viewBox="0 0 8 8" fill="white">
                <circle cx="4" cy="4" r="4" />
              </svg>
              <span>{{ f }}</span>
            </li>
          </ul>

          <div class="mt-8 md:pb-2">
            <button
              @click="goToDetail"
              class="inline-flex items-center gap-2 bg-white text-[#042f6f] font-semibold rounded-full px-4 py-2 shadow hover:bg-white/90"
            >
              View Details
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>
