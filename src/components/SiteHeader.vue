<script setup>
import { computed } from 'vue'
import darkLogo from '../assets/logo-light-mode.svg'
import lightLogo from '../assets/logo-dark-mode.svg'
import { navLinks } from '../data/siteContent'

const props = defineProps({
  theme: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['toggle-theme'])

const logo = computed(() => (props.theme === 'dark' ? lightLogo : darkLogo))
</script>

<template>
  <header class="px-6 pt-8 md:px-10 md:pt-10">
    <nav class="mx-auto flex max-w-6xl items-center justify-between gap-6">
      <a href="#" class="shrink-0">
        <img :src="logo" alt="Fylo" class="h-9 w-auto md:h-11" />
      </a>

      <div class="flex items-center gap-3 md:gap-6">
        <a
          v-for="link in navLinks"
          :key="link.label"
          :href="link.href"
          class="text-sm font-medium transition hover:opacity-80"
          :style="{ color: 'var(--text-soft)' }"
        >
          {{ link.label }}
        </a>

        <button
          type="button"
          class="flex items-center gap-3 rounded-full px-3 py-2 text-sm"
          :style="{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--text-main)' }"
          :aria-pressed="theme === 'dark'"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="emit('toggle-theme')"
        >
          <span class="font-semibold">{{ theme === 'dark' ? 'Dark' : 'Light' }}</span>
          <span class="flex h-6 w-11 items-center rounded-full px-1" :style="{ background: 'var(--surface-soft)' }">
            <span
              :class="theme === 'dark' ? 'translate-x-5' : 'translate-x-0'"
              class="h-4 w-4 rounded-full transition"
              :style="{ background: 'var(--accent)' }"
            />
          </span>
        </button>
      </div>
    </nav>
  </header>
</template>
