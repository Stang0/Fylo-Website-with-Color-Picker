<script setup>
import { computed } from 'vue'
import introIllustration from '../assets/illustration-intro.png'
import darkCurvy from '../assets/bg-curvy-dark-mode.svg'
import lightCurvy from '../assets/bg-curvy-light-mode.svg'

const props = defineProps({
  theme: {
    type: String,
    required: true,
  },
})

const curvyBackground = computed(() => (props.theme === 'dark' ? darkCurvy : lightCurvy))
</script>

<template>
  <section class="relative overflow-hidden px-6 pt-10 md:px-10 md:pt-14">
    <div class="absolute inset-x-0 bottom-0 h-48 md:h-72">
      <img :src="curvyBackground" alt="" class="h-full w-full object-cover object-top" />
    </div>

    <div class="relative mx-auto flex max-w-6xl flex-col items-center text-center">
      <img
        :src="introIllustration"
        alt="Illustration showing secure file storage and collaboration"
        class="relative z-10 w-full max-w-sm md:max-w-2xl"
      />

      <div class="relative z-10 mt-10 max-w-3xl">
        <h1 class="text-balance text-3xl font-bold leading-tight md:text-5xl md:leading-tight">
          All your files in one secure location, accessible anywhere.
        </h1>
        <p class="mx-auto mt-6 max-w-2xl text-base leading-7 md:text-lg" :style="{ color: 'var(--text-soft)' }">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo distinctio doloribus laborum, reiciendis, aut temporibus quis dicta enim nam fuga possimus delectus ipsum reprehenderit inventore porro quas molestias? Alias, ad?
        </p>

        <div class="mt-8 flex flex-col items-center justify-center gap-4">
          <a href="#early-access" class="primary-button">Get Started</a>
        </div>
      </div>
    </div>
  </section>
</template>
