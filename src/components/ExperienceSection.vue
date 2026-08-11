<template>
  <section id="experience" class="section">
    <ScrollReveal>
      <SectionHeading title="Experience" subtitle="Where I've Worked" />
    </ScrollReveal>

    <div class="timeline">
      <div class="timeline-line"></div>

      <ScrollReveal
        v-for="(exp, i) in experience"
        :key="i"
        :delay="i * 150"
        animation="fade-up"
      >
        <div class="timeline-item" :class="{ 'item-right': i % 2 !== 0 }">
          <!-- Dot -->
          <div class="timeline-dot">
            <div class="dot-inner"></div>
          </div>

          <!-- Card -->
          <div class="timeline-card glass glass-hover">
            <span class="exp-period">{{ exp.period }}</span>
            <h3 class="exp-role">{{ exp.role }}</h3>
            <p class="exp-company">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {{ exp.company }}
            </p>
            <p class="exp-desc">{{ exp.description }}</p>
            <ul class="exp-highlights">
              <li v-for="(h, j) in exp.highlights" :key="j">{{ h }}</li>
            </ul>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { experience } from '@/data/portfolio.js'
import SectionHeading from './ui/SectionHeading.vue'
import ScrollReveal from './ui/ScrollReveal.vue'
</script>

<style scoped>
.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  padding-left: 40px;
}

.timeline-line {
  position: absolute;
  left: 15px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(
    to bottom,
    var(--color-accent-primary),
    var(--color-accent-secondary),
    transparent
  );
}

.timeline-item {
  position: relative;
  margin-bottom: 2.5rem;
}

.timeline-item:last-child {
  margin-bottom: 0;
}

/* Dot */
.timeline-dot {
  position: absolute;
  left: -33px;
  top: 1.5rem;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--color-bg-primary);
  border: 2px solid var(--color-accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.dot-inner {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent-primary);
  box-shadow: 0 0 10px var(--color-accent-primary);
}

/* Card */
.timeline-card {
  padding: 1.75rem;
  border-radius: 16px;
  transition: all 0.3s ease;
}

.timeline-card:hover {
  transform: translateX(4px);
}

.exp-period {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--color-accent-primary);
  font-weight: 500;
  letter-spacing: 0.05em;
}

.exp-role {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0.5rem 0 0.25rem;
}

.exp-company {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  margin-bottom: 0.75rem;
}

.exp-desc {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  line-height: 1.7;
  margin-bottom: 1rem;
}

.exp-highlights {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.exp-highlights li {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  padding-left: 1.25rem;
  position: relative;
}

.exp-highlights li::before {
  content: '▹';
  position: absolute;
  left: 0;
  color: var(--color-accent-primary);
  font-size: 0.85rem;
}

@media (max-width: 768px) {
  .timeline {
    padding-left: 30px;
  }

  .timeline-dot {
    left: -23px;
    width: 12px;
    height: 12px;
  }

  .dot-inner {
    width: 4px;
    height: 4px;
  }

  .timeline-card {
    padding: 1.25rem;
  }
}
</style>
