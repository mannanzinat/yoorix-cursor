<template>
  <section id="features" class="section-padding bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Reimagine What's Possible
        </h2>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div
          v-for="feature in mainFeatures"
          :key="feature.title"
          class="glass-card rounded-2xl p-6"
        >
          <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
            <component :is="feature.icon" class="w-6 h-6 text-white" />
          </div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">{{ feature.title }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>
      
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          What Sets YOORIX Cloud Shop Apart?
        </h2>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="feature in allFeatures"
          :key="feature.title"
          class="glass-card rounded-2xl p-6"
        >
          <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
            <component :is="feature.icon" class="w-6 h-6 text-white" />
          </div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">{{ feature.title }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  BoltIcon, 
  Squares2X2Icon, 
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  CreditCardIcon,
  SparklesIcon,
  RocketLaunchIcon,
  CubeIcon,
  ChartBarIcon,
  GlobeAmericasIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon
} from '@heroicons/vue/24/outline'

const mainFeatures = [
  {
    icon: BoltIcon,
    title: 'Launch in an Instant',
    description: 'Launch your store in minutes; no coding is required'
  },
  {
    icon: Squares2X2Icon,
    title: 'Build Your Masterpiece',
    description: 'Stunning themes that adapt to your vision'
  },
  {
    icon: CreditCardIcon,
    title: 'Fast & Secure Payments',
    description: 'Accept payments from customers worldwide'
  },
  {
    icon: DevicePhoneMobileIcon,
    title: 'Rule Every Screen',
    description: 'Responsive designs that captivate on any device'
  },
  {
    icon: GlobeAltIcon,
    title: 'Reach New Heights',
    description: 'Seamless global selling and multi-currency support'
  },
  {
    icon: GlobeAmericasIcon,
    title: 'Sell Anywhere',
    description: 'Reach customers across the globe with multi-language support'
  }
]

const allFeatures = [
  {
    icon: CubeIcon,
    title: 'All-Inclusive Platform',
    description: 'Everything you need in one place – no juggling multiple plugins or services.'
  },
  {
    icon: Squares2X2Icon,
    title: 'Drag & Drop Store Builder',
    description: 'Design your store exactly how you envision it – No Code, No Hassle – Just Results'
  },
  {
    icon: GlobeAltIcon,
    title: 'Sell Anything, Anywhere',
    description: 'From physical products to digital downloads, sell to customers across the globe.'
  },
  {
    icon: DevicePhoneMobileIcon,
    title: 'Mobile-Ready from Day One',
    description: 'You can create a store that looks great on every device – without any effort on your part.'
  },
  {
    icon: CreditCardIcon,
    title: 'One-Click Payments',
    description: 'With pre-integrated global payment gateways, you will be able to accept payments instantly.'
  },
  {
    icon: SparklesIcon,
    title: 'Continuous Innovation',
    description: 'Regular updates and new features to keep you ahead of the competition.'
  },
  {
    icon: RocketLaunchIcon,
    title: 'Performance Optimized',
    description: 'High-speed loading speeds to keep your customers engaged.'
  },
  {
    icon: CubeIcon,
    title: 'Custom Shipping Profile',
    description: 'Domestic and international shipping profiles can be assigned different transit times and costs. It simplifies shipping management.'
  },
  {
    icon: Squares2X2Icon,
    title: 'Stunning Themes',
    description: 'Choose from beautifully crafted pre-made themes that are fully customizable.'
  },
  {
    icon: ChartBarIcon,
    title: 'Real-Time Analytics',
    description: 'Track performance and growth with instant insights into your store activity.'
  },
  {
    icon: GlobeAmericasIcon,
    title: 'Sell Without Boundaries',
    description: 'Physical goods, digital wonders, or services – if you can dream it, you can sell it.'
  },
  {
    icon: ShieldCheckIcon,
    title: '24/7 Expert Support',
    description: 'Access to our team of eCommerce specialists, whenever you need them.'
  },
  {
    icon: WrenchScrewdriverIcon,
    title: 'Unmatched Flexibility',
    description: 'Customize every aspect of your store to match your unique brand.'
  }
]
</script>
