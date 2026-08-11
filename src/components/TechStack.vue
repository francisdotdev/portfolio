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
  gap: 2.5rem;
}

.stack-category {
  position: relative;
  padding: 2.5rem;
  border-radius: 20px;
  background: rgba(15, 23, 42, 0.4); /* Deep dark background with opacity */
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.4s ease;
  overflow: hidden;
  height: 100%;
}

.stack-category::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at top left, rgba(56, 189, 248, 0.1), transparent 60%);
  pointer-events: none;
}

.stack-category:hover {
  border-color: rgba(56, 189, 248, 0.3);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3), 0 0 20px rgba(56, 189, 248, 0.05);
  transform: translateY(-2px);
}

.category-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-accent-primary);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: 1.5rem;
  font-family: var(--font-mono);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.category-title::after {
  content: '';
  flex-grow: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(56, 189, 248, 0.2), transparent);
}

.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

@media (max-width: 768px) {
  .stack-categories {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .stack-category {
    padding: 1.5rem;
  }
}
</style>
