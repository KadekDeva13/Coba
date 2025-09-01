<script setup>
import Card from '@/components/Card.vue'
import { ref, onMounted, computed } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import { useDining } from '@/composable/useDining'

const slides = [
    '/dining/dinning-1.png',
    '/dining/dinning-2.png',
    '/dining/dinning-3.png',
    '/dining/dinning-4.png',
    '/dining/dinning-5.png'
]
const carousel = ref(null)
const goPrev = () => carousel.value?.prev()
const goNext = () => carousel.value?.next()

const { dining, loading, error, fetchDining } = useDining()
onMounted(fetchDining)

const findItem = (items = [], name = '') =>
    items.find(it => (it.text || '').toLowerCase().includes(name.toLowerCase()))

const findSchedule = (schedules = [], title = '') =>
    schedules.find(s => (s.title || '').toLowerCase().includes(title.toLowerCase()))

const diningCards = computed(() =>
    dining.value.map((d, i) => {
        const cuisineItem = findItem(d.items, 'cuisine')
        const locatedItem = findItem(d.items, 'located')
        const buffetItem = findItem(d.items, 'buffet')
        const alaCarte = findItem(d.items, 'ala')

        const scBreakfast = findSchedule(d.schedules, 'breakfast')
        const scLunch = findSchedule(d.schedules, 'lunch')
        const scDinner = findSchedule(d.schedules, 'dinner')

        const breakfastNote = scBreakfast
            ? `${(scBreakfast.time || '').replace(/[()]/g, '')}${buffetItem ? ' : breakfast buffet' : ''}`.trim()
            : undefined

        const alldayNote = alaCarte
            ? 'Serves Ala Carte option'
            : undefined

        return {
            key: d.id ?? d.slug ?? i,
            images: Array.isArray(d.images) ? d.images : [],
            imagePosition: i % 2 === 0 ? 'left' : 'right',
            maintitle: (d.title || '').toUpperCase(),
            cuisine: cuisineItem?.text || undefined,
            located: locatedItem?.text || undefined,
            breakfastNote,
            alldayNote,
            schedule: {
                breakfast: scBreakfast
                    ? { title: scBreakfast.title, days: scBreakfast.description, times: scBreakfast.time }
                    : undefined,
                lunch: scLunch
                    ? { title: scLunch.title, days: scLunch.description, times: scLunch.time }
                    : undefined,
                dinner: scDinner
                    ? { title: scDinner.title, days: scDinner.description, times: scDinner.time }
                    : undefined,
            },
            addOns: d.items
        }
    })
)

</script>


<template>
    <!--Section 1-->
    <div class="relative">
        <section id="hero" class="relative overflow-hidden text-white h-screen">
            <Carousel ref="carousel" :items-to-show="1" :wrap-around="true" :autoplay="5000"
                :pause-autoplay-on-hover="true" :mouse-drag="true" :touch-drag="true" :transition="600" class="h-full">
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
                <h2 class="text-4xl sm:text-5xl font-bold">DINING</h2>
            </div>
        </section>
    </div>

    <!--SECTION 2-->
    <section class="bg-white py-12 sm:py-16">
        <div class="max-w-5xl mx-auto px-4 text-center">
            <h2 class="mt-4 text-[#0a2f6f] text-2xl sm:text-3xl font-extrabold uppercase tracking-wider">
                DINING
            </h2>
            <p class="mt-4 text-gray-600 max-w-3xl mx-auto leading-relaxed">
                A breezy, modern setting with warm wood and woven lights, serving global comfort dishes to fuel your
                holiday.
            </p>
        </div>
    </section>

    <!-- SECTION 3 -->
    <section id="dining" class="bg-white py-12 sm:py-16">
        <div class="max-w-6xl mx-auto px-4 space-y-10 md:space-y-12">
            <div v-if="loading" class="text-center text-slate-500">Loading dining…</div>
            <div v-else-if="error" class="text-center text-red-600">Failed to load dining: {{ error }}</div>

            <Card v-else v-for="card in diningCards" :key="card.key" variant="dining" :image="card.images"
                :image-position="card.imagePosition" :maintitle="card.maintitle" :cuisine="card.cuisine"
                :located="card.located" :breakfastNote="card.breakfastNote" :alldayNote="card.alldayNote"
                :schedule="card.schedule" :addOns="card.addOns" />
        </div>
    </section>

</template>