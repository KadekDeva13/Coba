<script setup>
defineProps({
  main: { type: Object, required: true },
  rewards: { type: Object, required: true },
  rows: { type: Array, default: () => [[], []] },
})
</script>

<template>
  <section class="py-6 md:py-8">
    <div class="mx-auto w-full max-w-[1500px] px-4">
      <div
        class="relative bg-white rounded-none overflow-visible
               px-5 sm:px-8 md:px-10 lg:px-12 pt-12 sm:pt-14 md:pt-16 pb-8 sm:pb-10 md:pb-12"
      >
        <span class="pointer-events-none absolute inset-0 border border-black z-20"></span>
        <span class="pointer-events-none absolute -top-px left-10 h-[1px] w-[160px] bg-white z-20"></span>

        <a :href="main.url" target="_blank" rel="noopener noreferrer"
           class="absolute top-2 z-30 -translate-y-1/2 bg-white">
          <img :src="main.logo" :alt="main.name" class="w-[320px] h-[60px] object-contain" />
        </a>

        <a :href="rewards.url" target="_blank" rel="noopener noreferrer"
           class="absolute right-5 -bottom-10 z-30 -translate-y-1/4 bg-white">
          <img :src="rewards.logo" :alt="rewards.name" class="w-[320px] h-[60px] object-contain" />
        </a>

        <div class="mt-3 space-y-4 sm:space-y-5 md:space-y-6">
          <div
            class="grid justify-items-center items-center
                   gap-x-6 gap-y-2 sm:gap-x-8 sm:gap-y-2 md:gap-x-10 md:gap-y-2
                   grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10"
          >
            <a v-for="b in rows[0]" :key="b.name + '-r1'"
               :href="b.url" target="_blank" rel="noopener noreferrer"
               class="flex items-center justify-center">
              <img
                :src="b.logo" :alt="b.name"
                class="w-[102.24px] h-[85px] object-contain brightness-0
                       hover:opacity-100 hover:grayscale-0 transition"
              />
            </a>
          </div>
          <div
            class="grid justify-items-center items-center
                   gap-x-6 gap-y-2 sm:gap-x-8 sm:gap-y-2 md:gap-x-10 md:gap-y-2
                   grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10"
          >
            <a v-for="b in rows[1]" :key="b.name + '-r2'"
               :href="b.url" target="_blank" rel="noopener noreferrer"
               class="flex items-center justify-center">
              <img
                :src="b.logo" :alt="b.name"
                class="w-[102.24px] h-[85px] object-contain brightness-0
                       hover:opacity-100 hover:grayscale-0 transition"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
