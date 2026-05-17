<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import FeatureGrid from './components/FeatureGrid.vue'
import ProductivitySection from './components/ProductivitySection.vue'
import TestimonialSection from './components/TestimonialSection.vue'
import FaqSection from './components/FaqSection.vue'
import EarlyAccessCard from './components/EarlyAccessCard.vue'
import SiteFooter from './components/SiteFooter.vue'

const theme = ref('light')

const themeLabel = computed(() => (theme.value === 'dark' ? 'dark' : 'light'))

const applyTheme = (value) => {
  document.documentElement.setAttribute('data-theme', value)
  localStorage.setItem('fylo-theme', value)
}

onMounted(() => {
  const storedTheme = localStorage.getItem('fylo-theme')
  const preferredDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  theme.value = storedTheme || (preferredDark ? 'dark' : 'light')
})

watch(
  theme,
  (value) => {
    applyTheme(value)
  },
  { immediate: true },
)

const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <div class="min-h-screen transition-colors duration-300">
    <SiteHeader :theme="themeLabel" @toggle-theme="toggleTheme" />

    <main>
      <HeroSection :theme="themeLabel" />
      <FeatureGrid />
      <ProductivitySection />
      <FaqSection />
      <TestimonialSection />
      <EarlyAccessCard />
    </main>

    <SiteFooter :theme="themeLabel" />
  </div>
</template>
