<script setup>
import { ref } from 'vue'
import ContactForm from '@/components/FormContact.vue'

const justSaved = ref(false)
function onLocalSubmit() {
    
  justSaved.value = true
  setTimeout(() => (justSaved.value = false), 3000)
}

const mapsEmbedSrc =
  'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s-8.706972,115.1835113!6i17'
</script>

<template>
    <!--Section 1-->
  <section class="min-h-screen bg-white pt-24 pb-16">
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid md:grid-cols-2 gap-10 items-start">
        <div class="space-y-8">
          <div>
            <h2 class="text-[#0b3a78] font-extrabold tracking-wide text-xl mb-3">GET IN TOUCH</h2>
            <div class="text-sm leading-6 text-gray-800">
              <p class="font-semibold">Holiday Inn Express Bali Sunset Road</p>
              <p>Jl. Sunset Road, No. 99X Kuta, Kec. Kuta, Bali, 80361 Indonesia</p>
              <p>Reservation: 001 803 016 0061</p>
              <p>Front desk: 62-361-2014900</p>
              <p>Email: reservation.dpssr@ihg.com</p>
            </div>
          </div>

          <div>
            <h2 class="text-[#0b3a78] font-extrabold tracking-wide text-xl mb-3">OPERATING HOUR</h2>
            <ul class="text-sm leading-6 text-gray-800">
              <li>Check-in: 3:00 PM</li>
              <li>Check-out: 12:00 PM</li>
              <li>Minimum check-in age: 17</li>
            </ul>
          </div>
        </div>

        <div>
          <h2 class="text-[#0b3a78] font-extrabold tracking-wide text-xl mb-3">INQUIRY MESSAGE</h2>
          <div class="border-white rounded p-4 ">
            <ContactForm @submit="onLocalSubmit" />
          </div>

          <p v-if="justSaved" class="mt-4 rounded border border-emerald-200 bg-emerald-50 text-emerald-700 px-4 py-3 text-sm">
            ✅ Pesan tersimpan secara lokal. 
          </p>
        </div>
      </div>
    </div>
  </section>

  <!--Section 2-->
<section id="location" class="bg-white pb-16">
  <div class="max-w-6xl mx-auto px-4">
    <h2 class="text-[#0b3a78] font-extrabold tracking-wide text-xl mb-4">
      LOCATION MAP
    </h2>

    <div class="rounded-xl overflow-hidden shadow ring-1 ring-black/5 bg-white">
<iframe
  :src="mapsEmbedSrc"
  class="w-full h-[420px] md:h-[520px]"
  style="border:0"
  loading="lazy"
  allowfullscreen
  referrerpolicy="no-referrer-when-downgrade"
  title="Holiday Inn Express Bali Sunset Road Map"
></iframe>
    </div>
    <div class="mt-4">
    </div>
  </div>
</section>
</template>


