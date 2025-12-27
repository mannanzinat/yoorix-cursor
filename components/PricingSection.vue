<template>
  <section id="pricing" class="section-padding bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Flexible Pricing Plans for Every Entrepreneur
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Whether you're just starting or ready to scale, we've got a plan for you.
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div
          v-for="plan in plans"
          :key="plan.name"
          :class="[
            'glass-card rounded-2xl p-6 transition-all duration-300',
            plan.popular
              ? 'ring-2 ring-purple-500/50 scale-105 md:scale-110'
              : ''
          ]"
        >
          <div v-if="plan.popular" class="mb-3">
            <span class="inline-block bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Most Popular
            </span>
          </div>
          
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-1">{{ plan.name }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-300 mb-4">{{ plan.description }}</p>
          
          <div class="mb-6">
            <div class="flex items-baseline">
              <span class="text-4xl font-bold text-gray-900 dark:text-white">${{ plan.price }}</span>
              <span class="text-gray-600 dark:text-gray-400 ml-2 text-sm">/month</span>
            </div>
          </div>
          
          <ul class="space-y-2.5 mb-6">
            <li
              v-for="feature in plan.features"
              :key="feature"
              class="flex items-start text-sm"
            >
              <svg class="w-5 h-5 text-purple-600 dark:text-purple-400 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span class="text-gray-700 dark:text-gray-300">{{ feature }}</span>
            </li>
          </ul>
          
          <button
            :class="[
              'w-full py-2.5 px-6 rounded-xl font-semibold transition-all duration-300 text-sm',
              plan.popular
                ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-100/80 dark:bg-gray-700/80 backdrop-blur-sm hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
            ]"
          >
            {{ plan.popular ? 'Start Free Trial' : 'Get Started' }}
          </button>
        </div>
      </div>
      
      <div class="text-center mt-8">
        <p class="text-gray-600 dark:text-gray-400 mb-2">* No Credit Card Required</p>
        <p class="text-gray-600 dark:text-gray-400 mb-4">Need a custom solution?</p>
        <a href="#contact" class="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold">
          Contact Sales →
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
const plans = [
  {
    name: 'Basic',
    description: 'Perfect for new entrepreneurs.',
    price: '29',
    popular: false,
    features: [
      'Up to 500 products',
      'Basic storefront customization',
      'Email support',
      'Payment gateway integration',
      'Basic analytics',
      'Mobile-responsive themes',
      'SSL certificate included',
      '14-day free trial'
    ]
  },
  {
    name: 'Professional',
    description: 'For growing businesses',
    price: '99',
    popular: true,
    features: [
      'Unlimited products',
      'Advanced store builder',
      'Priority support',
      'Multiple payment gateways',
      'Advanced analytics & reporting',
      'Custom domain',
      'Multi-currency support',
      'Abandoned cart recovery',
      'Email marketing tools',
      '14-day free trial'
    ]
  },
  {
    name: 'Enterprise',
    description: 'For large-scale operations',
    price: '299',
    popular: false,
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'Custom integrations',
      'Advanced API access',
      'White-label options',
      'Multi-store management',
      'Custom reporting',
      'SLA guarantee',
      '24/7 phone support',
      '14-day free trial'
    ]
  }
]
</script>

