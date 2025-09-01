<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useDining } from '@/composable/useDining'
import { useRooms } from '@/composable/useRoom'
import { useOffers } from '@/composable/useOffers'
import { useMeetings } from '@/composable/useMeetings'
import { useGeneral } from '@/composable/useGeneral'
import SocialLink from './SocialLink.vue'

const BLUE = '#002d72'
const active = ref(null)
const isOpen = computed(() => active.value !== null)
const route = useRoute()
watch(() => route.fullPath, () => { if (isOpen.value) close() })

const open = (key) => {
  active.value = key
  nextTick(() => document.body.classList.add('overflow-hidden'))
}
const close = () => { active.value = null }
const onAfterLeave = () => {
  if (!active.value) document.body.classList.remove('overflow-hidden')
}
const onKey = (e) => e.key === 'Escape' && close()
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.body.classList.remove('overflow-hidden') })

const isSheetLeft = computed(() => active.value !== null && active.value !== 'offers')

const items = [
  { key: 'book', label: 'Book Now', type: 'pill', icon: null },
  { key: 'rooms', label: 'Rooms', icon: 'bed' },
  { key: 'dining', label: 'Dining', icon: 'dining' },
  { key: 'meetings', label: 'Meetings', icon: 'calendar' },
  { key: 'offers', label: 'Special Offers', icon: 'percent' },
]

/** Utils */
const firstNonEmpty = (obj, keys = []) => {
  for (const k of keys) {
    const v = obj?.[k]
    if (v !== undefined && v !== null && String(v).trim() !== '') return v
  }
  return ''
}
const stripHtml = (html='') => String(html)
  .replace(/<br\s*\/?>/gi,'\n')
  .replace(/<\/(p|li|div|h\d)>/gi,'\n')
  .replace(/<[^>]+>/g,'')
  .replace(/\u00a0/g, ' ')
  .replace(/\n{3,}/g,'\n\n')
  .trim()
const pickText = (obj, keys=[]) => {
  const raw = firstNonEmpty(obj, keys)
  if (!raw) return ''
  const s = String(raw)
  return /<[^>]+>/.test(s) ? stripHtml(s) : s.trim()
}
const pickImage = (obj) => {
  if (Array.isArray(obj?.images) && obj.images.length) {
    const i0 = obj.images[0]
    if (typeof i0 === 'string') return i0
    return i0?.url || i0?.src || ''
  }
  const cand = firstNonEmpty(obj, ['image','featured_image','cover','thumbnail','thumb','photo'])
  return typeof cand === 'string' ? cand : (cand?.url || cand?.src || '')
}
const pickHref = (obj, base, hashInstead = false) => {
  const slug = firstNonEmpty(obj, ['slug','handle'])
  const url = firstNonEmpty(obj, ['url','link','permalink'])
  if (slug) return hashInstead ? `${base}#${slug}` : `${base}/${slug}`
  return url || base
}

/** Rooms */
const { rooms: apiRooms, fetchRooms } = useRooms()
const roomsData = computed(() => {
  const list = Array.isArray(apiRooms.value) ? apiRooms.value : (apiRooms.value?.items || apiRooms.value?.data || [])
  return (list || []).slice(0, 6).map(r => {
    const bullets = (r?.facilitiesShort?.length ? r.facilitiesShort : [r?.bed, r?.size, r?.view].filter(Boolean)).slice(0,3)
    return {
      title: String(firstNonEmpty(r, ['title','name']) || '').toUpperCase(),
      img: pickImage(r),
      bullets,
      href: pickHref(r, '/rooms-and-suites', false),
    }
  })
})
const roomIndex = ref(0)
const roomCount = computed(() => roomsData.value.length)
const sliderStyleRooms = computed(() => ({ transform: `translateX(-${roomIndex.value * 100}%)` }))
function goRoom(delta = 1) { if (!roomCount.value) return; roomIndex.value = (roomIndex.value + delta + roomCount.value) % roomCount.value }
let rStartX = 0, rSwiping = false
function onRoomStart(e) { rSwiping = true; rStartX = (e.touches?.[0]?.clientX ?? e.clientX) || 0 }
function onRoomEnd(e) { if (!rSwiping) return; const x = (e.changedTouches?.[0]?.clientX ?? e.clientX) || 0; const dx = x - rStartX; if (Math.abs(dx) > 40) goRoom(dx < 0 ? +1 : -1); rSwiping = false }

