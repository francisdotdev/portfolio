<template>
  <section id="stack" class="section">
    <ScrollReveal>
      <SectionHeading title="Tech Stack" subtitle="My Toolkit" />
    </ScrollReveal>

    <div class="stack-categories">
      <ScrollReveal
        v-for="(cat, i) in techStack"
        :key="cat.category"
        :delay="i * 100"
        animation="fade-up"
      >
        <div class="stack-category">
          <h3 class="category-title">{{ cat.category }}</h3>
          <div class="skills-grid">
            <SkillBadge
              v-for="skill in cat.skills"
              :key="skill.name"
              :name="skill.name"
              :icon="skill.icon"
            />
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { techStack } from '@/data/portfolio.js'
import SectionHeading from './ui/SectionHeading.vue'
import ScrollReveal from './ui/ScrollReveal.vue'
import SkillBadge from './ui/SkillBadge.vue'
</script>

<style scoped>
.stack-categories {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.stack-category {
  padding: 2rem;
  border-radius: 16px;
  background: var(--color-bg-glass);
  backdrop-filter: blur(10px);
  border: 1px solid var(--color-border-subtle);
  transition: all 0.3s ease;
}

.stack-category:hover {
  border-color: var(--color-border-accent);
  box-shadow: 0 8px 32px rgba(56, 189, 248, 0.06);
}

.category-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-accent-primary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 1.25rem;
  font-family: var(--font-mono);
}

.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (max-width: 768px) {
  .stack-categories {
    grid-template-columns: 1fr;
  }
}
</style>
