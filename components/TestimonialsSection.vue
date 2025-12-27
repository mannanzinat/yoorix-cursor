<template>
  <section class="section-padding bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Real Talk from Real Users
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          It's not just what we say, but what others like you are saying about us
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div
          v-for="testimonial in testimonials"
          :key="testimonial.name"
          class="glass-card rounded-2xl p-6"
        >
          <div class="flex items-center mb-3">
            <div class="flex text-yellow-400 dark:text-yellow-500">
              <svg v-for="i in 5" :key="i" class="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            </div>
          </div>
          <p class="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed italic text-sm">"{{ testimonial.quote }}"</p>
          <div class="flex items-center">
            <div class="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
              {{ testimonial.initials }}
            </div>
            <div>
              <div class="font-semibold text-gray-900 dark:text-white text-sm">{{ testimonial.name }}</div>
              <div class="text-xs text-gray-600 dark:text-gray-400">{{ testimonial.role }}</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="text-center">
        <a href="#pricing" class="btn-primary text-lg px-8 py-4 inline-block">
          YOORIX for Winners!
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    name: 'Denver Wilcox',
    initials: 'DW',
    role: 'Store Owner',
    quote: 'My review is related to online assistance I received from the YOORIX team. They were very helpful and showed patience and a willingness to help, which was great.'
  },
  {
    name: 'Paul Martinez',
    initials: 'PM',
    role: 'Entrepreneur',
    quote: 'YOORIX made choosing software easy with its intuitive platform and clear product descriptions, perfect for returning clients like me.'
  },
  {
    name: 'Sarah Chen',
    initials: 'SC',
    role: 'Business Owner',
    quote: 'Your money is worth for their products. Perfect support and they help me to solve my issues fast.'
  }
]
</script>

