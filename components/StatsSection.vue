<template>
  <section class="section-padding bg-gradient-to-br from-purple-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          You Can Conquer the World of eCommerce!
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Reach more customers, grow faster, and own your success.
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="stat in stats"
          :key="stat.value"
          class="glass-card rounded-2xl p-6 text-center"
        >
          <div class="text-3xl md:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-3">{{ stat.value }}</div>
          <div class="text-base font-semibold text-gray-900 dark:text-white mb-2">{{ stat.label }}</div>
          <p class="text-gray-600 dark:text-gray-300 text-xs leading-relaxed">{{ stat.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const stats = [
  {
    value: '$7.9 Trillion+',
    label: 'Total eCommerce market by 2027',
    description: 'The global eCommerce industry is projected to reach a staggering value, showcasing significant growth potential.'
  },
  {
    value: '52%',
    label: 'Shop Internationally',
    description: 'Over half of online shoppers make purchases from international sellers, indicating a global marketplace trend.'
  },
  {
    value: '34%',
    label: 'Weekly online shoppers',
    description: 'More than a third of consumers make online purchases at least once every week, demonstrating a high frequency of eCommerce activity.'
  },
  {
    value: '60%',
    label: 'Prefer mobile-friendly sites',
    description: 'The majority of online shoppers favor websites optimized for mobile devices, highlighting the importance of responsive design.'
  }
]
</script>

