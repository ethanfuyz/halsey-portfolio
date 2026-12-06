<script setup lang="ts">
import type { PortfolioEntry } from '~/data/portfolio'

defineProps<{ entry: PortfolioEntry }>()
</script>

<template>
  <article class="entry" :data-entry="entry.id">
    <div class="entry-copy">
      <h3>
        <ProjectDetails v-if="entry.details" :entry="entry" />
        <a v-else-if="entry.href" class="entry-title" :href="entry.href" target="_blank" rel="noopener noreferrer">
          {{ entry.title }}<UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
        </a>
        <span v-else class="entry-title">{{ entry.title }}</span>
      </h3>
      <p class="entry-organisation">{{ entry.organisation }}</p>
      <p v-if="entry.role" class="entry-role">{{ entry.role }}</p>
      <ul v-if="entry.bullets" class="entry-description entry-bullets">
        <li v-for="bullet in entry.bullets" :key="bullet">{{ bullet }}</li>
      </ul>
      <ul v-if="entry.skills?.length" class="skill-tags" aria-label="Skills used">
        <li v-for="skill in entry.skills" :key="skill"><UBadge color="neutral" variant="soft" :label="skill" /></li>
      </ul>
    </div>
    <div class="entry-aside">
      <p class="entry-date"><time :datetime="entry.start">{{ entry.date }}</time></p>
    </div>
  </article>
</template>
