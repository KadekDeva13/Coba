<script setup>
import { computed, onMounted, toRefs } from 'vue'
import { useGeneral, fetchGeneral } from '@/composable/useGeneral'

const props = defineProps({
  // { reservationPhone, frontdeskPhone, mail, address }
  contacts: { type: Object, default: null },
  // { facebook, instagram, x }
  socials: { type: Object, default: null },
  // warna aksen
  blue: { type: String, default: '#002d72' },
  // kalau true, alamat di-klik buka Google Maps
  mapLink: { type: Boolean, default: false },
})

const { contacts: contactsProp, socials: socialsProp, blue, mapLink } = toRefs(props)
const { general } = useGeneral()

onMounted(() => {
  // kalau props kosong dan general belum ada, fetch
  if ((!contactsProp.value || !socialsProp.value) && !general.value) fetchGeneral()
})

/* Utils */
const toTelHref = (val = '') => {
  const just = String(val).replace(/[^+0-9]/g, '')
  return just ? `tel:${just}` : null
}
const toMapHref = (addr = '') =>
  addr && mapLink.value ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}` : null

/* Resolved data (props -> general -> '') */
const resolvedContacts = computed(() => {
  const g = general.value || {}
  const c = contactsProp.value || {}
  return {
    reservationPhone: c.reservationPhone ?? g?.social?.reservationPhone ?? g?.phone ?? '',
    frontdeskPhone:   c.frontdeskPhone   ?? g?.social?.frontdeskPhone   ?? '',
    mail:             c.mail             ?? g?.mail                      ?? '',
    address:          c.address          ?? g?.address                   ?? '',
  }
})
const resolvedSocials = computed(() => {
  const g = general.value || {}
  const s = socialsProp.value || g?.social || {}
  return {
    facebook:  s.facebook  || '',
    instagram: s.instagram || '',
    x:         s.x || s.twitter || '',
  }
})
</script>

<template>
  <div class="text-[13px] leading-relaxed" :style="{ '--blue': blue }">
    <!-- CONTACT LIST -->
    <ul class="space-y-2 text-[var(--blue)]">
      <!-- Reservation -->
      <li v-if="resolvedContacts.reservationPhone" class="flex items-start gap-2">
        <span class="w-5 flex justify-center pt-0.5">
          <!-- phone outline -->
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none"
               viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round"
                  d="M22 16.9v2a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 4.2 2 2 0 0 1 5 2h2a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.4 2.1l-1 1a16 16 0 0 0 6.9 6.9l1-1a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6A2 2 0 0 1 22 16.9z"/>
          </svg>
        </span>
        <template v-if="toTelHref(resolvedContacts.reservationPhone)">
          <a :href="toTelHref(resolvedContacts.reservationPhone)" class="hover:underline">
            <span class="font-medium">Reservation :</span>
            {{ ' ' + resolvedContacts.reservationPhone }}
          </a>
        </template>
        <template v-else>
          <span><span class="font-medium">Reservation :</span> {{ ' ' + resolvedContacts.reservationPhone }}</span>
        </template>
      </li>

      <!-- Front desk -->
      <li v-if="resolvedContacts.frontdeskPhone" class="flex items-start gap-2">
        <span class="w-5 flex justify-center pt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none"
               viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round"
                  d="M22 16.9v2a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 4.2 2 2 0 0 1 5 2h2a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.4 2.1l-1 1a16 16 0 0 0 6.9 6.9l1-1a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6A2 2 0 0 1 22 16.9z"/>
          </svg>
        </span>
        <template v-if="toTelHref(resolvedContacts.frontdeskPhone)">
          <a :href="toTelHref(resolvedContacts.frontdeskPhone)" class="hover:underline">
            <span class="font-medium">Front desk :</span>
            {{ ' ' + resolvedContacts.frontdeskPhone }}
          </a>
        </template>
        <template v-else>
          <span><span class="font-medium">Front desk :</span> {{ ' ' + resolvedContacts.frontdeskPhone }}</span>
        </template>
      </li>

      <!-- Email -->
      <li v-if="resolvedContacts.mail" class="flex items-start gap-2">
        <span class="w-5 flex justify-center pt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none"
               viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>
          </svg>
        </span>
        <a :href="`mailto:${resolvedContacts.mail}`"
           class="underline decoration-transparent hover:decoration-current">
          {{ resolvedContacts.mail }}
        </a>
      </li>

      <!-- Address -->
      <li v-if="resolvedContacts.address" class="flex items-start gap-2">
        <span class="w-5 flex justify-center pt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none"
               viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round"
                  d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10z"/>
            <circle cx="12" cy="11" r="2.5"/>
          </svg>
        </span>

        <template v-if="toMapHref(resolvedContacts.address)">
          <a :href="toMapHref(resolvedContacts.address)" target="_blank" rel="noopener"
             class="hover:underline">
            {{ resolvedContacts.address }}
          </a>
        </template>
        <template v-else>
          <span>{{ resolvedContacts.address }}</span>
        </template>
      </li>
    </ul>

    <!-- SOCIAL ICONS -->
    <div class="flex items-center gap-6 mt-6 text-[var(--blue)]">
      <!-- Facebook: circle outline + "f" glyph -->
      <a v-if="resolvedSocials.facebook" :href="resolvedSocials.facebook" target="_blank" rel="noopener"
         aria-label="Facebook" class="inline-grid place-items-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8">
          <circle cx="12" cy="12" r="9.2"/>
          <!-- glyph "f" -->
          <path d="M13 8h2V6h-2c-1.7 0-3 .8-3 3v1H8v2h2v6h2v-6h2l.5-2H12V9c0-.7.3-1 1-1z"
                fill="currentColor" stroke="none"/>
        </svg>
      </a>

      <!-- Instagram: rounded square outline + lens -->
      <a v-if="resolvedSocials.instagram" :href="resolvedSocials.instagram" target="_blank" rel="noopener"
         aria-label="Instagram" class="inline-grid place-items-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5"/>
          <circle cx="12" cy="12" r="3.2"/>
          <circle cx="17.2" cy="6.8" r="1"/>
        </svg>
      </a>

      <!-- X/Twitter: bird outline -->
      <a v-if="resolvedSocials.x" :href="resolvedSocials.x" target="_blank" rel="noopener"
         aria-label="X" class="inline-grid place-items-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round"
                d="M22 5.9c-.8.4-1.6.6-2.5.8.9-.6 1.6-1.4 1.9-2.5-.9.6-1.9 1-3 1.2A4.3 4.3 0 0 0 12 8.9c0 .3 0 .6.1.9-3.4-.2-6.4-1.8-8.4-4.3-.4.7-.6 1.4-.6 2.2 0 1.5.8 2.8 2 3.6-.7 0-1.4-.2-2-.5 0 2.2 1.6 4 3.7 4.4-.4.1-.9.2-1.3.2-.3 0-.6 0-.9-.1.6 1.8 2.3 3.1 4.3 3.2A8.7 8.7 0 0 1 2 19.6c2 1.2 4.3 1.8 6.6 1.8 7.9 0 12.2-6.6 12.2-12.3v-.6c.8-.6 1.5-1.3 2-2.1z"/>
        </svg>
      </a>
    </div>
  </div>
</template>
