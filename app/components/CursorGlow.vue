<script setup lang="ts">
const glow = useTemplateRef('glow')
const light = useTemplateRef('light')
const visible = ref(false)
const glowSize = 720
let supportedPointer: MediaQueryList | undefined
let textureSize = 0
let frame = 0
let pointerX = 0
let pointerY = 0

function drawGlowTexture() {
  const canvas = light.value
  if (!supportedPointer?.matches || !canvas) return

  const size = Math.round(glowSize * Math.min(window.devicePixelRatio || 1, 3))
  if (textureSize === size) return
  const context = canvas.getContext('2d')
  if (!context) return

  canvas.width = canvas.height = size
  context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--page').trim()
  context.fillRect(0, 0, 1, 1)
  const [red = 32, green = 32, blue = 32] = context.getImageData(0, 0, 1, 1).data
  const image = context.createImageData(size, size)
  const pixels = image.data
  const radius = size / 2
  const maximumBoost = 255 - Math.max(red, green, blue)

  for (let y = 0; y < size; y++) {
    const dy = (y + .5 - radius) / radius
    for (let x = 0; x < size; x++) {
      const dx = (x + .5 - radius) / radius
      const falloff = Math.max(0, 1 - dx * dx - dy * dy)
      const index = (y * size + x) * 4
      const intensity = .055 * falloff ** 3
      const ditherStrength = Math.min(1, maximumBoost * intensity)
      const dither = (Math.random() * 2 - 1) * ditherStrength + Math.random()
      // Dither the final RGB values; translucent alpha would quantize again when blended.
      pixels[index] = Math.floor(red + (255 - red) * intensity + dither)
      pixels[index + 1] = Math.floor(green + (255 - green) * intensity + dither)
      pixels[index + 2] = Math.floor(blue + (255 - blue) * intensity + dither)
      pixels[index + 3] = 255
    }
  }

  // Generate a static texture; moving the pointer only translates it.
  context.putImageData(image, 0, 0)
  textureSize = size
}

function hideGlow() {
  cancelAnimationFrame(frame)
  frame = 0
  visible.value = false
}

function updatePointerSupport() {
  hideGlow()
  drawGlowTexture()
}

function moveGlow(event: PointerEvent) {
  if (!supportedPointer?.matches || event.pointerType !== 'mouse') {
    hideGlow()
    return
  }

  drawGlowTexture()
  if (!textureSize) return

  pointerX = event.clientX
  pointerY = event.clientY
  if (frame) return

  frame = requestAnimationFrame(() => {
    frame = 0
    if (!glow.value) return
    const pixelRatio = window.devicePixelRatio || 1
    glow.value.style.setProperty('--cursor-x', `${Math.round(pointerX * pixelRatio) / pixelRatio}px`)
    glow.value.style.setProperty('--cursor-y', `${Math.round(pointerY * pixelRatio) / pixelRatio}px`)
    visible.value = true
  })
}

function onVisibilityChange() {
  if (document.hidden) hideGlow()
}

onMounted(() => {
  supportedPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  updatePointerSupport()
  supportedPointer.addEventListener('change', updatePointerSupport)
  document.addEventListener('pointermove', moveGlow, { passive: true })
  document.documentElement.addEventListener('pointerleave', hideGlow)
  document.addEventListener('pointercancel', hideGlow)
  document.addEventListener('visibilitychange', onVisibilityChange)
  window.addEventListener('blur', hideGlow)
  window.addEventListener('resize', drawGlowTexture, { passive: true })
})

onBeforeUnmount(() => {
  hideGlow()
  supportedPointer?.removeEventListener('change', updatePointerSupport)
  document.removeEventListener('pointermove', moveGlow)
  document.documentElement.removeEventListener('pointerleave', hideGlow)
  document.removeEventListener('pointercancel', hideGlow)
  document.removeEventListener('visibilitychange', onVisibilityChange)
  window.removeEventListener('blur', hideGlow)
  window.removeEventListener('resize', drawGlowTexture)
})
</script>

<template>
  <div ref="glow" class="cursor-glow" :class="{ 'is-visible': visible }" aria-hidden="true">
    <canvas ref="light" class="cursor-glow-light" :width="glowSize" :height="glowSize" />
  </div>
</template>

<style scoped>
.cursor-glow {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  opacity: 0;
  transition: opacity .35s ease;
}

.cursor-glow.is-visible { opacity: 1; }

.cursor-glow-light {
  position: absolute;
  top: -360px;
  left: -360px;
  width: 720px;
  height: 720px;
  transform: translate3d(var(--cursor-x, 0px), var(--cursor-y, 0px), 0);
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .cursor-glow { display: block; }
}
</style>
