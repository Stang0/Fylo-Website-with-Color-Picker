<script setup>
import { ref } from 'vue'

const faqs = [
  {
    question: 'How does Fylo support different screen sizes?',
    answer:
      'The interface is built mobile-first with responsive Tailwind utilities, then expanded for tablet and desktop layouts using breakpoint-based spacing, grids, and typography.',
  },
  {
    question: 'How do I switch between light mode and dark mode?',
    answer:
      'Use the toggle in the header. The current preference is saved locally, and the layout updates shared colors, cards, buttons, and text contrast automatically.',
  },
  {
    question: 'Can I collaborate on files in real time?',
    answer:
      'Yes. Fylo is designed around quick sharing and live collaboration so your team can review assets, comment, and stay aligned from anywhere.',
  },
  {
    question: 'Is the FAQ section accessible?',
    answer:
      'Each item uses a keyboard-friendly button with aria-expanded and aria-controls so screen readers and keyboard users can understand and operate the accordion.',
  },
]

const openIndex = ref(0)

const toggleItem = (index) => {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section id="faq" class="px-6 py-16 md:px-10 md:py-24">
    <div class="mx-auto max-w-4xl">
      <div class="mb-10 text-center">
        <h2 class="mt-4 text-3xl font-bold md:text-4xl">Answers to the most common questions</h2>
      </div>

      <div class="space-y-4">
        <article
          v-for="(faq, index) in faqs"
          :key="faq.question"
          class="surface-card overflow-hidden"
        >
          <h3>
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              :aria-expanded="openIndex === index"
              :aria-controls="`faq-panel-${index}`"
              @click="toggleItem(index)"
            >
              <span class="text-base font-semibold md:text-lg">{{ faq.question }}</span>
              <span
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xl transition"
                :style="{ background: 'var(--accent-soft)', color: 'var(--accent-strong)' }"
                :class="{ 'rotate-45': openIndex === index }"
              >
                +
              </span>
            </button>
          </h3>

          <div v-show="openIndex === index" :id="`faq-panel-${index}`" class="px-6 pb-6">
            <p class="text-sm leading-7 md:text-base" :style="{ color: 'var(--text-soft)' }">
              {{ faq.answer }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
