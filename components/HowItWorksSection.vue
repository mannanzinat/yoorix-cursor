<template>
  <section class="section-padding bg-gradient-to-br from-purple-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-10">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            From Idea to Store in Just Minutes
          </h2>
          <p class="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            It takes just 3 easy steps to get started selling with YOORIX Cloud Shop.
          </p>
        </div>
        <div class="glass-strong rounded-2xl p-6">
          <div class="glass-card rounded-xl p-5 text-center">
            <div class="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">3 Steps</div>
            <div class="text-sm text-gray-600 dark:text-gray-300">To Launch Your Store</div>
          </div>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="(step, index) in steps"
          :key="step.title"
          class="glass-card rounded-2xl p-6"
        >
          <div class="w-10 h-10 bg-purple-600 text-white rounded-xl flex items-center justify-center font-bold text-lg mb-4">
            {{ index + 1 }}
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ step.title }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{{ step.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    title: 'Easy Sign Up',
    description: 'Create your account and choose a plan that fits your needs.'
  },
  {
    title: 'Customize Your Store',
    description: 'Pick a theme or start with the default theme, add your products, and personalize your design – all with drag & drop.'
  },
  {
    title: 'Go Live & Sell',
    description: 'Start reaching customers around the world with your fully responsive store.'
  }
]
</script>

