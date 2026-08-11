<template>
  <div class="skill-badge glass glass-hover" @mouseenter="glowing = true" @mouseleave="glowing = false">
    <i :class="[icon, 'skill-icon']" :style="glowing ? glowStyle : {}"></i>
    <span class="skill-name">{{ name }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  name: { type: String, required: true },
  icon: { type: String, required: true },
})

const glowing = ref(false)

const glowStyle = {
  filter: 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.6))',
}
</script>

<style scoped>
.skill-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.625rem;
  padding: 1.25rem 1rem;
  border-radius: 12px;
  cursor: default;
  transition: all 0.3s ease;
  min-width: 90px;
}

.skill-badge:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(56, 189, 248, 0.1);
}

.skill-icon {
  font-size: 2.25rem;
  color: var(--color-text-secondary);
  transition: all 0.3s ease;
}

.skill-badge:hover .skill-icon {
  color: var(--color-accent-primary);
}

.skill-name {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  text-align: center;
  transition: color 0.3s ease;
}

.skill-badge:hover .skill-name {
  color: var(--color-text-primary);
}
</style>
