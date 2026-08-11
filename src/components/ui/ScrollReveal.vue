<template>
  <div ref="el" :class="[computedClass, { 'reveal-hidden': !isVisible }]">
    <slot />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

const props = defineProps({
  animation: {
    type: String,
    default: 'fade-up', // fade-up, fade-in, slide-in-left, slide-in-right, scale-in
  },
  delay: {
    type: Number,
    default: 0,
  },
  threshold: {
    type: Number,
    default: 0.15,
  },
})

const el = ref(null)
const isVisible = ref(false)
let observer = null

const computedClass = computed(() => {
  if (!isVisible.value) return ''
  return `animate-${props.animation}`
})

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            isVisible.value = true
          }, props.delay)
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: props.threshold }
  )

  if (el.value) {
    observer.observe(el.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>
