<script setup lang="ts">
import type { PortfolioEntry } from '~/data/portfolio'

defineProps<{ entry: PortfolioEntry }>()

const modalUi = {
  overlay: 'bg-black/60 backdrop-blur-md',
  content: 'bg-[#252525] ring-1 ring-white/10 rounded-2xl shadow-2xl w-[calc(100vw-2rem)] max-w-3xl max-h-[88dvh] sm:max-h-[88dvh]',
  header: 'px-6 py-6 sm:px-8 border-b border-white/10',
  title: 'text-xl sm:text-2xl font-semibold text-[#e5e5e5] tracking-tight',
  description: 'text-sm text-[#b4b4b4] mt-2',
  body: 'p-6 sm:p-8 overflow-y-auto',
  close: 'top-5 end-5 text-[#c8c8c8] cursor-pointer'
}
</script>

<template>
  <UModal :ui="modalUi" :title="entry.title" :description="[entry.organisation, entry.date].join(' · ')">
    <button type="button" class="entry-title">
      {{ entry.title }}<UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
    </button>
    <template #body>
      <div class="detail-prose">
        <section v-for="part in entry.details" :key="part.heading">
          <h3>{{ part.heading }}</h3>
          <p>{{ part.text }}</p>
        </section>
      </div>
    </template>
  </UModal>
</template>
