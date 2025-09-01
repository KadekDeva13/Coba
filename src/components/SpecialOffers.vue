<script setup>
import { ref, computed } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'

defineOptions({ name: 'SpecialOffersSection' })

const props = defineProps({
  title: { type: String, default: 'SPECIAL OFFERS' },
  intro: {
    type: String,
    default:
      'Whether you’re here for work or a quick escape, our special offers keep it easy: smart rates, bonus points, and essentials covered—Wi-Fi, breakfast, and a comfy night’s sleep—all in one simple package.'
  },
  offers: { type: Array, default: () => [] }
})

const ASSET_ORIGIN = 'https://hie-sunset.mindimedia.net/api/v1'
const toAbs = (url) => {
  if (!url) return ''
  return /^https?:\/\//i.test(url)
    ? url
    : `${ASSET_ORIGIN.replace(/\/$/, '')}/${String(url).replace(/^\//, '')}`
}

const firstImageSrc = (img) => {
  if (!img) return ''
  if (Array.isArray(img)) {
    const v = img[0]
    return typeof v === 'string' ? v : (v?.path || v?.url || v?.src || '')
  }
  return typeof img === 'string' ? img : (img?.path || img?.url || img?.src || '')
}

const stripHtml = (html = '') => String(html)
  .replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|li|h\d|div)>/gi, '\n')
  .replace(/<[^>]+>/g, '').trim()

const cards = computed(() =>
  (props.offers || []).map((o, i) => {
    const imgSrc = firstImageSrc(o.images ?? o.image)
    return {
      key: o.id ?? o.slug ?? i,
      imageSrc: toAbs(imgSrc),
      heading: (o.heading || o.title || `Offer ${i + 1}`).toUpperCase(),
      desc: o.desc || o.excerptText || (o.excerptHtml ? stripHtml(o.excerptHtml) : '')
        || o.descriptionText || (o.descriptionHtml ? stripHtml(o.descriptionHtml) : ''),
      to: o.slug ? { name: 'offers-detail', params: { slug: o.slug } } : null,
      hrefExt: o.url || null,
      cta: o.cta || 'View Details'
    }
  })
)

const car = ref(null)
const itemsToShow = computed(() => Math.min(3, Math.max(1, cards.value.length || 3)))
const goPrev = () => car.value?.prev()
const goNext = () => car.value?.next()

const linkProps = (c) => {
  if (c.to) return { isRouter: true, to: c.to }
  if (c.hrefExt) return { isExt: true, href: c.hrefExt }
  return {}
}
</script>

<template>
  <section class="relative py-12 sm:py-16">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex items-start justify-between gap-6 mb-6 sm:mb-8">
        <div class="max-w-3xl">
          <h2 class="text-[#042f6f] text-2xl sm:text-3xl font-extrabold tracking-wide">
            {{ title }}
          </h2>
          <p class="mt-3 text-[15px] leading-7 text-[#0b2d5a]/80">
            {{ intro }}
          </p>
        </div>
        <div class="flex shrink-0 gap-3 pt-1">
          <button @click="goPrev"
            class="w-12 h-12 rounded-full border border-[#042f6f] text-[#042f6f] grid place-items-center hover:bg-[#042f6f] hover:text-white transition"
            aria-label="Previous">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button @click="goNext"
            class="w-12 h-12 rounded-full border border-[#042f6f] text-[#042f6f] grid place-items-center hover:bg-[#042f6f] hover:text-white transition"
            aria-label="Next">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <Carousel ref="car" :items-to-show="itemsToShow" :wrap-around="true" :snap-align="'start'" :mouse-drag="true"
        :touch-drag="true" :transition="600" class="offers-carousel" :breakpoints="{
          0: { itemsToShow: 1.05, snapAlign: 'start' },
          640: { itemsToShow: 1.5, snapAlign: 'start' },
          768: { itemsToShow: 2.2, snapAlign: 'start' },
          1024: { itemsToShow: 3, snapAlign: 'start' }
        }">
        <Slide v-for="c in cards" :key="c.key">
          <article class="px-2 sm:px-3">
            <component :is="linkProps(c).isRouter ? 'RouterLink' : (linkProps(c).isExt ? 'a' : 'div')"
              v-bind="linkProps(c).isRouter ? { to: linkProps(c).to } : (linkProps(c).isExt ? { href: linkProps(c).href, target: '_blank', rel: 'noopener' } : {})"
              class="block rounded-[22px] overflow-hidden shadow-md ring-1 ring-black/5">
              <div class="relative w-[300px] h-[300px] mx-auto overflow-hidden rounded-[22px]">
                <img v-if="c.imageSrc" :src="c.imageSrc" :alt="c.heading"
                  class="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy" />
              </div>
            </component>

            <component :is="linkProps(c).isRouter ? 'RouterLink' : (linkProps(c).isExt ? 'a' : 'div')"
              v-bind="linkProps(c).isRouter ? { to: linkProps(c).to } : (linkProps(c).isExt ? { href: linkProps(c).href, target: '_blank', rel: 'noopener' } : {})"
              class="mt-4 block text-lg sm:text-xl font-extrabold tracking-wide uppercase text-[#042f6f]">
              {{ c.heading }}
            </component>

            <div class="mt-3">
              <RouterLink v-if="c.to" :to="c.to"
                class="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-[#042f6f] border border-[#042f6f] hover:bg-[#042f6f] hover:text-white transition">
                {{ c.cta }}
                <span class="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current">
                  <svg viewBox="0 0 20 20" fill="none" class="h-3.5 w-3.5">
                    <path d="M7 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                      stroke-linejoin="round" />
                  </svg>
                </span>
              </RouterLink>

              <a v-else-if="c.hrefExt" :href="c.hrefExt" target="_blank" rel="noopener"
                class="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-[#042f6f] border border-[#042f6f] hover:bg-[#042f6f] hover:text-white transition">
                {{ c.cta }}
                <span class="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current">
                  <svg viewBox="0 0 20 20" fill="none" class="h-3.5 w-3.5">
                    <path d="M7 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                      stroke-linejoin="round" />
                  </svg>
                </span>
              </a>

              <button v-else disabled
                class="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-[#042f6f]/60 border border-[#042f6f]/40 cursor-not-allowed"
                title="Offer detail belum tersedia">
                {{ c.cta }}
                <span class="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current/60">
                  <svg viewBox="0 0 20 20" fill="none" class="h-3.5 w-3.5">
                    <path d="M7 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                      stroke-linejoin="round" />
                  </svg>
                </span>
              </button>
            </div>
          </article>
        </Slide>
      </Carousel>

      <p v-if="!cards.length" class="text-center text-slate-500 mt-8">No offers available.</p>
    </div>
  </section>
</template>

<style scoped>
.offers-carousel :deep(.carousel__slide) {
  padding-bottom: 0.25rem;
}
</style>
