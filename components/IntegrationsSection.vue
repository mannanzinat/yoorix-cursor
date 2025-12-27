<template>
  <section id="integrations" class="section-padding bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Seamless
          <span class="text-purple-600 dark:text-purple-400">Integrations</span>
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Connect with the tools and platforms you already use. We integrate with 100+ popular services.
        </p>
      </div>
      
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
        <div
          v-for="integration in integrations"
          :key="integration.name"
          class="glass-card rounded-xl p-4 flex items-center justify-center"
        >
          <div class="text-center">
            <div class="w-14 h-14 bg-gradient-to-br from-purple-100/80 to-purple-200/80 dark:from-purple-900/80 dark:to-purple-800/80 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-2">
              <span class="text-xl font-bold text-purple-600 dark:text-purple-400">{{ integration.initial }}</span>
            </div>
            <div class="text-xs font-semibold text-gray-700 dark:text-gray-300">{{ integration.name }}</div>
          </div>
        </div>
      </div>
      
      <div class="text-center mt-8">
        <p class="text-gray-600 dark:text-gray-400 mb-3 text-sm">And 90+ more integrations available</p>
        <button class="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold text-sm">
          View All Integrations →
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
const integrations = [
  { name: 'Stripe', initial: 'S' },
  { name: 'PayPal', initial: 'P' },
  { name: 'Shopify', initial: 'S' },
  { name: 'WooCommerce', initial: 'W' },
  { name: 'Magento', initial: 'M' },
  { name: 'BigCommerce', initial: 'B' },
  { name: 'Amazon', initial: 'A' },
  { name: 'eBay', initial: 'E' },
  { name: 'Square', initial: 'S' },
  { name: 'QuickBooks', initial: 'Q' },
  { name: 'Mailchimp', initial: 'M' },
  { name: 'Zapier', initial: 'Z' }
]
</script>

