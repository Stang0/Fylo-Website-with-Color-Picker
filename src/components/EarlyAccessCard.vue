<template>
  <section id="early-access" class="px-6 pb-20 pt-8 md:px-10 md:pb-24">
    <div class="mx-auto max-w-4xl">
      <div class="surface-card px-6 py-10 text-center md:px-12 md:py-12">
        <h2 class="mt-4 text-3xl font-bold md:text-4xl">Get Early Access</h2>
        <p class="mx-auto mt-5 max-w-2xl" :style="{ color: 'var(--text-soft)' }">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus quasi dignissimos reiciendis velit, labore vero cum recusandae, similique non atque fuga debitis culpa ipsum ipsam itaque voluptatum deserunt facere dolorum?
        </p>

        <form class="mt-8 flex flex-col gap-4 md:flex-row" @submit.prevent>
          <label class="sr-only" for="email">Email address</label>
          <input
            id="email"
            type="email"
            class="input-field"
            placeholder="email@example.com"
          />
          <button
            type="submit"
            class="primary-button"
          >
            Get Started For Free
          </button>
        </form>
      </div>
    </div>
  </section>
</template>
