<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
    <TheHeader />
    <main>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />
      <ShopTypesSection />
      <IntegrationsSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <CTASection />
    </main>
    <TheFooter />
    <PromotionModal :show="showModal" @close="closeModal" />
  </div>
</template>

<script setup>
const { showModal, closeModal } = usePromoModal()

useHead({
  title: 'YOORIX - eCommerce SaaS Platform',
  meta: [
    { name: 'description', content: 'Transform your eCommerce business with YOORIX. Automate sales, manage inventory, and boost revenue with our powerful SaaS platform.' }
  ]
})
</script>

