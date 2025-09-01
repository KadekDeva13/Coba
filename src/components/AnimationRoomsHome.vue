<script setup>
import { ref, computed, watch } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import Card from '@/components/Card.vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
    rooms: { type: Array, default: () => [] },
})

const roomsCarousel = ref(null)
const roomIndex = ref(0)
const slideDir = ref('next')

const safeRooms = computed(() =>
    Array.isArray(props.rooms) ? props.rooms.filter(Boolean) : []
)

const mod = (n, m) => (m > 0 ? ((n % m) + m) % m : 0)
const total = computed(() => safeRooms.value.length)

const setDirByDiff = (from, to, m) => {
    if (m <= 0) return 'next'
    const f = mod(to - from, m)
    const b = mod(from - to, m)
    return f <= b ? 'next' : 'prev'
}

watch(total, (t) => {
    if (t === 0) roomIndex.value = 0
    else if (roomIndex.value >= t) roomIndex.value = 0
})

const currentRoom = computed(() =>
    total.value ? safeRooms.value[mod(roomIndex.value, total.value)] : null
)

watch(roomIndex, (nv, ov) => {
    slideDir.value = setDirByDiff(ov ?? 0, nv ?? 0, total.value)
})

const roomsPrev = () => {
    if (total.value <= 0) return
    slideDir.value = 'prev'
    roomsCarousel.value?.prev?.()
}
const roomsNext = () => {
    if (total.value <= 0) return
    slideDir.value = 'next'
    roomsCarousel.value?.next?.()
}
</script>

<template>
    <div class="w-full">
        <!-- ===== MOBILE: carousel 1 kartu ===== -->
        <div class="md:hidden" v-if="total">
            <div class="flex items-center justify-center gap-3 sm:gap-4 mb-6">
                <button @click="roomsPrev" aria-label="Prev room"
                    class="p-1 hover:opacity-80 active:scale-95 transition pointer-events-auto z-20">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24"
                        fill="none" stroke="#0a2f6f" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">
                        <path d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <div class="relative h-[40px] sm:h-[48px] w-[min(92vw,720px)] overflow-hidden">
                    <transition
                        :enter-active-class="slideDir === 'next' ? 'animate-title-in-next' : 'animate-title-in-prev'"
                        :leave-active-class="slideDir === 'next' ? 'animate-title-out-next' : 'animate-title-out-prev'"
                        mode="out-in">
                        <h2 :key="roomIndex" class="absolute left-1/2 -translate-x-1/2 mx-auto text-center text-[#0a2f6f]
                       text-2xl sm:text-3xl font-extrabold uppercase tracking-wider">
                            {{ (currentRoom && currentRoom.title) ? currentRoom.title : '' }}
                        </h2>
                    </transition>
                    <span class="pointer-events-none absolute left-1/2 bottom-0 h-[2px] w-40 -translate-x-1/2 origin-center
                        bg-[#0a2f6f] animate-underline-grow"></span>
                </div>

                <button @click="roomsNext" aria-label="Next room"
                    class="p-1 hover:opacity-80 active:scale-95 transition pointer-events-auto z-20">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24"
                        fill="none" stroke="#0a2f6f" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">
                        <path d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            <div :data-dir="slideDir">
                <Carousel ref="roomsCarousel" v-model="roomIndex" :wrap-around="true" :items-to-show="1"
                    :mouse-drag="true" :touch-drag="true" class="relative">
                    <Slide v-for="(room, idx) in safeRooms" :key="idx">
                        <div class="px-2 sm:px-3 max-w-[720px] w-full mx-auto">
                            <RouterLink :to="room.slug ? `/rooms-and-suites/${room.slug}` : '#'"
                                :aria-disabled="!room.slug"
                                :class="['block', !room.slug && 'pointer-events-none opacity-60']">
                                <Card class="room-card" :title="room.title" :facilities="room.facilities"
                                    :images="room.images" />
                            </RouterLink>
                        </div>
                    </Slide>
                </Carousel>
            </div>
        </div>

        <!-- ===== DESKTOP: 2 kartu berdampingan ===== -->
        <div class="hidden md:grid md:grid-cols-2 md:gap-6" v-if="total">
            <div v-for="(room, idx) in safeRooms" :key="'desk' + idx"
                class="desktop-card-wrapper overflow-hidden rounded-2xl">
                <RouterLink :to="room.slug ? `/rooms-and-suites/${room.slug}` : '#'" :aria-disabled="!room.slug"
                    :class="!room.slug && 'pointer-events-none opacity-60'">
                    <Card class="room-card-desktop" :title="room.title" :facilities="room.facilities"
                        :images="room.images"
                        img-class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]" />
                </RouterLink>
            </div>
        </div>

        <div v-else class="text-center py-6 text-slate-500">Loading rooms…</div>
    </div>
