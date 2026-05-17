<script setup>
import { computed } from 'vue'
import darkLogo from '../assets/logo-light-mode.svg'
import lightLogo from '../assets/logo-dark-mode.svg'
import locationIcon from '../assets/icon-location.svg'
import phoneIcon from '../assets/icon-phone.svg'
import emailIcon from '../assets/icon-email.svg'
import facebookIcon from '../assets/facebook.svg'
import twitterIcon from '../assets/twitter.svg'
import instagramIcon from '../assets/instagram.svg'
import { footerLinks } from '../data/siteContent'

const props = defineProps({
  theme: {
    type: String,
    required: true,
  },
})

const logo = computed(() => (props.theme === 'dark' ? lightLogo : darkLogo))

const socialLinks = [
  { label: 'Facebook', href: '#', icon: facebookIcon },
  { label: 'Twitter', href: '#', icon: twitterIcon },
  { label: 'Instagram', href: '#', icon: instagramIcon },
]
</script>

<template>
  <footer class="px-6 pb-12 pt-14 md:px-10" :style="{ background: 'var(--footer-bg)', color: 'var(--text-main)' }">
    <div class="mx-auto max-w-6xl">
      <div class="mt-10 grid gap-10 md:grid-cols-5">
        <div class="space-y-4">
          <div class="flex items-center gap-4">
            <img :src="phoneIcon" alt="" class="h-4 w-4" />
            <a href="tel:+1663446000" class="footer-link">+1-663-446-000</a>
          </div>
          <div class="flex items-center gap-4">
            <img :src="emailIcon" alt="" class="h-4 w-4" />
            <a href="mailto:example@fylo.com" class="footer-link">example@fylo.com</a>
          </div>
        </div>

        <ul class="space-y-3">
          <li v-for="link in footerLinks.primary" :key="link.label">
            <a :href="link.href" class="footer-link">{{ link.label }}</a>
          </li>
        </ul>

        <ul class="space-y-3">
          <li v-for="link in footerLinks.secondary" :key="link.label">
            <a :href="link.href" class="footer-link">{{ link.label }}</a>
          </li>
        </ul>

        <div class="flex gap-3">
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            class="social-pill"
            :aria-label="social.label"
          >
            <img :src="social.icon" :alt="social.label" class="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
