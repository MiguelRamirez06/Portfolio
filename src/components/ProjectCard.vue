<script setup>
import { computed } from 'vue'
import { ExternalLink } from './icons.js'
import { useI18n } from '../i18n/index.js'
import BrandIcon from './BrandIcon.vue'
import ProjectMediaCarousel from './ProjectMediaCarousel.vue'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
})

const { localize, t } = useI18n()
const hasDemo = computed(() => Boolean(props.project.demo))
const carouselMedia = computed(() =>
  props.project.media?.length
    ? props.project.media
    : [{ type: 'image', src: props.project.image, alt: props.project.imageAlt }],
)
const isPortrait = computed(() =>
  carouselMedia.value.length > 0 &&
  carouselMedia.value.every((item) =>
    item.height && item.width ? item.height > item.width : item.fit === 'contain',
  ),
)
</script>

<template>
  <article v-if="featured" class="featured-project border hairline bg-surface">
    <div class="overflow-hidden border-b hairline bg-base">
      <ProjectMediaCarousel
        :media="carouselMedia"
        :title="localize(project.title)"
        featured
        :framed="false"
        :frame-aspect="project.frameAspect"
      />
    </div>

    <div class="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:p-14">
      <div>
        <p class="mono-label">{{ t.projects.featured }} · {{ project.year }}</p>
        <h3 class="mt-4 text-center font-serif text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] tracking-[-0.02em] md:text-left">
          <span class="underline-grow">{{ localize(project.title) }}</span>
        </h3>
        <p class="mt-5 max-w-prose text-[17px] text-ink">{{ localize(project.summary) }}</p>

        <div class="mt-8 space-y-5 border-t hairline pt-6">
          <div>
            <p class="mono-label">{{ t.projects.problem }}</p>
            <p class="mt-2 max-w-prose text-[15px] text-muted">{{ localize(project.problem) }}</p>
          </div>
          <div>
            <p class="mono-label">{{ t.projects.decisions }}</p>
            <ul class="mt-2 max-w-prose space-y-2 text-[15px] text-muted">
              <li v-for="decision in localize(project.decisions)" :key="decision" class="flex gap-3">
                <span class="mt-[9px] inline-block h-px w-3 shrink-0 bg-gold" aria-hidden="true"></span>
                <span>{{ decision }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="flex flex-col justify-between gap-8 lg:border-l hairline lg:pl-12">
        <div>
          <p class="mono-label">{{ t.projects.role }}</p>
          <p class="mt-2 text-[15px] text-ink">{{ localize(project.role) }}</p>

          <p class="mono-label mt-7">{{ t.projects.stack }}</p>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li
              v-for="tech in project.stack"
              :key="tech"
              class="border hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
            >
              {{ tech }}
            </li>
          </ul>

          <p class="mono-label mt-7">{{ t.projects.description }}</p>
          <p class="mt-2 text-[15px] text-muted">{{ localize(project.description) }}</p>
        </div>

        <div class="flex flex-wrap items-center gap-x-6 gap-y-3 border-t hairline pt-5">
          <a
            v-if="project.repo"
            :href="project.repo"
            target="_blank"
            rel="noopener noreferrer"
            class="underline-grow mono-label inline-flex items-center gap-2 text-ink transition-colors duration-200 hover:text-gold-light"
          >
            <BrandIcon name="github" :size="13" />
            {{ t.projects.repo }}
          </a>
          <a
            v-if="hasDemo"
            :href="project.demo"
            target="_blank"
            rel="noopener noreferrer"
            class="underline-grow mono-label inline-flex items-center gap-2 text-ink transition-colors duration-200 hover:text-gold-light"
          >
            <ExternalLink :size="13" :stroke-width="1.5" aria-hidden="true" />
            {{ t.projects.demo }}
          </a>
          <span v-else class="mono-label text-muted">{{ t.projects.noDemo }}</span>
        </div>
      </div>
    </div>
  </article>

  <article v-else class="project-row border-t hairline py-10 md:py-14">
    <div
      v-if="isPortrait"
      class="grid gap-8 md:grid-cols-[minmax(260px,360px)_minmax(0,1fr)] md:items-start md:gap-12 lg:gap-16"
    >
      <ProjectMediaCarousel
        :media="carouselMedia"
        :title="localize(project.title)"
        :autoplay="Boolean(project.autoAdvance)"
        :frame-aspect="project.frameAspect"
      />

      <div class="min-w-0">
        <div class="flex flex-col items-center gap-y-2 text-center md:flex-row md:flex-wrap md:items-baseline md:justify-between md:text-left">
          <h3 class="font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.2] tracking-[-0.015em]">
            <a
              v-if="project.repo"
              :href="project.repo"
              target="_blank"
              rel="noopener noreferrer"
              class="underline-grow"
            >
              {{ localize(project.title) }}
            </a>
            <span v-else class="underline-grow">{{ localize(project.title) }}</span>
          </h3>
          <span class="mono-label">{{ project.year }}</span>
        </div>

        <p class="mt-4 max-w-prose text-[17px] text-ink">{{ localize(project.summary) }}</p>
        <p class="mt-3 max-w-prose text-[15px] text-muted">{{ localize(project.description) }}</p>

        <p class="mono-label mt-6">
          {{ t.projects.role }}
          <span class="ml-2 font-sans text-[14px] normal-case tracking-normal text-ink">
            {{ localize(project.role) }}
          </span>
        </p>

        <ul class="mt-3 flex flex-wrap gap-2">
          <li
            v-for="tech in project.stack"
            :key="tech"
            class="border hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
          >
            {{ tech }}
          </li>
        </ul>
      </div>

      <div class="grid gap-4 border-t hairline pt-5 sm:grid-cols-2 md:col-span-2 md:gap-10">
        <div>
          <p class="mono-label">{{ t.projects.problem }}</p>
          <p class="mt-2 max-w-prose text-[15px] text-muted">{{ localize(project.problem) }}</p>
        </div>
        <div>
          <p class="mono-label">{{ t.projects.decisions }}</p>
          <ul class="mt-2 max-w-prose space-y-2 text-[15px] text-muted">
            <li v-for="decision in localize(project.decisions)" :key="decision" class="flex gap-3">
              <span class="mt-[9px] inline-block h-px w-3 shrink-0 bg-gold" aria-hidden="true"></span>
              <span>{{ decision }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 border-t hairline pt-5 md:col-span-2">
        <a
          v-if="project.repo"
          :href="project.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="underline-grow mono-label inline-flex items-center gap-2 text-ink transition-colors duration-200 hover:text-gold-light"
        >
          <BrandIcon name="github" :size="13" />
          {{ t.projects.repo }}
        </a>
        <a
          v-if="hasDemo"
          :href="project.demo"
          target="_blank"
          rel="noopener noreferrer"
          class="underline-grow mono-label inline-flex items-center gap-2 text-ink transition-colors duration-200 hover:text-gold-light"
        >
          <ExternalLink :size="13" :stroke-width="1.5" aria-hidden="true" />
          {{ t.projects.demo }}
        </a>
        <span v-if="!project.repo && !hasDemo" class="mono-label text-muted">{{ t.projects.noRepo }}</span>
        <span v-else-if="!hasDemo" class="mono-label text-muted">{{ t.projects.noDemo }}</span>
      </div>
    </div>

    <template v-else>
      <ProjectMediaCarousel
        :media="carouselMedia"
        :title="localize(project.title)"
        :autoplay="Boolean(project.autoAdvance)"
        :frame-aspect="project.frameAspect"
      />

      <div class="mt-8 grid gap-8 md:mt-10 md:grid-cols-[1.2fr_1fr] md:gap-12 lg:gap-16">
        <div>
          <div class="flex flex-col items-center gap-y-2 text-center md:flex-row md:flex-wrap md:items-baseline md:justify-between md:text-left">
            <h3 class="font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.2] tracking-[-0.015em]">
              <a
                v-if="project.repo"
                :href="project.repo"
                target="_blank"
                rel="noopener noreferrer"
                class="underline-grow"
              >
                {{ localize(project.title) }}
              </a>
              <span v-else class="underline-grow">{{ localize(project.title) }}</span>
            </h3>
            <span class="mono-label">{{ project.year }}</span>
          </div>

          <p class="mt-4 max-w-prose text-[17px] text-ink">{{ localize(project.summary) }}</p>
          <p class="mt-3 max-w-prose text-[15px] text-muted">{{ localize(project.description) }}</p>

          <p class="mono-label mt-6">
            {{ t.projects.role }}
            <span class="ml-2 font-sans text-[14px] normal-case tracking-normal text-ink">
              {{ localize(project.role) }}
            </span>
          </p>

          <ul class="mt-3 flex flex-wrap gap-2">
            <li
              v-for="tech in project.stack"
              :key="tech"
              class="border hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
            >
              {{ tech }}
            </li>
          </ul>
        </div>

        <div class="flex flex-col justify-between gap-6 md:border-l hairline md:pl-12">
          <div class="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
            <div>
              <p class="mono-label">{{ t.projects.problem }}</p>
              <p class="mt-2 text-[15px] text-muted">{{ localize(project.problem) }}</p>
            </div>
            <div>
              <p class="mono-label">{{ t.projects.decisions }}</p>
              <ul class="mt-2 space-y-2 text-[15px] text-muted">
                <li v-for="decision in localize(project.decisions)" :key="decision" class="flex gap-3">
                  <span class="mt-[9px] inline-block h-px w-3 shrink-0 bg-gold" aria-hidden="true"></span>
                  <span>{{ decision }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-x-6 gap-y-3 border-t hairline pt-5">
            <a
              v-if="project.repo"
              :href="project.repo"
              target="_blank"
              rel="noopener noreferrer"
              class="underline-grow mono-label inline-flex items-center gap-2 text-ink transition-colors duration-200 hover:text-gold-light"
            >
              <BrandIcon name="github" :size="13" />
              {{ t.projects.repo }}
            </a>
            <a
              v-if="hasDemo"
              :href="project.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="underline-grow mono-label inline-flex items-center gap-2 text-ink transition-colors duration-200 hover:text-gold-light"
            >
              <ExternalLink :size="13" :stroke-width="1.5" aria-hidden="true" />
              {{ t.projects.demo }}
            </a>
            <span v-if="!project.repo && !hasDemo" class="mono-label text-muted">{{ t.projects.noRepo }}</span>
            <span v-else-if="!hasDemo" class="mono-label text-muted">{{ t.projects.noDemo }}</span>
          </div>
        </div>
      </div>
    </template>
  </article>
</template>