<template>
  <div class="section-heading">
    <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
    <h2 class="section-title">
      <span class="gradient-text">{{ title }}</span>
    </h2>
    <div class="section-divider">
      <span class="divider-line"></span>
      <span class="divider-dot"></span>
      <span class="divider-line"></span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: null,
  },
})
</script>

<style scoped>
.section-heading {
  text-align: center;
  margin-bottom: 4rem;
}

.section-subtitle {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--color-accent-primary);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: 0.5rem;
}

.section-title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  line-height: 1.2;
}

.section-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.divider-line {
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-accent-primary));
  border-radius: 1px;
}

.divider-line:last-child {
  background: linear-gradient(90deg, var(--color-accent-primary), transparent);
}

.divider-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-accent-primary);
  box-shadow: 0 0 10px var(--color-accent-primary);
}
</style>
