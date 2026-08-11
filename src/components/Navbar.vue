<template>
  <nav class="navbar glass" :class="{ scrolled: isScrolled }">
    <div class="nav-container">
      <!-- Logo -->
      <a href="#" class="nav-logo" @click.prevent="scrollToTop">
        <span class="logo-bracket">&lt;</span>
        <span class="logo-name gradient-text">{{ personalInfo.firstName }}</span>
        <span class="logo-bracket">/&gt;</span>
      </a>

      <!-- Desktop Links -->
      <div class="nav-links" :class="{ open: mobileOpen }">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="nav-link"
          :class="{ active: activeSection === link.href.slice(1) }"
          @click.prevent="scrollToSection(link.href)"
        >
          {{ link.label }}
        </a>
        <a :href="`mailto:${personalInfo.email}`" class="btn-primary nav-cta">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          Hire Me
        </a>
      </div>

      <!-- Mobile Toggle -->
      <button class="mobile-toggle" @click="mobileOpen = !mobileOpen" :aria-label="mobileOpen ? 'Close menu' : 'Open menu'">
        <span class="toggle-bar" :class="{ open: mobileOpen }"></span>
        <span class="toggle-bar" :class="{ open: mobileOpen }"></span>
        <span class="toggle-bar" :class="{ open: mobileOpen }"></span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { personalInfo, navLinks } from '@/data/portfolio.js'

const isScrolled = ref(false)
const mobileOpen = ref(false)
const activeSection = ref('')

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function closeMobile() {
  mobileOpen.value = false
}

function scrollToSection(hash) {
  closeMobile();
  const el = document.querySelector(hash);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

function handleScroll() {
  isScrolled.value = window.scrollY > 50

  // Detect active section
  const sections = navLinks.map((l) => l.href.slice(1))
  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i])
    if (el) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= 120) {
        activeSection.value = sections[i]
        return
      }
    }
  }
  activeSection.value = ''
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: all 0.3s ease;
  background: transparent;
  border: none;
  backdrop-filter: none;
}

.navbar.scrolled {
  background: var(--color-bg-glass);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--color-border-subtle);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Logo */
.nav-logo {
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.1rem;
  transition: transform 0.3s ease;
}

.nav-logo:hover {
  transform: scale(1.05);
}

.logo-bracket {
  color: var(--color-text-muted);
}

.logo-name {
  font-weight: 700;
}

/* Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.nav-link {
  text-decoration: none;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link:hover {
  color: var(--color-text-primary);
  background: rgba(56, 189, 248, 0.05);
}

.nav-link.active {
  color: var(--color-accent-primary);
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-accent-primary);
  box-shadow: 0 0 8px var(--color-accent-primary);
}

.nav-cta {
  margin-left: 0.75rem;
  padding: 0.5rem 1.25rem;
  font-size: 0.85rem;
}

/* Mobile Toggle */
.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  z-index: 110;
}

.toggle-bar {
  width: 24px;
  height: 2px;
  background: var(--color-text-primary);
  border-radius: 2px;
  transition: all 0.3s ease;
}

.toggle-bar.open:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.toggle-bar.open:nth-child(2) {
  opacity: 0;
}

.toggle-bar.open:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Responsive */
@media (max-width: 768px) {
  .mobile-toggle {
    display: flex;
  }

  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 75%;
    max-width: 320px;
    height: 100vh;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    padding: 5rem 2rem 2rem;
    background: var(--color-bg-secondary);
    border-left: 1px solid var(--color-border-subtle);
    transition: right 0.3s ease;
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
  }

  .nav-links.open {
    right: 0;
  }

  .nav-link {
    font-size: 1.1rem;
    padding: 0.75rem 1rem;
    width: 100%;
  }

  .nav-cta {
    margin-left: 0;
    margin-top: 1rem;
    width: 100%;
    justify-content: center;
  }
}
</style>
