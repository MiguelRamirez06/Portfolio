<script setup>
import { computed, onMounted, ref } from 'vue'
import { site } from '../data/site.js'
import { useI18n } from '../i18n/index.js'
import BrandIcon from './BrandIcon.vue'

const { t } = useI18n()
const photoLoaded = ref(false)
const mobilePhotoRef = ref(null)
const desktopPhotoRef = ref(null)

const loadedLogos = ref({})
const logoEls = {}

function setLogoRef(el, key) {
  if (el) logoEls[key] = el
  else delete logoEls[key]
}

function markLogoLoaded(key) {
  if (loadedLogos.value[key]) return
  loadedLogos.value = { ...loadedLogos.value, [key]: true }
}

onMounted(() => {
  if (mobilePhotoRef.value?.complete || desktopPhotoRef.value?.complete) {
    photoLoaded.value = true
  }
  Object.entries(logoEls).forEach(([key, el]) => {
    if (el?.complete) markLogoLoaded(key)
  })
})
const photoAlt = () => t.value.hero.photoAlt.replace('{name}', site.name)
const nameParts = computed(() => {
  const parts = site.name.trim().split(/\s+/)
  const surnameCount = parts.length >= 3 ? 2 : parts.length === 2 ? 1 : 0
  return {
    given: parts.slice(0, parts.length - surnameCount).join(' '),
    surnames: parts.slice(parts.length - surnameCount).join(' '),
  }
})
</script>

