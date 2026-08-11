<template>
  <section id="about" class="section">
    <ScrollReveal>
      <SectionHeading title="About Me" subtitle="Who I Am" />
    </ScrollReveal>

    <div class="about-grid">
      <!-- Avatar -->
      <ScrollReveal animation="slide-in-left" :delay="100">
        <div class="about-avatar-wrapper">
          <div class="avatar-frame gradient-border">
            <img src="../assets/image.png" alt="Francis John Boncolmo" class="avatar-image" />
          </div>
          <!-- Stats -->
          <div class="about-stats">
            <div
              v-for="stat in aboutMe.highlights"
              :key="stat.label"
              class="stat-item glass"
            >
              <span class="stat-value gradient-text">{{ stat.value }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <!-- Bio -->
      <ScrollReveal animation="slide-in-right" :delay="200">
        <div class="about-bio">
          <p
            v-for="(p, i) in aboutMe.paragraphs"
            :key="i"
            class="bio-paragraph"
          >
            {{ p }}
          </p>
          <div class="about-cta">
            <a :href="personalInfo.resumeUrl" class="btn-outline" target="_blank">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download Resume
            </a>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { personalInfo, aboutMe } from '@/data/portfolio.js'
import SectionHeading from './ui/SectionHeading.vue'
import ScrollReveal from './ui/ScrollReveal.vue'
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 4rem;
  align-items: start;
}

/* Avatar */
.about-avatar-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.avatar-frame {
  width: 220px;
  height: 220px;
  border-radius: 24px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  background: var(--color-bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-initials {
  font-size: 4rem;
  font-weight: 800;
}

/* Stats */
.about-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  width: 100%;
}

.stat-item {
  text-align: center;
  padding: 1rem 0.5rem;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-2px);
  border-color: var(--color-border-accent);
}

.stat-value {
  display: block;
  font-size: 1.35rem;
  font-weight: 800;
}

.stat-label {
  display: block;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin-top: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Bio */
.about-bio {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.bio-paragraph {
  color: var(--color-text-secondary);
  font-size: 1rem;
  line-height: 1.8;
}

.bio-paragraph:first-child {
  color: var(--color-text-primary);
  font-size: 1.05rem;
}

.about-cta {
  margin-top: 0.75rem;
}

@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .avatar-frame {
    width: 180px;
    height: 180px;
  }
}
</style>
