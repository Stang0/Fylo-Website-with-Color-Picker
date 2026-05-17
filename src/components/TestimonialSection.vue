<script setup>
import quoteIcon from '../assets/bg-quotes.png'
import { testimonials } from '../data/siteContent'
</script>

<template>
  <section id="testimonials" class="px-6 py-16 md:px-10 md:py-24">
    <div class="mx-auto max-w-6xl">
      <div class="mb-10 text-center">
        <h2 class="mt-4 text-3xl font-bold md:text-4xl">Trusted by teams who share a lot</h2>
      </div>

      <div class="relative grid gap-6 md:grid-cols-3">
        <img
          :src="quoteIcon"
          alt=""
          class="absolute -top-8 left-3 h-8 w-auto md:-top-9 md:left-4"
        />

        <article
          v-for="person in testimonials"
          :key="person.name"
          class="surface-card relative z-10 px-7 py-8"
        >
          <p class="text-sm leading-7" :style="{ color: 'var(--text-soft)' }">{{ person.quote }}</p>

          <div class="mt-6 flex items-center gap-4">
            <img :src="person.avatar" :alt="person.name" class="h-11 w-11 rounded-full object-cover" />
            <div>
              <h3 class="text-sm font-semibold">{{ person.name }}</h3>
              <p class="text-xs uppercase" :style="{ color: 'var(--text-muted)' }">
                {{ person.role }}
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