/** Meetings */
const { meetings: apiMeetings, fetchMeetings } = useMeetings()
const meetingsData = computed(() => {
  const list = Array.isArray(apiMeetings.value) ? apiMeetings.value : (apiMeetings.value?.items || apiMeetings.value?.data || [])
  return (list || []).slice(0, 8).map(m => ({
    title: String(firstNonEmpty(m, ['title','name']) || 'Meeting Room'),
    img: pickImage(m),
    desc: pickText(m, [
      'excerpt','excerptText','excerpt_text','excerptHtml','excerpt_html',
      'summary','summaryText','summary_text','summaryHtml','summary_html',
      'description','descriptionText','description_text','descriptionHtml','description_html',
      'content','contentText','content_text','contentHtml','content_html','body'
    ]),
    href: pickHref(m, '/meetings-and-events', false),
  }))
})
const meetIndex = ref(0)
const meetCount = computed(() => meetingsData.value.length)
const sliderStyleMeet = computed(() => ({ transform: `translateX(-${meetIndex.value * 100}%)` }))
function goMeet(delta = 1) { if (!meetCount.value) return; meetIndex.value = (meetIndex.value + delta + meetCount.value) % meetCount.value }
let mStartX = 0, mSwiping = false
function onMeetStart(e) { mSwiping = true; mStartX = (e.touches?.[0]?.clientX ?? e.clientX) || 0 }
function onMeetEnd(e) { if (!mSwiping) return; const x = (e.changedTouches?.[0]?.clientX ?? e.clientX) || 0; const dx = x - mStartX; if (Math.abs(dx) > 40) goMeet(dx < 0 ? +1 : -1); mSwiping = false }

/** Dining */
const { dining: apiDining, fetchDining } = useDining()
const firstDining = computed(() => {
  const list = Array.isArray(apiDining.value) ? apiDining.value : (apiDining.value?.items || apiDining.value?.data || [])
  const d = Array.isArray(list) ? list[0] : (list || null)
  if (!d) return null
  return {
    title: String(firstNonEmpty(d, ['title','name']) || 'Dining'),
    img: pickImage(d),
    desc: pickText(d, [
      'excerpt','excerptText','excerpt_text','excerptHtml','excerpt_html',
      'summary','summaryText','summary_text','summaryHtml','summary_html',
      'description','descriptionText','description_text','descriptionHtml','description_html',
      'content','contentText','content_text','contentHtml','content_html','body'
    ]),
    href: pickHref(d, '/dining', true),
  }
})

/** Offers */
const { offers: apiOffers, fetchOffers } = useOffers()
const offersData = computed(() => {
  const list = Array.isArray(apiOffers.value) ? apiOffers.value : (apiOffers.value?.items || apiOffers.value?.data || [])
  return (list || []).slice(0, 6).map(o => ({
    title: String(firstNonEmpty(o, ['title','name']) || 'Special Offer'),
    img: pickImage(o),
    desc: pickText(o, [
      'excerpt','excerptText','excerpt_text','excerptHtml','excerpt_html',
      'summary','summaryText','summary_text','summaryHtml','summary_html',
      'description','descriptionText','description_text','descriptionHtml','description_html',
      'content','contentText','content_text','contentHtml','content_html','body'
    ]),
    href: pickHref(o, '/special-offers', false),
    cta: firstNonEmpty(o, ['cta','button','buttonText']) || 'View Details',
  }))
})

