export const usePromoModal = () => {
  const showModal = ref(false)
  
  const openModal = () => {
    showModal.value = true
  }
  
  const closeModal = () => {
    showModal.value = false
  }
  
  // Show modal after delay or on scroll
  if (process.client) {
    // Check if modal was already closed in this session
    const wasClosed = sessionStorage.getItem('promoModalClosed')
    
    if (!wasClosed) {
      // Show modal after 3 seconds
      setTimeout(() => {
        if (!sessionStorage.getItem('promoModalClosed')) {
          showModal.value = true
        }
      }, 3000)
      
      // Or show on scroll (after 50% scroll)
      let scrollTriggered = false
      const handleScroll = () => {
        if (scrollTriggered || sessionStorage.getItem('promoModalClosed')) return
        
        const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        
        if (scrollPercent > 50) {
          scrollTriggered = true
          showModal.value = true
          window.removeEventListener('scroll', handleScroll)
        }
      }
      
      window.addEventListener('scroll', handleScroll, { passive: true })
    }
  }
  
  return {
    showModal,
    openModal,
    closeModal
  }
}

