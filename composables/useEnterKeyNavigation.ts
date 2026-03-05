export const useEnterKeyNavigation = (
  nextFn: () => void,
  isFormValid: Ref<boolean>
) => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && isFormValid.value) {
      e.preventDefault()
      nextFn()
    }
  }

  onMounted(() => window.addEventListener('keydown', handleKeyDown))
  onUnmounted(() => window.removeEventListener('keydown', handleKeyDown))
}
