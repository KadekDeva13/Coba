<script setup>
import BrandLogo from './BrandsLogo.vue';

const logos = import.meta.glob('/src/assets/brands/*', { eager: true, import: 'default' })
const asset = (f) => logos[`/src/assets/brands/${f}`]

const ihgMain = {
  name: 'IHG Hotels & Resorts',
  logo: '/IHG hotels resorts.svg',
  url: 'https://www.ihg.com/hotels/us/en/reservation'
}
const ihgRewards = {
  name: 'IHG One Rewards',
  logo: '/IHG one rewards.svg',
  url: 'https://www.ihg.com/rewards/us/en/benefits'
}

const row1 = [
  { name: 'Six Senses', logo: asset('six-senses.svg'), url: 'https://www.sixsenses.com/en' },
  { name: 'Regent', logo: asset('Regent.svg'), url: 'https://www.regenthotels.com/' },
  { name: 'InterContinental', logo: asset('Intercontinental.svg'), url: 'https://www.ihg.com/intercontinental' },
  { name: 'Vignette', logo: asset('vignette.svg'), url: 'https://www.ihg.com/vignettecollection' },
  { name: 'Kimpton', logo: asset('Kimpton.svg'), url: 'https://www.ihg.com/kimptonhotels' },
  { name: 'Hotel Indigo', logo: asset('indigo.svg'), url: 'https://www.ihg.com/hotelindigo' },
  { name: 'voco', logo: asset('voco.svg'), url: 'https://www.ihg.com/voco' },
  { name: 'Ruby', logo: asset('ruby.svg'), url: 'https://www.ihg.com/' },
  { name: 'HUALUXE', logo: asset('Hualuxe.svg'), url: 'https://www.ihg.com/hualuxe' },
  { name: 'Crowne Plaza', logo: asset('Crowne.svg'), url: 'https://www.ihg.com/crowneplaza' },
]

const row2 = [
  { name: 'Iberostar', logo: asset('Iberostar.svg'), url: 'https://www.iberostar.com/' },
  { name: 'EVEN', logo: asset('Event.svg'), url: 'https://www.ihg.com/evenhotels' },
  { name: 'Holiday Inn Express', logo: asset('HI-Express.svg'), url: 'https://www.holidayinnexpress.com/' },
  { name: 'Holiday Inn', logo: asset('HI.svg'), url: 'https://www.holidayinn.com/' },
  { name: 'Garner', logo: asset('Garner.svg'), url: 'https://www.ihg.com/garner' },
  { name: 'avid', logo: asset('Avid.svg'), url: 'https://www.ihg.com/avidhotels' },
  { name: 'Atwell Suites', logo: asset('Atwell.svg'), url: 'https://www.atwellsuites.com/' },
  { name: 'Staybridge Suites', logo: asset('Staybridge.svg'), url: 'https://www.staybridge.com/' },
  { name: 'Holiday Inn Club', logo: asset('HI-club.svg'), url: 'https://www.holidayinnclub.com/' },
  { name: 'Candlewood', logo: asset('Candlewood.svg'), url: 'https://www.candlewoodsuites.com/' },
]

const rows = [row1, row2]

