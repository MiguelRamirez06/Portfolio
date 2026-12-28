<script setup>
import { projects } from '../data/projects.js'
import { useI18n } from '../i18n/index.js'
import ProjectCard from './ProjectCard.vue'

const { t } = useI18n()

const featured = projects.find((project) => project.featured) ?? projects[0]
const rest = projects.filter((project) => project.id !== featured?.id)
</script>

<template>
  <section id="proyectos" aria-labelledby="proyectos-title" class="section-pad border-b hairline" data-reveal>
    <div class="section-shell">
      <p class="section-label">{{ t.projects.label }}</p>
      <div class="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h2 id="proyectos-title" class="max-w-[560px] text-center font-serif text-[clamp(2.25rem,5vw,3.25rem)] leading-[1.1] tracking-[-0.02em] md:text-left">
          {{ t.projects.title }}
        </h2>
        <p class="max-w-[360px] text-[15px] text-muted">
          {{ t.projects.intro }}
        </p>
      </div>

      <div v-if="featured" class="mt-14 md:mt-20">
        <ProjectCard :project="featured" featured />
      </div>

      <div class="mt-16 border-b hairline md:mt-24">
        <ProjectCard v-for="project in rest" :key="project.id" :project="project" />
      </div>
    </div>
  </section>
</template>
