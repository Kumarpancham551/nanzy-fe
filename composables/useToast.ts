// composables/useToast.js
import { ref } from 'vue'

// Move these outside the function to make them shared across all instances
const isOpen = ref(false)
const toastConfig = ref({
  type: 'info',
  title: '',
  subtitle: '',
  timeout: 3000,
  position: 'top-right'
})

export const useToast = () => {
  const showToast = (config) => {
    toastConfig.value = {
      ...toastConfig.value,
      ...config
    }
    isOpen.value = true

    if (toastConfig.value.timeout) {
      setTimeout(() => {
        isOpen.value = false
      }, toastConfig.value.timeout)
    }
  }

  const hideToast = () => {
    isOpen.value = false
  }

  return {
    isOpen,
    toastConfig,
    showToast,
    hideToast
  }
}