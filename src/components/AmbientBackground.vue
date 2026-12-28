<script setup>
import { onBeforeUnmount, onMounted } from 'vue'

const options = {
  fullScreen: { enable: false },
  background: { color: { value: 'transparent' } },
  fpsLimit: 30,
  detectRetina: true,
  pauseOnBlur: true,
  pauseOnOutsideViewport: true,
  interactivity: {
    events: {
      onHover: { enable: false },
      onClick: { enable: false },
      resize: { enable: true },
    },
  },
  particles: {
    number: { value: 44, density: { enable: true, width: 1600, height: 900 } },
    color: { value: ['#F4F1EA', '#C8C6C2', '#8A8A8F'] },
    shape: { type: 'circle' },
    opacity: {
      value: { min: 0.04, max: 0.14 },
      animation: { enable: true, speed: 0.25, sync: false, startValue: 'random' },
    },
    size: { value: { min: 10, max: 72 } },
    move: {
      enable: true,
      speed: 0.4,
      direction: 'top',
      random: true,
      straight: false,
      outModes: { default: 'out' },
    },
  },
}

let container = null
let motionQuery = null

function syncMotion() {
  if (!container) return
  if (motionQuery?.matches || document.hidden) {
    container.pause()
  } else {
    container.play()
  }
}

function onLoaded(instance) {
  container = instance
  syncMotion()
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', syncMotion)
  document.addEventListener('visibilitychange', syncMotion)
})

onBeforeUnmount(() => {
  motionQuery?.removeEventListener('change', syncMotion)
  document.removeEventListener('visibilitychange', syncMotion)
})
</script>

<template>
  <vue-particles
    id="ambient-particles"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 blur-[14px]"
    :options="options"
    @particles-loaded="onLoaded"
  />
</template>