/** Booking inputs */
const checkIn = ref('')
const checkOut = ref('')
const inRef = ref(null)
const outRef = ref(null)
const pad = (n) => String(n).padStart(2, '0')
const _t = new Date()
const todayStr = `${_t.getFullYear()}-${pad(_t.getMonth() + 1)}-${pad(_t.getDate())}`
const fmt = (str) => {
  if (!str) return ''
  const d = new Date(str)
  const f = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  return f.format(d).replace(/ /g, ' ')
}
const openIn = () => (inRef.value?.showPicker ? inRef.value.showPicker() : inRef.value?.focus())
const openOut = () => (outRef.value?.showPicker ? outRef.value.showPicker() : outRef.value?.focus())
const minOut = computed(() => checkIn.value || todayStr)

/** General + fallbacks ke FE */
const { general, fetchGeneral } = useGeneral()
const reservationPhone = computed(() =>
  general.value?.social?.reservationPhone || general.value?.phone || '001 803 016 0061')
const frontdeskPhone = computed(() =>
  general.value?.social?.frontdeskPhone || '62-361-2014900')
const email = computed(() => general.value?.mail || 'reservation.dpssr@ihg.com')
const address = computed(() =>
  general.value?.address || 'Jl. Sunset Road, No. 99X Kuta, Kec. Kuta Bali, 80361 Indonesia')
const socials = computed(() => ({
  facebook:  general.value?.social?.facebook  || 'https://web.facebook.com/people/Holiday-Inn-Express-Bali-Sunset-Road/61557381966429/?_rdc=1&_rdr#',
  instagram: general.value?.social?.instagram || 'https://www.instagram.com/holidayinnexpressbalisunset/',
  x:         general.value?.social?.x         || 'https://x.com/HIExpress',
}))
const bookUrl = computed(() => general.value?.bookUrl || '')

/** Object untuk SocialLink */
const contacts = computed(() => ({
  reservationPhone: reservationPhone.value,
  frontdeskPhone:   frontdeskPhone.value,
  mail:             email.value,
  address:          address.value,
}))

/** Booking handler (optional: arahkan ke IHG booking URL kalau tersedia) */
function book () {
  // Kalau kamu punya pola query string khusus, tambahkan di sini:
  // contoh minimal: buka bookUrl di tab baru; bisa diperkaya dengan &checkin=YYYY-MM-DD&checkout=...
  const base = bookUrl.value || '#'
  const url = new URL(base, window.location.origin)
  if (checkIn.value)  url.searchParams.set('checkin', checkIn.value)
  if (checkOut.value) url.searchParams.set('checkout', checkOut.value)
  window.open(String(url), '_blank', 'noopener')
}

onMounted(() => {
  fetchRooms()
  fetchMeetings()
  fetchDining()
  fetchOffers()
  fetchGeneral()
})
</script>

