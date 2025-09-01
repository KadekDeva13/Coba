<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { Icon } from '@iconify/vue'

defineOptions({ name: 'MobileBottomNav' })
const props = defineProps({
  homeTo:    { type: [String, Object], default: '/' },
  roomsTo:   { type: [String, Object], default: '/rooms-and-suites' },
  bookTo:    { type: [String, Object], default: '/book-now' },
  specialoffersTo:  { type: [String, Object], default: '/special-offers' },
  contactusTo: { type: [String, Object], default: '/contact-us' },
})

const route = useRoute()
const router = useRouter()

const normTo = (to, fallback) => {
  if (to == null || to === '') return fallback
  if (typeof to === 'string') {
    return to.startsWith('/') ? to : { name: to }
  }
  return to
}
const getPath = (to) => router.resolve(to).path
const isActive = (to) => {
  try {
    const path = getPath(to)
    return route.path === path || route.path.startsWith(path + '/')
  } catch { return false }
}

const items = computed(() => ([
  { key: 'home',   label: 'Home',      icon: 'mdi:home-outline',       to: normTo(props.homeTo,   '/') },
  { key: 'rooms',  label: 'Rooms',     icon: 'mdi:bed-outline',        to: normTo(props.roomsTo,  '/rooms-and-suites') },
  { key: 'book',   label: 'BOOK NOW',  icon: 'mdi:gesture-tap-button', to: normTo(props.bookTo,   '/book-now'), isCenter: true },
  { key: 'offers', label: 'Offers',    icon: 'mdi:tag-outline',        to: normTo(props.offersTo, '/special-offers') },
  { key: 'contact',label: 'Contact',   icon: 'mdi:phone-outline',      to: normTo(props.contactTo,'/contact-us') },
]))
</script>


<template>
  <nav
  class="sm:hidden fixed inset-x-0 bottom-0 z-50"
  aria-label="Mobile Navigation"
>
  <!-- ⬇️ full-width, nempel ke bawah, tanpa margin -->
  <div
    class="w-full bg-white border-t border-slate-200 rounded-t-2xl rounded-b-none shadow-[0_-6px_16px_rgba(0,0,0,.08)]"
    style="padding-bottom: env(safe-area-inset-bottom);" 
  >
    <ul class="grid grid-cols-5 h-[72px] items-end pb-2">
      <!-- Left 2 -->
      <li v-for="item in items.filter(i => !i.isCenter).slice(0,2)" :key="item.key" class="flex flex-col items-center justify-end">
        <RouterLink :to="item.to" class="flex flex-col items-center justify-end gap-1 w-full py-2">
          <Icon :icon="item.icon" class="h-6 w-6" :class="isActive(item.to) ? 'text-[#0a2f6f]' : 'text-slate-400'" />
          <span class="text-[11px] leading-none" :class="isActive(item.to) ? 'text-[#0a2f6f] font-semibold' : 'text-slate-500'">
            {{ item.label }}
          </span>
        </RouterLink>
      </li>

      <!-- Center BOOK NOW (sedikit naik) -->
      <li class="relative -translate-y-6">
        <RouterLink :to="items.find(i=>i.isCenter)?.to" class="flex flex-col items-center gap-1">
          <div class="grid place-items-center w-14 h-14 rounded-full bg-[#0a2f6f] shadow-lg ring-1 ring-black/5">
            <Icon icon="mdi:gesture-tap-button" class="w-7 h-7 text-white" />
          </div>
          <span class="text-[11px] leading-none text-[#0a2f6f] font-extrabold mt-1">BOOK NOW</span>
        </RouterLink>
      </li>

      <!-- Right 2 -->
      <li v-for="item in items.filter(i => !i.isCenter).slice(2)" :key="item.key" class="flex flex-col items-center justify-end">
        <RouterLink :to="item.to" class="flex flex-col items-center justify-end gap-1 w-full py-2">
          <Icon :icon="item.icon" class="h-6 w-6" :class="isActive(item.to) ? 'text-[#0a2f6f]' : 'text-slate-400'" />
          <span class="text-[11px] leading-none" :class="isActive(item.to) ? 'text-[#0a2f6f] font-semibold' : 'text-slate-500'">
            {{ item.label }}
          </span>
        </RouterLink>
      </li>
    </ul>
  </div>
</nav>

</template>

<style scoped>
:host, nav { -webkit-tap-highlight-color: transparent; }
</style>
