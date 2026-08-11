<template>
  <div class="skill-badge" @mouseenter="glowing = true" @mouseleave="glowing = false">
    <div class="icon-wrapper">
      <i :class="[icon, 'skill-icon', { 'colored': !icon.includes('github') }]" :style="glowing ? glowStyle : {}"></i>
    </div>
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
  filter: 'drop-shadow(0 0 12px rgba(56, 189, 248, 0.8))',
  transform: 'scale(1.15)',
}
</script>

<style scoped>
.skill-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 1rem;
  border-radius: 14px;
  cursor: default;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  min-width: 95px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.skill-badge:hover {
  transform: translateY(-6px);
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(56, 189, 248, 0.4);
  box-shadow: 0 10px 30px -10px rgba(56, 189, 248, 0.3);
}

.icon-wrapper {
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.skill-icon {
  font-size: 2.5rem;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  color: var(--color-text-primary); /* For uncolored icons like GitHub */
}

.skill-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-align: center;
  transition: color 0.3s ease;
}

.skill-badge:hover .skill-name {
  color: var(--color-text-primary);
}
</style>