<template>
  <nav
    class="hidden md:flex fixed top-1/2 -translate-y-1/2 right-0 z-[85] flex-col items-end gap-3 pr-[max(env(safe-area-inset-right),0px)]"
    aria-label="Quick actions">
    <div class="relative group/dock mr-2">
      <button class="flex items-center justify-center
           w-[48px] h-[100px]
           bg-[#0a2f6f] text-white font-extrabold text-[13px] tracking-widest
           rounded-xl rounded-r-none
           border-2 border-white
           ring-1 ring-[#bfc3c7]
           shadow-lg
           hover:brightness-111
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60
           translate-x-3" @click="open('book')" aria-label="Book Now">
        <span class="transform -rotate-90 whitespace-nowrap">BOOK NOW</span>
      </button>
    </div>

    <template v-for="it in items.slice(1)" :key="it.key">
      <div class="relative group/dock flex items-center translate-x-2">
        <span
          class="pointer-events-none absolute right-full mr-2 origin-right scale-95 opacity-0 translate-x-2
             transition-all duration-200 group-hover/dock:opacity-100 group-hover/dock:translate-x-0 group-hover/dock:scale-100">
          <span class="inline-flex items-center gap-2 bg-white text-[#0a2f6f] font-semibold px-3 py-2 rounded-xl shadow
               border border-[#0a2f6f]/20">
            {{ it.label }}
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </span>

        <button
          class="relative w-12 h-12 grid place-items-center rounded-xl bg-[#0a2f6f] text-white
             border-2 border-white shadow-md transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          :aria-label="it.label" @click="open(it.key)">
          <svg v-if="it.icon === 'bed'" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 7h11a4 4 0 0 1 4 4v6H3V7Z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 5v14M18 11h3v6" />
          </svg>
          <Icon v-else-if="it.icon === 'dining'" icon="mdi:silverware-fork-knife" class="w-6 h-6" />
          <svg v-else-if="it.icon === 'calendar'" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <svg v-else-if="it.icon === 'percent'" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 5L5 19" />
            <circle cx="8" cy="8" r="1.7" />
            <circle cx="16" cy="16" r="1.7" />
          </svg>
        </button>
      </div>
    </template>
  </nav>

  <!-- SHEETS / MODALS -->
  <teleport to="body">
    <Transition enter-active-class="transition-opacity duration-250 ease-out" enter-from-class="opacity-0"
      enter-to-class="opacity-100" leave-active-class="transition-opacity duration-250 ease-in delay-75"
      leave-from-class="opacity-100" leave-to-class="opacity-0" @after-leave="onAfterLeave">
      <div v-if="isOpen" class="fixed inset-0 z-[90] bg-black/60" @click.self="close" />
    </Transition>

    <Transition
      enter-active-class="transition-transform duration-400 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]"
      enter-from-class="-translate-x-full" enter-to-class="translate-x-0"
      leave-active-class="transition-transform duration-350 ease-in" leave-from-class="translate-x-0"
      leave-to-class="-translate-x-full" @after-leave="onAfterLeave">
      <div v-if="isSheetLeft" class="fixed left-0 top-0 z-[95] h-full w-[380px] sm:w-[420px]
                  bg-white shadow-2xl rounded-tr-2xl rounded-br-2xl overflow-y-auto
                  transform-gpu will-change-transform">
        <div class="flex items-center justify-between px-6 pt-8">
          <h2 class="text-[26px] font-extrabold tracking-wide text-[var(--blue)]" :style="{ '--blue': BLUE }">
            {{ active === 'book' ? 'BOOK NOW' : active === 'rooms' ? 'ROOMS' : active === 'dining' ? 'DINING' :
              'MEETINGS' }}
          </h2>
          <button class="p-2 -mr-1 text-gray-600 hover:text-gray-900" @click="close" aria-label="Close drawer">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="px-6 pb-8">
          <!-- BOOK -->
          <div v-if="active === 'book'" class="mt-8 space-y-6">
            <div class="space-y-5">
              <label class="flex items-center gap-3 border-b border-gray-200 pb-3 cursor-text select-none">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-[#042f6f]" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <div class="relative w-full flex items-center">
                  <button type="button" class="flex-1 text-left outline-none pr-6" @click="openIn">
                    <span :class="[checkIn ? 'text-[#002d72]' : 'text-gray-500']">
                      {{ checkIn ? fmt(checkIn) : 'Check in date' }}
                    </span>
                  </button>
                  <span class="pointer-events-none absolute left-1/2 -translate-x-8 text-gray-400">
                    —
                  </span>
                  <button type="button" class="flex-1 text-left outline-none pl-6" @click="openOut">
                    <span :class="[checkOut ? 'text-[#002d72]' : 'text-gray-500']">
                      {{ checkOut ? fmt(checkOut) : 'Check out date' }}
                    </span>
                  </button>
                </div>
                <input ref="inRef" type="date" v-model="checkIn" :min="todayStr"
                  class="absolute opacity-0 pointer-events-none -z-10" tabindex="-1" aria-hidden="true" />
                <input ref="outRef" type="date" v-model="checkOut" :min="minOut"
                  class="absolute opacity-0 pointer-events-none -z-10" tabindex="-1" aria-hidden="true" />
              </label>
              <label class="flex items-center gap-3 border-b border-gray-200 pb-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-[#002d72]" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor">
                  <path d="M16 21v-2a4 4 0 0 0-8 0v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <input type="text" placeholder="Guests"
                  class="w-full outline-none text-[#042f6f] caret-[#042f6f] placeholder-gray-500" />
              </label>
              <label class="flex items-center gap-3 border-b border-gray-200 pb-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-[#002d72]" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor">
                  <path
                    d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0l-7.17-7.17a2 2 0 0 1-.59-1.41V5a2 2 0 0 1 2-2h7a2 2 0 0 1 1.41.59l7.17 7.17a2 2 0 0 1 0 2.83z" />
                  <circle cx="7.5" cy="7.5" r="1.5" />
                </svg>
                <input type="text" placeholder="Promo code"
                  class="w-full outline-none text-[#002d72] caret-[#002d72] placeholder-gray-500" />
              </label>
            </div>

            <button class="w-full py-3 text-white bg-[#002d72] rounded-2xl hover:bg-[#002d72]/90" @click="book">
              Check availability
            </button>
            <div class="mt-10">
             <SocialLink :contacts="contacts" :socials="socials" :blue="BLUE" :mapLink="true" />
            </div>
          </div>

          <!-- ROOMS -->
<div v-else-if="active === 'rooms'" class="mt-6">
  <template v-if="roomCount">
    <div class="overflow-hidden rounded-xl"
         @touchstart.passive="onRoomStart" @touchend.passive="onRoomEnd"
         @mousedown.prevent="onRoomStart" @mouseup="onRoomEnd">
      <div class="flex transition-transform duration-500 ease-out" :style="sliderStyleRooms">
        <article v-for="(r, i) in roomsData" :key="r.key || i" class="basis-full shrink-0">
          <img :src="r.img" :alt="r.title" class="w-full h-48 object-cover rounded-xl mb-4" />
          <h3 class="font-extrabold text-[17px] tracking-wide text-[var(--blue)]" :style="{ '--blue': BLUE }">
            {{ r.title }}
          </h3>
          <ul class="mt-1 text-sm text-gray-600 space-y-0.5">
            <li v-for="(b,bi) in r.bullets" :key="bi">{{ b }}</li>
          </ul>
          <a :href="r.href"
             class="inline-flex items-center gap-2 mt-4 bg-[var(--blue)] text-white font-semibold rounded-xl px-4 py-3 hover:brightness-110"
             :style="{ '--blue': BLUE }">
            View Details
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </article>
      </div>
    </div>

    <div class="flex items-center justify-center gap-4 mt-2 mb-6">
      <button class="w-10 h-10 rounded-full border border-[var(--blue)] text-[var(--blue)] grid place-items-center hover:bg-[var(--blue)]/5"
              :style="{ '--blue': BLUE }" @click="goRoom(-1)" aria-label="Previous room">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button class="w-10 h-10 rounded-full border border-[var(--blue)] text-[var(--blue)] grid place-items-center hover:bg-[var(--blue)]/5"
              :style="{ '--blue': BLUE }" @click="goRoom(1)" aria-label="Next room">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </template>

  <p v-else class="text-sm text-gray-500">Rooms will appear here once available.</p>

  <!-- Kontak & Medsos -->
  <div class="mt-10">
    <SocialLink :contacts="contacts" :socials="socials" :blue="BLUE" :mapLink="true" />
  </div>
</div>


          <!-- DINING -->
          <div v-else-if="active === 'dining'" class="mt-6">
            <template v-if="firstDining">
              <img :src="firstDining.img" :alt="firstDining.title" class="w-full h-48 object-cover rounded-xl mb-4" />
              <h3 class="text-[var(--blue)] font-extrabold text-[17px] tracking-wide" :style="{ '--blue': BLUE }">{{ firstDining.title }}</h3>
              <p class="text-[13px] text-gray-700 mt-2 leading-relaxed">{{ firstDining.desc }}</p>
              <a :href="firstDining.href"
                class="inline-flex items-center gap-2 mt-10 bg-[var(--blue)] text-white font-semibold rounded-xl px-4 py-3 hover:brightness-110"
                :style="{ '--blue': BLUE }">
                View Details
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <div class="mt-10">
               <SocialLink :contacts="contacts" :socials="socials" :blue="BLUE" :mapLink="true" />
              </div>
            </template>
          </div>

          <!-- MEETINGS -->
          <div v-else-if="active === 'meetings'" class="mt-2">
            <div class="overflow-hidden rounded-xl" @touchstart.passive="onMeetStart" @touchend.passive="onMeetEnd"
              @mousedown.prevent="onMeetStart" @mouseup="onMeetEnd">
              <div class="flex transition-transform duration-500 ease-out" :style="sliderStyleMeet">
                <article v-for="m in meetingsData" :key="m.title" class="basis-full shrink-0">
                  <img :src="m.img" :alt="m.title" class="w-full h-48 object-cover rounded-xl mb-3" />
                  <h3 class="font-extrabold text-[17px] tracking-wide text-[var(--blue)]" :style="{ '--blue': BLUE }">{{ m.title }}</h3>
                  <p class="text-sm text-gray-700 mt-1 leading-relaxed">{{ m.desc }}</p>
                  <a :href="m.href"
                    class="inline-flex items-center gap-1 mt-2 bg-[var(--blue)] text-white font-semibold rounded-xl px-4 py-3 hover:brightness-110"
                    :style="{ '--blue': BLUE }">
                    View Details
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="1.8">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </article>
              </div>
            </div>

            <div class="flex items-center justify-center gap-4 mt-2 mb-3" v-if="meetCount">
              <button
                class="w-10 h-10 rounded-full border border-[var(--blue)] text-[var(--blue)] grid place-items-center hover:bg-[var(--blue)]/5"
                :style="{ '--blue': BLUE }" @click="goMeet(-1)" aria-label="Previous meeting">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                class="w-10 h-10 rounded-full border border-[var(--blue)] text-[var(--blue)] grid place-items-center hover:bg-[var(--blue)]/5"
                :style="{ '--blue': BLUE }" @click="goMeet(1)" aria-label="Next meeting">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div class="mt-2">
              <SocialLink :contacts="contacts" :socials="socials" :blue="BLUE" :mapLink="true" />
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- OFFERS modal (tidak diubah) -->
    <Transition enter-active-class="transition duration-350 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]"
      enter-from-class="opacity-0 translate-y-4 scale-95" enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-250 ease-in" leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-4 scale-95" @after-leave="onAfterLeave">
      <div v-if="active === 'offers'" class="fixed inset-0 z-[95] grid place-items-center p-4" @click.self="close">
        <div class="w-full max-w-[1040px] bg-white rounded-2xl shadow-2xl overflow-hidden relative
                    transform-gpu will-change-transform" :style="{ '--blue': BLUE }">
          <button class="absolute top-4 right-4 p-2 text-gray-700 hover:text-black" @click="close"
            aria-label="Close modal">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div class="px-6 sm:px-8 pt-8">
            <h2 class="text-[26px] font-extrabold tracking-wide text-[var(--blue)]">SPECIAL OFFERS</h2>
          </div>

          <div class="px-6 sm:px-8 pb-6">
            <div class="grid md:grid-cols-2 gap-6 mt-6">
              <article v-for="o in offersData" :key="o.title">
                <img :src="o.img" :alt="o.title" class="w-full h-44 md:h-48 object-cover rounded-xl mb-3" />
                <h3 class="text-[var(--blue)] font-extrabold text-lg tracking-wide leading-snug">{{ o.title }}</h3>
                <p class="text-gray-700 mt-2">{{ o.desc }}</p>
                <a :href="o.href"
                  class="inline-flex items-center gap-2 mt-4 bg-[var(--blue)] text-white font-semibold rounded-xl px-4 py-3 hover:brightness-110">
                  {{ o.cta || 'View Details' }}
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </article>
            </div>

            <div class="flex justify-end mt-6">
              <a href="/special-offers"
                class="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-[var(--blue)] text-white font-semibold hover:brightness-110">
                See All Offers
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </teleport>
</template>
