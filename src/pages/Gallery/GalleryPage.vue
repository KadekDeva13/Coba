<script setup>
import { ref, computed, onMounted } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import { useGallery } from '@/composable/useGallery'

const slides = [
    '/meeting/ME-1.png',
    '/meeting/ME-2.png',
    '/meeting/ME-3.png',
    '/meeting/ME-4.png',
    '/meeting/ME-5.png',
]

const photos = computed(() => {
    const out = []
    for (const c of categories.value) {
        for (const img of (c.images || [])) out.push({ src: img, cat: c.slug })
    }
    return out
})

const activeTab = ref('all')
const tabs = computed(() => [
    { key: 'all', label: 'All' },
    ...categories.value.map(c => ({ key: c.slug, label: c.title || c.slug }))
])

const filtered = computed(() =>
    activeTab.value === 'all' ? photos.value : photos.value.filter(p => p.cat === activeTab.value)
)

const carousel = ref(null)
const goPrev = () => carousel.value && typeof carousel.value.prev === 'function' && carousel.value.prev()
const goNext = () => carousel.value && typeof carousel.value.next === 'function' && carousel.value.next()

const { categories, loading, error, fetchGallery } = useGallery()
onMounted(fetchGallery)


</script>

<template>
    <div id="hero" class="relative">
        <!--Section 1-->
        <section class="relative overflow-hidden text-white h-screen">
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
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            <button @click="goNext"
                class="absolute right-4 bottom-24 sm:bottom-20 z-20 bg-white/30 hover:bg-white/50 text-white rounded-full p-3 transition"
                aria-label="Next slide">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
            </button>

            <div
                class="pointer-events-none absolute inset-x-0 bottom-[18%] sm:bottom-[16%] grid justify-center text-center z-10 px-4">
                <h2 class="text-2xl sm:text-3xl mb-3 sm:mb-4">HOLIDAY INN EXPRESS BALI SUNSET ROAD</h2>
                <h2 class="text-4xl sm:text-5xl font-bold">GALLERY</h2>
            </div>
        </section>

        <!--Section 2-->
        <section
            class="relative overflow-hidden text-white h-fit bg-[url('/bg-section-2.png')] px-5 bg-cover bg-center">
            <div class="relative mx-auto text-center py-25">
                <h2 class="text-[#002D72] text-4xl font-bold">GALLERY</h2>
            </div>
        </section>

        <!--Section 3-->
        <section id="gallery" class="bg-white py-10 sm:py-14">
            <div class="max-w-6xl mx-auto px-4">

                <div class="flex flex-wrap gap-3 justify-center mb-6 sm:mb-8">
                    <button v-for="t in tabs" :key="t.key" @click="activeTab = t.key"
                        class="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide ring-1 transition"
                        :class="activeTab === t.key
                            ? 'bg-[#0b3a78] text-white ring-[#0b3a78]'
                            : 'bg-white text-[#0b3a78] ring-blue-200 hover:bg-blue-50'" type="button">
                        {{ t.label }}
                    </button>
                </div>
                <div v-if="loading" class="text-center text-slate-500 py-8">Loading gallery…</div>
                <div v-else-if="error" class="text-center text-red-600 py-8">Failed to load: {{ error }}</div>
                <div v-else class="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    <figure v-for="(p, i) in filtered" :key="i"
                        class="overflow-hidden rounded-xl ring-1 ring-black/5 bg-white">
                        <div class="relative w-full aspect-[4/3]">
                            <img :src="p.src" alt=""
                                class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                                loading="lazy" />
                        </div>
                    </figure>
                    <div v-if="filtered.length === 0" class="col-span-full text-center text-slate-500 py-8">
                        No photos in this category.
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>