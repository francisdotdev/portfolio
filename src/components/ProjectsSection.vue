<template>
  <section id="projects" class="section">
    <ScrollReveal>
      <SectionHeading title="Featured Projects" subtitle="What I've Built" />
    </ScrollReveal>

    <div class="projects-grid">
      <ScrollReveal
        v-for="(project, i) in projects"
        :key="project.title"
        :delay="i * 150"
        animation="fade-up"
      >
        <ProjectCard :project="project" />
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { projects } from '@/data/portfolio.js'
import SectionHeading from './ui/SectionHeading.vue'
import ScrollReveal from './ui/ScrollReveal.vue'
import ProjectCard from './ProjectCard.vue'
</script>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
