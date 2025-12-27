<template>
  <section class="relative pt-20 pb-12 md:pt-24 md:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div class="absolute top-0 right-0 w-96 h-96 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
    <div class="absolute bottom-0 left-0 w-96 h-96 bg-purple-300 dark:bg-purple-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
    
    <div class="relative max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <div class="inline-block glass-card text-purple-700 dark:text-purple-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            YOORIX Cloud Shop
          </div>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            Simplifying the eCommerce Journey for All
          </h1>
          <p class="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            Your Complete eCommerce Solution to Sell Anything, Anywhere. Build Your Own Store in Minutes!
          </p>
          
          <div class="flex flex-col sm:flex-row items-start gap-3 mb-4">
            <a href="#pricing" class="btn-primary text-base px-6 py-2.5 inline-flex items-center">
              Start a 14-day free trial
              <svg class="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
          
          <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <svg class="w-4 h-4 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span class="text-sm">No credit card required</span>
          </div>
        </div>
        
        <div class="relative">
          <div class="glass-strong rounded-2xl p-6 md:p-8">
            <div class="grid grid-cols-2 gap-4">
              <div class="glass-card rounded-xl p-4 text-center">
                <div class="text-2xl md:text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">99.9%</div>
                <div class="text-xs text-gray-600 dark:text-gray-400">Uptime</div>
              </div>
              <div class="glass-card rounded-xl p-4 text-center">
                <div class="text-2xl md:text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">10K+</div>
                <div class="text-xs text-gray-600 dark:text-gray-400">Active Stores</div>
              </div>
              <div class="glass-card rounded-xl p-4 text-center col-span-2">
                <div class="text-2xl md:text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">$2B+</div>
                <div class="text-xs text-gray-600 dark:text-gray-400">Processed Annually</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes blob {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}
</style>

