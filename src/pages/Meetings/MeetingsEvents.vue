<script setup>
import { ref, computed, onMounted } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import Card from '@/components/Card.vue'
import { Icon } from '@iconify/vue'
import { useMeetings } from '@/composable/useMeetings'

const slides = [
    '/meeting/ME-1.png',
    '/meeting/ME-2.png',
    '/meeting/ME-3.png',
    '/meeting/ME-4.png',
    '/meeting/ME-5.png',
]

const amenities = [
    { icon: 'mdi:volume-high', title: 'Comprehensive Multimedia + Audio Visual Support' },
    { icon: 'mdi:printer-outline', title: 'Printing Services' },
    { icon: 'mdi:scan-helper', title: 'Scanner' },
    { icon: 'mdi:calendar-check-outline', title: 'Event Planning Available' },
    { icon: 'mdi:briefcase-outline', title: 'Office Supplies' },
    { icon: 'mdi:clipboard-text-outline', title: 'Meeting Registration Services' },
    { icon: 'mdi:lightbulb-on-outline', title: 'Creative Meeting and Event Concept Consultation' },
    { icon: 'mdi:content-copy', title: 'Copying Services' },
    { icon: 'mdi:wifi', title: 'Wi-Fi Throughout Hotel' },
    { icon: 'mdi:silverware-fork-knife', title: 'Catering Available' },
]

const carousel = ref(null);
const goPrev = () => carousel.value.prev();
const goNext = () => carousel.value.next();

const { meetings, loading, error, fetchMeetings } = useMeetings()
onMounted(fetchMeetings)

const findItem = (items = [], name = '') =>
    items.find(it => (it.text || '').toLowerCase().includes(name.toLowerCase()))

const meetingCards = computed(() =>
    (meetings.value || []).map((m, i) => {
        const guests = findItem(m.items, 'guest') || findItem(m.items, 'pax') || findItem(m.items, 'capacity')
        const located = findItem(m.items, 'locat') || findItem(m.items, 'floor')

        return {
            key: m.id ?? m.slug ?? i,
            images: Array.isArray(m.images) ? m.images : [],
            imagePosition: i % 2 === 0 ? 'left' : 'right',
            maintitle: (m.title || '').toUpperCase(),
            description: m.description || m.descriptionHtml || '',
            guests: guests?.text,
            located: located?.text,
            addOns: m.items || [],        
        }
    })
)
</script>

<template>
    <div class="relative">
        <!--Section 1-->
        <section id="hero" class="relative overflow-hidden text-white h-screen">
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
                <h2 class="text-4xl sm:text-5xl font-bold">MEETINGS & EVENTS</h2>
            </div>
        </section>

        <!--Section 2-->
        <section
            class="relative overflow-hidden min-h-[420px] bg-[url('/bg-section')] bg-cover bg-center bg-no-repeat px-5">
            <div class="relative mx-auto text-center py-24">
                <h2 class="text-[#002D72] text-4xl font-bold">MEETINGS ROOMS</h2>
                <p class="text-[#002D72] mt-6 text-sm sm:text-xl">
                    Our hotel offers five versatile meeting rooms. Rooms 1-3 combine to host 200 seats in 260 sqm.
                    Room 4 has 45 seats in 60 sqm. Room 5, our boardroom, seats 30 in 54 sqm.
                </p>
            </div>
        </section>

        <!--Section 3-->
        <section id="meetings-room-list" class="bg-white py-12 sm:py-6">
            <div class="max-w-6xl mx-auto px-4 space-y-10 md:space-y-12">
                <template v-if="loading">
                    <div class="text-center text-slate-500">Loading meeting rooms…</div>
                </template>
                <template v-else-if="error">
                    <div class="text-center text-red-600">Failed to load meetings: {{ error }}</div>
                </template>
                <template v-else>
                    <Card v-for="c in meetingCards" :key="c.key" variant="meeting" :image="c.images"
                        :image-position="c.imagePosition" :maintitle="c.maintitle" :guests="c.guests"
                        :located="c.located" :description="c.description" :add-ons="c.addOns" />

                    <template v-if="meetingCards.length === 0">
                    </template>
                </template>
            </div>
        </section>

        <!-- Section 4 -->
        <section
            class="relative overflow-hidden bg-[url('/bg-section.png')] bg-cover bg-center bg-no-repeat text-white">
            <div class="absolute inset-0 bg-[#003b8e]/60"></div>

            <div class="relative max-w-6xl mx-auto px-4 py-16 sm:py-20">
                <h2 class="text-center text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide uppercase">
                    WE'VE GOT YOU COVERED
                </h2>

                <div
                    class="mt-10 grid gap-y-10 gap-x-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center">
                    <div v-for="a in amenities" :key="a.title" class="text-center">
                        <div
                            class="mx-auto mb-4 h-20 w-20 rounded-full border border-white/40 flex items-center justify-center">
                            <Icon :icon="a.icon" class="h-9 w-9 text-white" />
                        </div>
                        <p class="mx-auto max-w-[170px] text-[11px] leading-tight tracking-wide uppercase">{{ a.title }}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>