<template>
  <section
    id="inicio"
    aria-labelledby="hero-title"
    class="flex min-h-[92svh] flex-col justify-between border-b hairline pt-28 pb-10 md:pt-36 md:pb-14"
  >
    <div class="section-shell flex flex-1 flex-col justify-center">
      <div class="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
        <div class="order-1 min-w-0 text-center lg:col-start-1 lg:row-start-1 lg:text-left">
          <p class="hero-enter mono-label flex items-center justify-center gap-3 lg:justify-start">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true"></span>
            {{ t.hero.availability }}
          </p>

          <h1
            id="hero-title"
            class="hero-enter hero-delay-1 mt-8 font-serif text-[clamp(2.75rem,11vw,4rem)] leading-[0.98] tracking-[-0.03em] text-ink sm:text-[clamp(3.25rem,8vw,4.5rem)]"
          >
            <span class="block">{{ nameParts.given }}</span>
            <span class="mt-1 block text-gold-light">{{ nameParts.surnames }}</span>
          </h1>

          <p class="hero-enter hero-delay-1 mt-5 mx-auto max-w-[28rem] font-mono text-[11px] uppercase tracking-[0.16em] leading-[1.9] text-muted sm:mt-4 sm:max-w-none sm:text-[13px] sm:leading-[1.8] lg:mx-0">
            {{ site.role }} <span class="text-gold/60" aria-hidden="true">·</span> {{ site.location }}
          </p>
        </div>

        <figure class="hero-enter order-2 mx-auto mt-2 w-full max-w-[240px] sm:max-w-[300px] lg:hidden">
          <div class="hero-portrait">
            <div class="relative aspect-[4/5] overflow-hidden bg-base sm:aspect-[3/4]">
              <img
                ref="mobilePhotoRef"
                :src="site.photo"
                :alt="photoAlt()"
                width="600"
                height="800"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                class="portrait-img block h-full w-full object-cover object-center"
                :class="{ 'opacity-0': !photoLoaded }"
                @load="photoLoaded = true"
                @error="photoLoaded = true"
              />
              <div class="portrait-vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>
              <Transition name="fade">
                <div v-if="!photoLoaded" class="skeleton absolute inset-0" aria-hidden="true"></div>
              </Transition>
            </div>
          </div>
          <figcaption class="mono-label mt-3 flex items-center justify-between gap-3">
            <span>{{ t.hero.photoCaption }}</span>
            <span class="inline-block h-px w-6 shrink-0 bg-gold" aria-hidden="true"></span>
          </figcaption>
        </figure>

        <div class="order-3 lg:col-start-1 lg:row-start-2">
          <p class="hero-enter hero-delay-2 mx-auto max-w-[34rem] text-[17px] leading-[1.8] text-ink sm:max-w-[660px] sm:text-[18px] sm:leading-[1.7] lg:mx-0">
            {{ t.hero.value }}
          </p>

          <div class="hero-enter hero-delay-3 mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#proyectos"
              class="btn-gold-fill inline-flex min-h-[48px] items-center px-7 font-mono text-[12px] uppercase tracking-[0.16em]"
            >
              <span>{{ t.hero.viewProjects }}</span>
            </a>
            <a
              href="#contacto"
              class="inline-flex min-h-[48px] items-center border hairline px-7 font-mono text-[12px] uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:border-gold hover:text-gold-light"
            >
              {{ t.hero.contact }}
            </a>
          </div>
        </div>

        <figure class="hero-enter hidden lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:block lg:w-full">
          <div class="hero-portrait">
            <div class="relative aspect-[3/4] overflow-hidden bg-base">
              <img
                ref="desktopPhotoRef"
                :src="site.photo"
                :alt="photoAlt()"
                width="600"
                height="800"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                class="portrait-img block h-full w-full object-cover object-center"
                :class="{ 'opacity-0': !photoLoaded }"
                @load="photoLoaded = true"
                @error="photoLoaded = true"
              />
              <div class="portrait-vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>
              <Transition name="fade">
                <div v-if="!photoLoaded" class="skeleton absolute inset-0" aria-hidden="true"></div>
              </Transition>
            </div>
          </div>
          <figcaption class="mono-label mt-3 flex items-center justify-between gap-3">
            <span>{{ t.hero.photoCaption }}</span>
            <span class="inline-block h-px w-6 shrink-0 bg-gold" aria-hidden="true"></span>
          </figcaption>
        </figure>
      </div>
    </div>

    <div class="section-shell hero-enter hero-delay-3 mt-12 border-t hairline pt-6">
      <p class="mono-label">{{ t.about.education }}</p>
      <ul class="mt-5 grid gap-4 lg:grid-cols-2">
        <li
          v-for="item in t.about.educationList"
          :key="item.degree + item.period"
          class="grid grid-cols-[52px_minmax(0,1fr)] gap-4 border hairline bg-surface/30 p-4 sm:grid-cols-[60px_minmax(0,1fr)]"
        >
          <div class="relative flex aspect-square items-center justify-center border hairline bg-base/60 p-2">
            <img
              :ref="(el) => setLogoRef(el, item.logo)"
              :src="item.logo"
              :alt="`Logo ${item.institution}`"
              width="64"
              height="64"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-contain transition-opacity duration-300"
              :class="{ 'opacity-0': !loadedLogos[item.logo] }"
              @load="markLogoLoaded(item.logo)"
              @error="markLogoLoaded(item.logo)"
            />
            <Transition name="fade">
              <div
                v-if="!loadedLogos[item.logo]"
                class="skeleton absolute inset-0"
                aria-hidden="true"
              ></div>
            </Transition>
          </div>
          <div class="min-w-0">
            <p class="font-serif text-[17px] leading-[1.2] tracking-[-0.01em] text-ink sm:text-[18px]" style="text-align:left;hyphens:none">
              {{ item.institution }}
            </p>
            <p class="mt-2 text-[13px] leading-[1.6] text-muted sm:text-[14px]" style="text-align:left;hyphens:none">
              {{ item.degree }}
            </p>
            <p class="mt-2 mono-label text-muted/80" style="text-align:left;hyphens:none">
              {{ item.period }}
            </p>
          </div>
        </li>
      </ul>
    </div>

    <div class="section-shell hero-enter hero-delay-3 mt-10 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-6">
      <span class="mono-label">{{ t.hero.links }}</span>
      <nav :aria-label="t.a11y.socialNav" class="flex items-center gap-7">
        <a
          :href="site.github"
          target="_blank"
          rel="noopener noreferrer"
          class="underline-grow mono-label inline-flex items-center gap-2 transition-colors duration-200 hover:text-gold-light"
        >
          <BrandIcon name="github" :size="14" />
          GitHub
        </a>
        <a
          :href="site.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="underline-grow mono-label inline-flex items-center gap-2 transition-colors duration-200 hover:text-gold-light"
        >
          <BrandIcon name="linkedin" :size="14" />
          LinkedIn
        </a>
      </nav>
    </div>
  </section>
</template>
