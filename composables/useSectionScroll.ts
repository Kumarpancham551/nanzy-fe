export const useSectionScroll = () => {
  const scrollToSection = (id: string, attempt = 0) => {
    const el = document.getElementById(id)

    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else if (attempt < 5) {
      setTimeout(() => scrollToSection(id, attempt + 1), 100) // Retry after short delay
    } else {
      console.warn('Element not found after retries:', id)
    }
  }

  return { scrollToSection }
}
