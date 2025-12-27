<template>
  <section id="shop-types" class="section-padding bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          What YOORIX Cloud Shop Can Do
        </h2>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="shopType in shopTypes"
          :key="shopType.title"
          class="glass-card rounded-2xl p-6"
        >
          <div class="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
            <component :is="shopType.icon" class="w-7 h-7 text-white" />
          </div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">{{ shopType.title }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{{ shopType.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  ShoppingBagIcon,
  BuildingOfficeIcon,
  ComputerDesktopIcon,
  WrenchScrewdriverIcon,
  DevicePhoneMobileIcon,
  SparklesIcon,
  Squares2X2Icon,
  ShoppingCartIcon,
  HeartIcon,
  HomeIcon,
  BeakerIcon,
  GiftIcon
} from '@heroicons/vue/24/outline'

const shopTypes = [
  {
    icon: ShoppingBagIcon,
    title: 'B2C Shop',
    description: 'Create a standard online store that sells products directly to end users through the internet.'
  },
  {
    icon: BuildingOfficeIcon,
    title: 'B2B Shop',
    description: 'Selling products and services to businesses can be done through a business-to-business store.'
  },
  {
    icon: ComputerDesktopIcon,
    title: 'Digital Shop',
    description: 'Create a shop that sells digital goods such as software, eBooks, graphics, and more.'
  },
  {
    icon: WrenchScrewdriverIcon,
    title: 'Auto Parts Shop',
    description: 'Become a part of the auto parts business and increase your earnings.'
  },
  {
    icon: DevicePhoneMobileIcon,
    title: 'Electronics Shop',
    description: 'Set up an electronics store to connect gadget lovers with the latest tech products.'
  },
  {
    icon: SparklesIcon,
    title: 'Fashion Shop',
    description: 'Make a fortune by setting up a stylish fashion store that sells the latest fashions on the market.'
  },
  {
    icon: Squares2X2Icon,
    title: 'Handicraft Shop',
    description: 'Make money online by selling handmade products through a dedicated online store.'
  },
  {
    icon: ShoppingCartIcon,
    title: 'Food Shop',
    description: 'Create a store that is appealing to food lovers, offering a variety of delicious delights.'
  },
  {
    icon: ShoppingBagIcon,
    title: 'Grocery Shop',
    description: 'Establish an easily accessible grocery store that offers fresh and healthy food.'
  },
  {
    icon: BeakerIcon,
    title: 'Health Care Shop',
    description: 'Set up a store that offers a variety of health and fitness products for the wellness seeker.'
  },
  {
    icon: GiftIcon,
    title: 'Jewelry Shop',
    description: 'Create a store full of gorgeous jewelry & accessories that appeal to accessory lovers.'
  },
  {
    icon: HomeIcon,
    title: 'Furniture Shop',
    description: 'Build a sophisticated furniture store where furniture enthusiasts can find the perfect piece.'
  }
]
</script>

