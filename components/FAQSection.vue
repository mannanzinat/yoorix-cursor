<template>
  <section id="faq" class="section-padding bg-white dark:bg-gray-900">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Questions You Might Have
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Let us help you understand everything about our service. Let's discuss how we can tailor our marketing expertise to your shop's needs.
        </p>
      </div>
      
      <div class="space-y-3">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          class="glass-card rounded-xl overflow-hidden"
        >
          <button
            @click="toggleFAQ(index)"
            class="w-full px-5 py-4 text-left flex items-center justify-between transition-colors"
          >
            <span class="font-semibold text-gray-900 dark:text-white text-base">{{ faq.question }}</span>
            <svg
              :class="['w-5 h-5 text-purple-600 dark:text-purple-400 transition-transform duration-300', openIndex === index ? 'rotate-180' : '']"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div
            v-show="openIndex === index"
            class="px-5 pb-4 text-gray-600 dark:text-gray-300 leading-relaxed text-sm"
          >
            {{ faq.answer }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const openIndex = ref(null)

const toggleFAQ = (index) => {
  openIndex.value = openIndex.value === index ? null : index
}

const faqs = [
  {
    question: 'What is YOORIX Cloud Shop?',
    answer: 'YOORIX Cloud Shop is a complete eCommerce solution that allows you to build and manage your online store without any coding knowledge. It provides everything you need to sell products online, including storefront customization, payment processing, inventory management, and analytics.'
  },
  {
    question: 'Do I need coding skills to use YOORIX Cloud Shop?',
    answer: 'No, you don\'t need any coding skills. YOORIX Cloud Shop features a drag-and-drop store builder that makes it easy to create and customize your store. Everything is designed to be user-friendly and intuitive.'
  },
  {
    question: 'Is YOORIX Cloud Shop suitable for selling internationally?',
    answer: 'Yes, absolutely! YOORIX Cloud Shop supports multi-currency transactions, multi-language stores, and international shipping profiles. You can reach customers across the globe with ease.'
  },
  {
    question: 'What kind of support does YOORIX Cloud Shop provide?',
    answer: 'We offer 24/7 expert support from our team of eCommerce specialists. You can reach us via email, live chat, or through our support portal. We also provide comprehensive documentation and video tutorials.'
  },
  {
    question: 'Is YOORIX Cloud Shop secure for processing payments?',
    answer: 'Yes, YOORIX Cloud Shop is PCI-compliant and uses industry-standard encryption to protect all payment transactions. We integrate with trusted payment gateways like Stripe, PayPal, and others to ensure secure payment processing.'
  },
  {
    question: 'Can I sell both physical and digital products?',
    answer: 'Yes, you can sell physical products, digital downloads, and services all from the same store. YOORIX Cloud Shop supports all product types and provides appropriate delivery mechanisms for each.'
  }
]
</script>