</script>
<template>
  <div id="brands" class="bg-white py-12">
    <BrandLogo :main="ihgMain" :rewards="ihgRewards" :rows="rows" />
  </div>

  <section class="relative text-white">
    <div class="absolute inset-0">
      <div class="absolute inset-0 bg-[url('/homepage/bg-home-1.png')] bg-cover bg-center"></div>
      <div class="absolute inset-0 bg-[#0a2f6f]/85"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8
             py-10 md:py-16
             min-h-[520px] lg:min-h-[560px]
             flex flex-col items-center justify-start md:justify-center gap-4 md:gap-5">
      <a href="/" class="inline-block">
        <img src="@/assets/logo.png" alt="Holiday Inn Express" class="h-10 object-contain" />
      </a>

      <h2 class="text-center font-extrabold tracking-wide uppercase
               text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] leading-tight">
        Holiday Inn Express Bali Sunset Road
      </h2>

      <div class="mt-1 w-full max-w-4xl mx-auto text-white/95 text-[13px] sm:text-sm space-y-2">
        <!-- Reservation -->
        <div class="flex justify-center">
          <div class="flex items-start text-left max-w-[90%] sm:max-w-none">
            <span class="w-5 flex justify-center pt-0.5 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 opacity-90" fill="none" stroke="currentColor"
                stroke-width="2" viewBox="0 0 24 24">
                <path
                  d="M22 16.92V21a1 1 0 0 1-1.09 1 19.79 19.79 0 0 1-8.63-3.11A19.5 19.5 0 0 1 3.11 11.72 19.79 19.79 0 0 1 0 3.09 1 1 0 0 1 1 2h4.09a1 1 0 0 1 1 .75 12.42 12.42 0 0 0 .7 2.27 1 1 0 0 1-.23 1.05L5.6 7.6a16 16 0 0 0 6.8 6.8l1.53-1.53a1 1 0 0 1 1.05-.23 12.42 12.42 0 0 0 2.27.7 1 1 0 0 1 .75 1V21z" />
              </svg>
            </span>
            <span class="pl-2">Reservation : 001 803 016 0061</span>
          </div>
        </div>

        <!-- Front desk -->
        <div class="flex justify-center">
          <div class="flex items-start text-left max-w-[90%] sm:max-w-none">
            <span class="w-5 flex justify-center pt-0.5 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 opacity-90" fill="none" stroke="currentColor"
                stroke-width="2" viewBox="0 0 24 24">
                <path
                  d="M22 16.92V21a1 1 0 0 1-1.09 1 19.79 19.79 0 0 1-8.63-3.11A19.5 19.5 0 0 1 3.11 11.72 19.79 19.79 0 0 1 0 3.09 1 1 0 0 1 1 2h4.09a1 1 0 0 1 1 .75 12.42 12.42 0 0 0 .7 2.27 1 1 0 0 1-.23 1.05L5.6 7.6a16 16 0 0 0 6.8 6.8l1.53-1.53a1 1 0 0 1 1.05-.23 12.42 12.42 0 0 0 2.27.7 1 1 0 0 1 .75 1V21z" />
              </svg>
            </span>
            <span class="pl-2">Front desk : 62-361-2014900</span>
          </div>
        </div>

        <!-- Email -->
        <div class="flex justify-center">
          <div class="flex items-start text-left break-words max-w-[90%] sm:max-w-none">
            <span class="w-5 flex justify-center pt-0.5 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 opacity-90" fill="none" stroke="currentColor"
                stroke-width="2" viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>
            <span class="pl-2">reservation.dpssr@ihg.com</span>
          </div>
        </div>

        <!-- Address -->
        <div class="flex justify-center">
          <div class="flex items-start text-left break-words max-w-[90%] sm:max-w-none">
            <span class="w-5 flex justify-center pt-0.5 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 opacity-90" fill="none" stroke="currentColor"
                stroke-width="2" viewBox="0 0 24 24">
                <path d="M12 22s8-7.36 8-13a8 8 0 1 0-16 0c0 5.64 8 13 8 13z" />
                <circle cx="12" cy="9" r="3" />
              </svg>
            </span>
            <span class="pl-2">Jl. Sunset Road, No. 99X Kuta, Kec. Kuta Bali, 80361 Indonesia</span>
          </div>
        </div>
      </div>

      <!-- Sosial Media -->
      <div class="mt-2 flex items-center justify-center gap-3">
        <a href="https://web.facebook.com/people/Holiday-Inn-Express-Bali-Sunset-Road/61557381966429/?_rdc=1&_rdr#" label="Facebook"
          class="w-8 h-8 grid place-items-center rounded-full ring-1 ring-white/70 hover:bg-white/10"
          aria-label="Facebook">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M13 22v-8h3l1-4h-4V7.5c0-1.1.3-1.8 1.9-1.8H17V2.2C16.7 2.1 15.7 2 14.6 2 12 2 10.2 3.6 10.2 6.3V10H7v4h3.2v8h2.8z" />
          </svg>
        </a>
        <a href="https://www.instagram.com/holidayinnexpressbalisunset/" label="Instagram"
          class="w-8 h-8 grid place-items-center rounded-full ring-1 ring-white/70 hover:bg-white/10"
          aria-label="Instagram">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-1.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z" />
          </svg>
        </a>
        <a href="https://x.com/HIExpress" label="X (Twitter)"
          class="w-8 h-8 grid place-items-center rounded-full ring-1 ring-white/70 hover:bg-white/10"
          aria-label="X (Twitter)">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 2h3l-7.5 8.6L22 22h-6l-4.6-6L6 22H3l8-9.2L2 2h6l4.1 5.6L18 2z" />
          </svg>
        </a>
      </div>

      <!-- App Download + Footer Links -->
      <div class="mt-10 w-full grid gap-10 lg:gap-12 md:grid-cols-12">
        <div class="md:col-span-5 space-y-6">
          <div class="flex items-center justify-center md:justify-start gap-3">
            <a
              href="https://www.ihg.com/content/us/en/support/mobile?pid=global_desktop&c=global_desktop_us_en_footer&cm_sp=OSMGL-US-EN-MAN-Footer-AppDownload">
              <img src="/AppStore.png" alt="App Store" class="h-11 w-auto object-contain" />
            </a>
            <a
              href="https://www.ihg.com/content/us/en/support/mobile?pid=global_desktop&c=global_desktop_us_en_footer&cm_sp=OSMGL-US-EN-MAN-Footer-AppDownload">
              <img src="/GPlay.png" alt="Google Play" class="h-11 w-auto object-contain" />
            </a>
          </div>

          <p class="text-white/90 text-sm leading-relaxed max-w-sm mx-auto md:mx-0 text-center md:text-left">
            Download the IHG One Rewards app<br />
            Learn more about fast booking and<br class="hidden sm:block" /> Rewards on the go
          </p>

          <div class="grid grid-cols-2 gap-6 items-start max-w-sm mx-auto md:mx-0">
            <div class="text-center md:text-left">
              <p class="uppercase tracking-wide text-sm leading-tight">Best Price</p>
              <p class="uppercase tracking-wide text-sm -mt-1">Guarantee</p>
            </div>
            <div class="text-sm text-center md:text-left">
              <p>Book online or call:</p>
              <p class="mt-0.5">001 803 016 0061</p>
            </div>
          </div>
        </div>

        <div class="md:col-span-7 grid gap-8 sm:gap-10 md:grid-cols-4 text-sm">
          <div class="text-center md:text-left">
            <h3 class="font-semibold uppercase tracking-wide">Company</h3>
            <ul class="mt-2 space-y-1 text-white/90">
              <li><a href="#" class="hover:underline">About IHG</a></li>
              <li><a href="#" class="hover:underline">IHG Careers</a></li>
              <li><a href="#" class="hover:underline">IHG Global Brands</a></li>
              <li><a href="#" class="hover:underline">Hotel Development</a></li>
              <li><a href="#" class="hover:underline">Chat with Us</a></li>
            </ul>
          </div>

          <div class="text-center md:text-left">
            <h3 class="font-semibold uppercase tracking-wide">Terms of Use</h3>
            <ul class="mt-2 space-y-1 text-white/90">
              <li><a href="#" class="hover:underline">Terms of Use</a></li>
              <li><a href="#" class="hover:underline">Privacy and Cookie Center</a></li>
              <li><a href="#" class="hover:underline">Do Not Sell My Personal Info</a></li>
              <li><a href="#" class="hover:underline">Site Map</a></li>
              <li><a href="#" class="hover:underline">Feedback</a></li>
            </ul>
          </div>

          <div class="md:col-span-2 text-center md:text-right">
            <h3 class="font-semibold uppercase tracking-wide md:mb-2">Explore</h3>
            <ul class="space-y-1 text-white/90">
              <li><a href="#" class="hover:underline">Explore Hotels</a></li>
              <li><a href="#" class="hover:underline">IHG Blog</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- COPYRIGHT BAR -->
  <footer class="bg-[#002a5c] py-4">
    <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white text-[11px] sm:text-xs md:text-sm">
      © 2025 IHG. All rights reserved. Most hotels are independently owned and operated.
    </div>
  </footer>
</template>