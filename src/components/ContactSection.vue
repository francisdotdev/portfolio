<template>
  <section id="contact" class="section">
    <ScrollReveal>
      <SectionHeading title="Get In Touch" subtitle="Contact" />
    </ScrollReveal>

    <div class="contact-grid">
      <!-- Info side -->
      <ScrollReveal animation="slide-in-left" :delay="100">
        <div class="contact-info">
          <p class="contact-intro">
            {{ goals.text }}
          </p>

          <div class="open-to">
            <h4 class="open-to-title">Open to:</h4>
            <ul class="open-to-list">
              <li v-for="item in goals.openTo" :key="item">{{ item }}</li>
            </ul>
          </div>

          <div class="contact-links">
            <a :href="`mailto:${personalInfo.email}`" class="contact-link-item">
              <div class="link-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div>
                <span class="link-label">Email</span>
                <span class="link-value">{{ personalInfo.email }}</span>
              </div>
            </a>

            <a :href="personalInfo.github" target="_blank" class="contact-link-item">
              <div class="link-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </div>
              <div>
                <span class="link-label">GitHub</span>
                <span class="link-value">francisdotdev</span>
              </div>
            </a>

            <a :href="personalInfo.linkedin" target="_blank" class="contact-link-item">
              <div class="link-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </div>
              <div>
                <span class="link-label">LinkedIn</span>
                <span class="link-value">Connect with me</span>
              </div>
            </a>
          </div>
        </div>
      </ScrollReveal>

      <!-- Form side -->
      <ScrollReveal animation="slide-in-right" :delay="200">
        <form class="contact-form glass" @submit.prevent="handleSubmit">
          <div class="form-group">
            <label for="contact-name" class="form-label">Name</label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              class="form-input"
              placeholder="Your name"
              required
            />
          </div>

          <div class="form-group">
            <label for="contact-email" class="form-label">Email</label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              class="form-input"
              placeholder="your@email.com"
              required
            />
          </div>

          <div class="form-group">
            <label for="contact-subject" class="form-label">Subject</label>
            <input
              id="contact-subject"
              v-model="form.subject"
              type="text"
              class="form-input"
              placeholder="What's this about?"
              required
            />
          </div>

          <div class="form-group">
            <label for="contact-message" class="form-label">Message</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              class="form-input form-textarea"
              placeholder="Tell me about your project or opportunity..."
              rows="5"
              required
            ></textarea>
          </div>

          <button type="submit" class="btn-primary submit-btn" :disabled="sending">
            <svg v-if="!sending" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            <span v-if="sending" class="spinner"></span>
            {{ sending ? 'Sending...' : 'Send Message' }}
          </button>

          <!-- Status messages -->
          <p v-if="status === 'success'" class="form-status success">
            ✅ Message sent successfully! I'll get back to you soon.
          </p>
          <p v-if="status === 'error'" class="form-status error">
            ❌ Something went wrong. Please try emailing me directly.
          </p>
        </form>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { personalInfo, goals } from '@/data/portfolio.js'
import SectionHeading from './ui/SectionHeading.vue'
import ScrollReveal from './ui/ScrollReveal.vue'

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const sending = ref(false)
const status = ref(null)

async function handleSubmit() {
  sending.value = true
  status.value = null

  try {
    // EmailJS integration — replace with your actual credentials
    // import emailjs from '@emailjs/browser'
    // await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    //   from_name: form.name,
    //   from_email: form.email,
    //   subject: form.subject,
    //   message: form.message,
    // }, 'YOUR_PUBLIC_KEY')

    // Simulate for now
    await new Promise((resolve) => setTimeout(resolve, 1500))
    status.value = 'success'
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
  } catch {
    status.value = 'error'
  } finally {
    sending.value = false
    setTimeout(() => { status.value = null }, 5000)
  }
}
</script>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
}

/* Info */
.contact-intro {
  color: var(--color-text-secondary);
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.open-to {
  margin-bottom: 2rem;
}

.open-to-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 0.5rem;
}

.open-to-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.open-to-list li {
  font-size: 0.8rem;
  padding: 0.4rem 0.9rem;
  border-radius: 9999px;
  background: rgba(56, 189, 248, 0.08);
  color: var(--color-accent-primary);
  border: 1px solid rgba(56, 189, 248, 0.15);
  font-family: var(--font-mono);
}

/* Contact Links */
.contact-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.contact-link-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 12px;
  text-decoration: none;
  background: var(--color-bg-glass);
  border: 1px solid var(--color-border-subtle);
  transition: all 0.3s ease;
}

.contact-link-item:hover {
  border-color: var(--color-border-accent);
  transform: translateX(4px);
  background: var(--color-bg-glass-hover);
}

.link-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: rgba(56, 189, 248, 0.08);
  color: var(--color-accent-primary);
  flex-shrink: 0;
}

.link-label {
  display: block;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.link-value {
  display: block;
  font-size: 0.9rem;
  color: var(--color-text-primary);
  font-weight: 500;
}

/* Form */
.contact-form {
  padding: 2rem;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.form-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.form-input {
  width: 100%;
  padding: 0.75rem 1rem;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: 10px;
  color: var(--color-text-primary);
  font-family: var(--font-sans);
  font-size: 0.95rem;
  transition: all 0.3s ease;
  outline: none;
}

.form-input:focus {
  border-color: var(--color-accent-primary);
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.1);
}

.form-input::placeholder {
  color: var(--color-text-muted);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-btn {
  width: 100%;
  justify-content: center;
  padding: 0.875rem;
  font-size: 1rem;
  margin-top: 0.25rem;
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(10, 15, 26, 0.3);
  border-top: 2px solid var(--color-bg-primary);
  border-radius: 50%;
  animation: spin-slow 0.8s linear infinite;
}

.form-status {
  text-align: center;
  font-size: 0.9rem;
  padding: 0.75rem;
  border-radius: 8px;
}

.form-status.success {
  color: #34d399;
  background: rgba(52, 211, 153, 0.1);
}

.form-status.error {
  color: #f87171;
  background: rgba(248, 113, 113, 0.1);
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .contact-form {
    padding: 1.5rem;
  }
}
</style>
