<script setup lang="ts">
import { experiences, education, publications, projects, skillGroups } from '~/data/portfolio'

const entrySections = [
  { id: 'experience', label: 'Experience', entries: experiences },
  { id: 'education', label: 'Education', entries: education },
  { id: 'publications', label: 'Publications', entries: publications },
  { id: 'projects', label: 'Research Projects', entries: projects }
]
const sections = [...entrySections, { id: 'technical-skills', label: 'Technical Skills' }]
const activeSection = ref('experience')
let scrollFrame = 0

function updateActiveSection() {
  cancelAnimationFrame(scrollFrame)
  scrollFrame = requestAnimationFrame(() => {
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      activeSection.value = 'technical-skills'
      return
    }
    let current = 'experience'
    for (const section of sections) {
      const top = document.getElementById(section.id)?.getBoundingClientRect().top
      if (top !== undefined && top <= window.innerHeight * .25) current = section.id
    }
    activeSection.value = current
  })
}

onMounted(() => {
  updateActiveSection()
  window.addEventListener('scroll', updateActiveSection, { passive: true })
  window.addEventListener('resize', updateActiveSection)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(scrollFrame)
  window.removeEventListener('scroll', updateActiveSection)
  window.removeEventListener('resize', updateActiveSection)
})
</script>

<template>
  <UApp>
    <CursorGlow />
    <a class="skip-link" href="#content">Skip to content</a>
    <div id="top" class="portfolio-layout">
      <header class="profile">
        <div>
          <a class="name-link" href="#top" aria-label="Halsey Pan, back to top"><h1>Halsey Pan</h1></a>
          <p class="profile-title">Research Assistant</p>
          <p class="profile-intro">Huazi Pan · PhD candidate at Deakin University researching federated learning, unlearning and cybersecurity.</p>
          <a class="resume-link" href="/resume/Resume.pdf" target="_blank" rel="noopener noreferrer">View Full Resume<UIcon name="i-lucide-arrow-up-right" aria-hidden="true" /></a>
          <nav class="section-navigation" aria-label="Page sections">
            <a v-for="section in sections" :key="section.id" :href="`#${section.id}`" :class="{ active: activeSection === section.id }" :aria-current="activeSection === section.id ? 'location' : undefined">
              <span class="nav-line" aria-hidden="true" /><span>{{ section.label }}</span>
            </a>
          </nav>
        </div>
        <div class="profile-bottom">
          <ul class="contact-links" aria-label="Contact Halsey">
            <li><a href="mailto:halsey.pan1@gmail.com" aria-label="Email Halsey" title="halsey.pan1@gmail.com"><UIcon name="i-simple-icons-gmail" aria-hidden="true" /></a></li>
            <li><a href="https://www.linkedin.com/in/huazi-pan-9203231a7/" target="_blank" rel="noopener noreferrer" aria-label="Halsey on LinkedIn" title="LinkedIn"><UIcon name="i-simple-icons-linkedin" aria-hidden="true" /></a></li>
          </ul>
        </div>
      </header>

      <main id="content" tabindex="-1">
        <section v-for="section in entrySections" :id="section.id" :key="section.id" :aria-labelledby="`${section.id}-heading`">
          <h2 :id="`${section.id}-heading`" class="section-heading">{{ section.label }}<span class="heading-rule" aria-hidden="true" /></h2>
          <div class="entries"><PortfolioEntry v-for="entry in section.entries" :key="entry.id" :entry="entry" /></div>
        </section>
        <section id="technical-skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading" class="section-heading">Technical Skills<span class="heading-rule" aria-hidden="true" /></h2>
          <div class="skills-strips">
            <SkillMarquee v-for="group in skillGroups" :key="group.label" :skills="group.skills" :label="group.label" />
          </div>
        </section>
      </main>
    </div>
  </UApp>
</template>
