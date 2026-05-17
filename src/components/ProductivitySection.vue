<script setup>
import stayProductiveImage from '../assets/illustration-stay-productive.png'
import arrowIcon from '../assets/icon-arrow.svg'
</script>

<template>
  <section class="px-6 py-10 md:px-10 md:py-20">
    <div class="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
      <img
        :src="stayProductiveImage"
        alt="Illustration of people collaborating while reviewing files"
        class="w-full"
      />

      <div>
        <h2 class="mt-4 text-3xl font-bold leading-tight md:text-4xl">
          Stay productive, wherever you are
        </h2>
        <div class="mt-6 space-y-5" :style="{ color: 'var(--text-soft)' }">
          <p>
            Never let location be an issue when accessing your files. Fylo has you covered for all
            your file storage needs.
          </p>
          <p>
            Securely share files and folders with friends, family, and colleagues for live
            collaboration. No email attachments required.
          </p>
        </div>

        <a href="#early-access" class="mt-8 inline-flex items-center gap-3 border-b pb-2 transition hover:gap-4" :style="{ borderColor: 'var(--accent)', color: 'var(--accent)' }">
          <span>See how Fylo works</span>
          <img :src="arrowIcon" alt="" class="h-4 w-4" />
        </a>
      </div>
    </div>
  </section>
</template>