</template>

<style scoped>
@keyframes roomInNext {
    0% {
        opacity: 0;
        transform: translateX(28px) scale(.98);
        filter: brightness(.95)
    }

    100% {
        opacity: 1;
        transform: translateX(0) scale(1);
        filter: brightness(1)
    }
}

@keyframes roomOutNext {
    0% {
        opacity: 1;
        transform: translateX(0) scale(1)
    }

    100% {
        opacity: 0;
        transform: translateX(-28px) scale(.98)
    }
}

@keyframes roomInPrev {
    0% {
        opacity: 0;
        transform: translateX(-28px) scale(.98);
        filter: brightness(.95)
    }

    100% {
        opacity: 1;
        transform: translateX(0) scale(1);
        filter: brightness(1)
    }
}

@keyframes roomOutPrev {
    0% {
        opacity: 1;
        transform: translateX(0) scale(1)
    }

    100% {
        opacity: 0;
        transform: translateX(28px) scale(.98)
    }
}

[data-dir="next"] :deep(.carousel__slide--active .room-card) {
    animation: roomInNext .5s cubic-bezier(.2, .7, .2, 1) both
}

[data-dir="prev"] :deep(.carousel__slide--active .room-card) {
    animation: roomInPrev .5s cubic-bezier(.2, .7, .2, 1) both
}

[data-dir="next"] :deep(.carousel__slide:not(.carousel__slide--active) .room-card) {
    animation: roomOutNext .35s ease both
}

[data-dir="prev"] :deep(.carousel__slide:not(.carousel__slide--active) .room-card) {
    animation: roomOutPrev .35s ease both
}

@keyframes kenburnsSoft {
    0% {
        transform: scale(1)
    }

    100% {
        transform: scale(1.04)
    }
}

:deep(.carousel__slide--active .kenburns) {
    animation: kenburnsSoft 6s ease-out both;
    will-change: transform
}

@keyframes titleInNext {
    from {
        opacity: 0;
        transform: translateX(24px)
    }

    to {
        opacity: 1;
        transform: none
    }
}

@keyframes titleOutNext {
    from {
        opacity: 1;
        transform: none
    }

    to {
        opacity: 0;
        transform: translateX(-24px)
    }
}

@keyframes titleInPrev {
    from {
        opacity: 0;
        transform: translateX(-24px)
    }

    to {
        opacity: 1;
        transform: none
    }
}

@keyframes titleOutPrev {
    from {
        opacity: 1;
        transform: none
    }

    to {
        opacity: 0;
        transform: translateX(24px)
    }
}

.animate-title-in-next {
    animation: titleInNext .35s ease both
}

.animate-title-out-next {
    animation: titleOutNext .25s ease both
}

.animate-title-in-prev {
    animation: titleInPrev .35s ease both
}

.animate-title-out-prev {
    animation: titleOutPrev .25s ease both
}

.desktop-card-wrapper {
    border-radius: 24px;
    overflow: hidden
}

:deep(.room-card-desktop img) {
    height: 520px;
    object-fit: cover
}
</style>
