<script setup>
import { features } from '../data/siteContent'
</script>

<template>
  <section id="features" class="px-6 py-16 md:px-10 md:py-24 " >
    <div class="mx-auto max-w-5xl">
      <div class="grid gap-6 md:grid-cols-2">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="surface-card px-8 py-10 text-center"
        >
          <img :src="feature.icon" :alt="feature.title" class="h-20 w-auto" />
          <h3 class="mt-7 text-xl font-semibold">{{ feature.title }}</h3>
          <p class="mt-4 max-w-sm text-sm leading-7" :style="{ color: 'var(--text-soft)' }">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
