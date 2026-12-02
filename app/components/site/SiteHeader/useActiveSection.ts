import { onBeforeUnmount, onMounted, readonly, shallowRef, watch } from 'vue'

const sectionIds = ['work', 'about', 'experience', 'contact'] as const
type SectionId = (typeof sectionIds)[number]

export function useActiveSection() {
  const route = useRoute()
  const activeSection = shallowRef<SectionId>()
  let frame = 0

  function updateActiveSection() {
    frame = 0
    const threshold = window.innerHeight / 2
    const atPageEnd = window.scrollY > 0
      && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
    let nextSection: SectionId | undefined

    for (const id of sectionIds) {
      const section = document.getElementById(id)
      if (section && (atPageEnd || section.getBoundingClientRect().top <= threshold)) {
        nextSection = id
      }
    }

    activeSection.value = nextSection
  }

  function scheduleUpdate() {
    if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
  }

  onMounted(() => {
    updateActiveSection()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })
  })

  watch(() => route.path, scheduleUpdate, { flush: 'post' })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', scheduleUpdate)
    window.removeEventListener('resize', scheduleUpdate)
    if (frame) window.cancelAnimationFrame(frame)
  })

  return { activeSection: readonly(activeSection) }
}
