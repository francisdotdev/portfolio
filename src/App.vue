<template>
  <div id="portfolio-app">
    <Navbar />
    <RouterView />
    <FooterSection />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<style scoped>
#portfolio-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
