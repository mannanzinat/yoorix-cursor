<template>
  <Transition name="modal">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4"
      @click.self="closeModal"
    >
      <div class="absolute inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm" @click="closeModal"></div>
      
      <div class="relative w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
        <div class="grid grid-cols-1 md:grid-cols-2">
          <div class="relative bg-gradient-to-br from-blue-100 via-purple-100 to-purple-200 dark:from-purple-900 dark:via-purple-800 dark:to-blue-900 p-8 md:p-12 flex items-center justify-center overflow-hidden">
            <div class="absolute top-0 right-0 w-64 h-64 bg-purple-300/30 dark:bg-purple-600/20 rounded-full blur-3xl"></div>
            <div class="absolute bottom-0 left-0 w-48 h-48 bg-blue-300/30 dark:bg-blue-600/20 rounded-full blur-3xl"></div>
            
            <div class="relative z-10 space-y-6">
              <div class="relative">
                <div class="glass-card rounded-2xl p-4 w-48">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      JD
                    </div>
                    <div class="flex-1">
                      <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                      <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
                <div class="absolute -bottom-2 -left-2 w-4 h-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md transform rotate-45"></div>
              </div>
              
              <div class="relative ml-8">
                <div class="glass-card rounded-2xl p-4 w-48">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      SM
                    </div>
                    <div class="flex-1">
                      <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
                      <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
                <div class="absolute -bottom-2 -left-2 w-4 h-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md transform rotate-45"></div>
              </div>
            </div>
          </div>
          
          <div class="relative bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 dark:from-gray-950 dark:via-purple-950 dark:to-gray-950 p-8 md:p-12 flex flex-col justify-center">
            <button
              @click="closeModal"
              class="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-black/30 hover:bg-black/50 rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div class="pr-8">
              <h2 class="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                Still unsure if YOORIX is the right fit for your business?
              </h2>
              <p class="text-gray-300 dark:text-gray-400 mb-6 leading-relaxed">
                Schedule a 1:1 call with our product experts and get personalized guidance, feature insights, and proven strategies to build your marketplace.
              </p>
              <a
                href="#contact"
                @click="closeModal"
                class="inline-flex items-center justify-center bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Book a Meeting for Free
                <svg class="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const isOpen = ref(props.show)

watch(() => props.show, (newVal) => {
  isOpen.value = newVal
})

const closeModal = () => {
  isOpen.value = false
  emit('close')
  if (process.client) {
    sessionStorage.setItem('promoModalClosed', 'true')
  }
}

let escapeHandler = null

onMounted(() => {
  if (process.client) {
    escapeHandler = (e) => {
      if (e.key === 'Escape' && isOpen.value) {
        closeModal()
      }
    }
    window.addEventListener('keydown', escapeHandler)
  }
})

onUnmounted(() => {
  if (process.client && escapeHandler) {
    window.removeEventListener('keydown', escapeHandler)
  }
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .glass-card,
.modal-leave-active .glass-card {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.modal-enter-from .glass-card,
.modal-leave-to .glass-card {
  transform: scale(0.9);
  opacity: 0;
}
</style>
