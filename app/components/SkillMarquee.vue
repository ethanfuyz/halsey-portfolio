<script setup lang="ts">
import type { Skill } from '~/data/portfolio'

defineProps<{
  skills: Skill[]
  label: string
}>()
const viewport = useTemplateRef('viewport')
let frame = 0
let lastTime = 0
let position = 0
let pointerStart = 0
let scrollStart = 0
let dragging = false
let touching = false
let interactionUntil = 0
let moved = false
const hovering = ref(false)
const focused = ref(false)
let reducedMotion: MediaQueryList | undefined

function animate(time: number) {
  const element = viewport.value
  const delta = lastTime ? Math.min(time - lastTime, 50) : 0
  lastTime = time
  if (element && !reducedMotion?.matches && !dragging && !touching && time > interactionUntil && !hovering.value && !focused.value && !document.hidden) {
    const half = element.scrollWidth / 2
    position -= delta * 0.025
    if (position <= 0) position += half
    element.scrollLeft = position
  }
  frame = requestAnimationFrame(animate)
}

function onPointerDown(event: PointerEvent) {
  if (event.pointerType !== 'mouse') {
    touching = true
    interactionUntil = performance.now() + 1000
    return
  }
  if (event.button !== 0 || !viewport.value) return
  dragging = true
  moved = false
  pointerStart = event.clientX
  scrollStart = viewport.value.scrollLeft
}

function onPointerMove(event: PointerEvent) {
  if (!dragging || !viewport.value) return
  const distance = event.clientX - pointerStart
  if (Math.abs(distance) > 5) {
    moved = true
    viewport.value.classList.add('is-dragging')
    viewport.value.scrollLeft = scrollStart - distance
    position = viewport.value.scrollLeft
  }
}

function onPointerUp() {
  if (touching) interactionUntil = performance.now() + 800
  touching = false
  dragging = false
  viewport.value?.classList.remove('is-dragging')
}

function onClick(event: MouseEvent) {
  if (moved) { event.preventDefault(); moved = false }
}

function onKeydown(event: KeyboardEvent) {
  if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && viewport.value) {
    event.preventDefault()
    viewport.value.scrollLeft += event.key === 'ArrowRight' ? 160 : -160
    position = viewport.value.scrollLeft
  }
}

function onScroll() {
  if (dragging || touching || performance.now() < interactionUntil || hovering.value || focused.value || reducedMotion?.matches) {
    position = viewport.value?.scrollLeft ?? 0
  }
}

function onWheel() {
  interactionUntil = performance.now() + 1000
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (viewport.value) {
    // Begin at the duplicate set so the strip can move continuously left to right.
    position = viewport.value.scrollWidth / 2
    if (!reducedMotion.matches) viewport.value.scrollLeft = position
    else position = 0
  }
  frame = requestAnimationFrame(animate)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
})
</script>

<template>
  <div ref="viewport" class="skill-marquee" role="region" :aria-label="label" tabindex="0"
    @pointerdown="onPointerDown" @click.capture="onClick" @keydown="onKeydown"
    @mouseenter="hovering = true" @mouseleave="hovering = false"
    @focusin="focused = true" @focusout="focused = false"
    @scroll="onScroll" @wheel.passive="onWheel">
    <div class="skill-track">
      <ul v-for="copy in 2" :key="copy" class="skill-set" :aria-hidden="copy === 2 ? true : undefined">
        <li v-for="skill in skills" :key="skill.name">
          <component :is="skill.href ? 'a' : 'span'" class="skill-chip" :href="skill.href"
            :target="skill.href ? '_blank' : undefined" :rel="skill.href ? 'noopener noreferrer' : undefined"
            :tabindex="skill.href && copy === 2 ? -1 : undefined" draggable="false" @dragstart.prevent>
            <UIcon :name="skill.icon" aria-hidden="true" /><span>{{ skill.name }}</span>
          </component>
        </li>
      </ul>
    </div>
  </div>
</template>
