<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import 'vue3-carousel/dist/carousel.css'
import { useOffers } from '@/composable/useOffers'

defineOptions({ name: 'SpecialOffersDetail' })

const BLUE = '#0a2f6f'

const loading = ref(true)
const error = ref(null)
const offer = ref({
  slug: '',
  image: '',
  gallery: [],
  heading: '',
  desc: '',
  cta: 'Redeem Now',
  href: '#',
  validityStart: null,
  validityEnd: null,
  tags: [],
  perks: [],
  redeemSteps: [],
  terms: [],
})

const fmt = (iso) => {
  if (!iso) return ''
  try { return new Date(iso).toLocaleDateString(undefined, { year:'numeric', month:'long', day:'numeric' }) }
  catch { return iso }
}

const route = useRoute()
const { fetchOfferBySlug } = useOffers()

async function load() {
  loading.value = true
  error.value = null
  try {
    const slug = String(route.params.slug || '')
    const data = await fetchOfferBySlug(slug)
    if (!data) throw new Error('Offer not found')
    offer.value = {
      slug: data.slug || slug,
      image: data.image || '/placeholder-offer.jpg',
      heading: data.title || '',
      desc: data.descriptionText || data.excerptText || '',
      cta: (data.button && (data.button.label || data.button.text)) || 'Redeem Now',
      href: (data.button && data.button.href) || data.ctaUrl || data.url || '#',
      validityStart: data.validFrom || null,
      validityEnd: data.validTo || null,
      tags: [data.type].filter(Boolean),
      perks: data.perks || [],
      redeemSteps: data.redeemSteps || data.redeem_steps || [],
      terms: data.terms || [],
    }

    if (offer.value.heading) {
      document.title = `${offer.value.heading} · Special Offers`
    }
  } catch (e) {
    error.value = e?.message || 'Failed to load offer'
  } finally {
    loading.value = false
  }
}

onMounted(load)
watch(() => route.params.slug, load)
</script>

<template>
  <div class="relative">
    <!-- Loading / Error -->
    <div v-if="loading" class="text-center py-12">Loading…</div>
    <div v-else-if="error" class="text-center py-12 text-red-600">{{ error }}</div>

    <template v-else>
      <!-- CTA sticky (mobile) -->
      <div class="md:hidden fixed bottom-4 inset-x-4 z-40">
        <a :href="offer.href || '#'"
           class="block w-full text-center rounded-full px-5 py-3 font-semibold text-white shadow-lg"
           :style="{ backgroundColor: BLUE }">
          {{ offer.cta  }}
        </a>
      </div>

      <nav class="max-w-6xl mx-auto px-4 py-4 text-sm text-slate-500">
        <RouterLink to="/" class="hover:text-slate-700">Home</RouterLink>
        <span class="mx-2">/</span>
        <RouterLink to="/special-offers" class="hover:text-slate-700">Special Offers</RouterLink>
        <span class="mx-2">/</span>
        <span class="text-slate-700 font-semibold">{{ offer.heading }}</span>
      </nav>

<section class="relative">
  <div class="max-w-6xl mx-auto px-4 mt-8">
    <div class="rounded-2xl overflow-hidden ring-1 ring-black/5 bg-slate-100">
      <div class="flex items-center justify-center" style="min-height: clamp(320px, 70vh, 900px);">
        <img
          :src="offer.image"
          :alt="offer.heading"
          :class="isPortrait
            ? 'w-auto max-w-full h-auto max-h-[80vh] mx-auto'
            : 'w-full h-auto mx-auto'"
        />
      </div>
    </div>
  </div>
</section>

      <section class="bg-white">
        <div class="max-w-6xl mx-auto px-4 py-8 sm:py-10">
          <h1 class="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-blue-900">
            {{ offer.heading }}
          </h1>

          <div class="mt-4 flex flex-wrap items-center gap-2">
            <span v-if="offer.validityStart || offer.validityEnd"
                  class="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-slate-200 text-slate-700 bg-white">
              Valid: {{ fmt(offer.validityStart) }} – {{ fmt(offer.validityEnd) }}
            </span>
            <span v-for="(t, i) in offer.tags" :key="i"
                  class="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-blue-200 text-blue-900 bg-blue-50">
              {{ t }}
            </span>
          </div>

          <p class="mt-4 text-slate-700 max-w-3xl">
            {{ offer.desc }}
          </p>

          <div class="hidden md:flex mt-6">
            <a :href="offer.href || '#'"
               class="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white shadow-sm"
               :style="{ backgroundColor: BLUE }">
              {{ offer.cta }}
              <svg viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                <path d="M7 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section class="bg-white pb-12 sm:pb-16">
        <div class="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div class="lg:col-span-2 space-y-8">
            <div v-if="offer.perks && offer.perks.length">
              <h2 class="text-lg font-bold tracking-wide text-blue-900 uppercase">Highlights</h2>
              <ul class="mt-3 space-y-2 text-slate-700">
                <li v-for="(p, i) in offer.perks" :key="i" class="flex gap-3">
                  <span class="mt-1 inline-block h-2 w-2 rounded-full" :style="{ backgroundColor: BLUE }"></span>
                  <span>{{ p }}</span>
                </li>
              </ul>
            </div>

            <div v-if="offer.redeemSteps && offer.redeemSteps.length">
              <h2 class="text-lg font-bold tracking-wide text-blue-900 uppercase">How to Redeem</h2>
              <ol class="mt-3 space-y-2 text-slate-700 list-decimal list-inside">
                <li v-for="(step, i) in offer.redeemSteps" :key="i">{{ step }}</li>
              </ol>
            </div>

            <div v-if="offer.terms && offer.terms.length">
              <details class="group rounded-xl ring-1 ring-slate-200 p-4 open:ring-blue-200 open:bg-blue-50/40">
                <summary class="flex items-center justify-between cursor-pointer select-none">
                  <span class="text-lg font-bold tracking-wide text-blue-900 uppercase">Terms & Conditions</span>
                  <svg class="h-5 w-5 transition group-open:rotate-180" viewBox="0 0 20 20" fill="none">
                    <path d="M6 8l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </summary>
                <ul class="mt-3 space-y-2 text-slate-700 list-disc pl-5">
                  <li v-for="(t, i) in offer.terms" :key="i">{{ t }}</li>
                </ul>
              </details>
            </div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>
