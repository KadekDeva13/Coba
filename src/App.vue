<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import NavbarHotel from '@/components/NavbarHotel.vue'
import NavBarMobile from '@/components/NavBarMobile.vue'
import AppFooter from '@/components/AppFooter.vue'
import DockOverlay from '@/components/DockOverlay.vue'
import MobileBottomNav from './components/MobileBottomNav.vue'

const isDesktop = ref(false)
let mql

const update = () => { isDesktop.value = mql.matches }

onMounted(() => {
  mql = window.matchMedia('(min-width: 768px)')
  update()
  mql.addEventListener?.('change', update)
  mql.addListener?.(update)
})

onBeforeUnmount(() => {
  mql?.removeEventListener?.('change', update)
  mql?.removeListener?.(update)
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <NavbarHotel v-if="isDesktop" />
    <NavBarMobile v-else />

    <main class="flex-1 pb-24 md:pb-0">
      <RouterView />
    </main>
  </div>

  <DockOverlay v-if="isDesktop" />

  <MobileBottomNav
    v-if="!isDesktop"
    home-to="/"
    rooms-to="/rooms-and-suites"
    book-to="/book-now"       
    offers-to="/offers"
    contact-to="/contact"
  />

  <AppFooter />
</template>
