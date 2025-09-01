<script setup>
import { ref, computed, onMounted } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import Card from '@/components/Card.vue'
import { useLocal } from '@/composable/useLocal'

const slide = [
    '/localArea/LA-1.png',
    '/localArea/LA-2.png',
    '/localArea/LA-3.png',
    '/localArea/LA-4.png',
]

const carousel = ref(null)
const goPrev = () => carousel.value.prev();
const goNext = () => carousel.value.next();

const { locals, loading, error, fetchLocal } = useLocal()
onMounted(fetchLocal)

const localCards = computed(() =>
    locals.value.map((p, i) => ({
        key: p.id ?? p.slug ?? i,
        maintitle: (p.title || '').toUpperCase(),
        image: p.images?.[0] || '/localArea/LA-1.png',
        imagePosition: i % 2 === 0 ? 'left' : 'right',
        title: p.address || '',
        description: p.descriptionText || p.description || '',
    }))
)
</script>

<template>
    <div class="relative">
        <!--Section 1-->
        <section id="hero" class="relative overflow-hidden text-white h-screen">
            <Carousel ref="carousel" :items-to-show="1" :wrap-around="true" :autoplay="5000"
                :pause-autoplay-on-hover="true" :mouse-drag="true" :touch-drag="true" :transition="600">
                <Slide v-for="(img, i) in slide" :key="i">
                    <div class="relative h-screen w-full">
                        <img :src="img" class="absolute inset-0 w-full h-full object-cover" loading="lazy">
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
                <h2 class="text-4xl sm:text-5xl font-bold">LOCAL AREA</h2>
            </div>
        </section>

        <!--Section 2-->
        <section class="relative overflow-hidden text-white h-fit px-5">
            <div class="relative mx-auto text-center py-25">
                <h2 class="text-[#002D72] text-4xl font-bold">THIGS TO DO</h2>
                <p class="text-relaxed text-[#002D72] mt-6 text-sm sm:text-1xl">
                    Discover the best of Bali right at your doorstep. Whether you're seeking cultural experiences,
                    culinary adventures, or simply a relaxing day at the beach, our central location at Sunset Road
                    places you close to the island's most popular attractions and hidden gems.
                </p>

            </div>
        </section>

        <!--Section 3-->
        <section id="local-area-list" class="bg-white py-12 sm:py-16">
            <div class="max-w-6xl mx-auto px-4 space-y-10 md:space-y-12">
                <div v-if="loading" class="text-center text-slate-500">Loading local places…</div>
                <div v-else-if="error" class="text-center text-red-600">Failed to load local area: {{ error }}</div>

                <Card v-else v-for="c in localCards" :key="c.key" variant="local-area" :maintitle="c.maintitle"
                    :image="c.image" :image-position="c.imagePosition" :title="c.title" :description="c.description" />
                <template v-if="!loading && !error && localCards.length === 0">
                </template>
            </div>
        </section>

    </div>
</template>