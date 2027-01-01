<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Mail, Share2 } from './icons.js'
import { site } from '../data/site.js'
import { useI18n } from '../i18n/index.js'
import BrandIcon from './BrandIcon.vue'

const { t } = useI18n()
const photoLoaded = ref(false)
const photoFlipped = ref(false)
const shareFeedback = ref(false)
let shareTimer = null
const mobilePhotoRef = ref(null)
const heroSectionRef = ref(null)
const nameScrollProgress = ref(0)
let nameScrollFrame = null

function updateNameScroll() {
  nameScrollFrame = null
  const section = heroSectionRef.value
  if (!section) return

  const rect = section.getBoundingClientRect()
  const distance = Math.min(Math.max(window.innerHeight * 0.38, 220), 420)
  nameScrollProgress.value = Math.min(1, Math.max(0, -rect.top / distance))
}

function onNameScroll() {
  if (nameScrollFrame !== null) return
  nameScrollFrame = window.requestAnimationFrame(updateNameScroll)
}

function togglePhotoFlip(e) {
  if (photoFlipped.value && e?.currentTarget?.contains?.(document.activeElement)) {
    e.currentTarget.focus()
  }
  photoFlipped.value = !photoFlipped.value
}

function fallbackCopy(text) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(area)
  if (!ok) throw new Error('copy failed')
}

function showCopiedFeedback() {
  shareFeedback.value = true
  clearTimeout(shareTimer)
  shareTimer = setTimeout(() => {
    shareFeedback.value = false
  }, 2200)
}

async function shareSite() {
  const url =
    site.url && !site.url.includes('tu-dominio')
      ? site.url
      : typeof window !== 'undefined' && /^https?:/.test(window.location?.protocol || '')
        ? window.location.origin
        : site.url
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: site.name, url })
      return
    } catch (err) {
      if (err && err.name === 'AbortError') return
    }
  }
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url)
    } else {
      fallbackCopy(url)
    }
    showCopiedFeedback()
  } catch {
    fallbackCopy(url)
    showCopiedFeedback()
  }
}

onBeforeUnmount(() => {
  clearTimeout(shareTimer)
  if (nameScrollFrame !== null) window.cancelAnimationFrame(nameScrollFrame)
  window.removeEventListener('scroll', onNameScroll)
  window.removeEventListener('resize', onNameScroll)
})
const shareLabel = computed(() => (shareFeedback.value ? t.value.hero.linkCopied : t.value.hero.shareSite))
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
  updateNameScroll()
  window.addEventListener('scroll', onNameScroll, { passive: true })
  window.addEventListener('resize', onNameScroll)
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
    ref="heroSectionRef"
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
            class="hero-name-title mt-8 font-serif text-[clamp(2.75rem,11vw,4rem)] leading-[0.98] tracking-[-0.03em] text-ink sm:text-[clamp(3.25rem,8vw,4.5rem)]"
            :style="{ '--name-scroll-progress': nameScrollProgress }"
          >
            <span class="hero-name-given block">
              <span class="hero-name-scroll block">{{ nameParts.given }}</span>
            </span>
            <span class="hero-name-surnames mt-1 block text-gold-light">
              <span class="hero-name-scroll block">{{ nameParts.surnames }}</span>
            </span>
          </h1>

          <p class="hero-enter hero-delay-1 mt-5 mx-auto max-w-[28rem] text-center font-mono text-[11px] uppercase tracking-[0.16em] leading-[1.9] text-muted sm:mt-4 sm:max-w-none sm:text-[13px] sm:leading-[1.8] lg:mx-0 lg:text-left">
            {{ site.role }} <span class="text-gold/60" aria-hidden="true">·</span> {{ site.location }}
          </p>
        </div>

        <figure class="hero-enter order-2 mx-auto mt-2 w-full max-w-[240px] sm:max-w-[300px] lg:hidden">
          <div class="hero-portrait">
            <div
              role="button"
              tabindex="0"
              class="portrait-flip-btn relative block w-full cursor-pointer"
              :class="{ 'is-flipped': photoFlipped }"
              :aria-pressed="photoFlipped"
              :aria-label="t.hero.photoFlipLabel"
              :title="t.hero.photoFlipLabel"
              @click="togglePhotoFlip"
              @keydown.enter.prevent="togglePhotoFlip"
              @keydown.space.prevent="togglePhotoFlip"
            >
              <div class="portrait-flip-inner aspect-[4/5] w-full sm:aspect-[3/4]">
                <div class="portrait-face" :aria-hidden="photoFlipped">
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
                <div
                  class="portrait-face portrait-face-back"
                  :aria-hidden="!photoFlipped"
                  :inert="photoFlipped ? undefined : ''"
                >
                  <span class="portrait-signature-frame" aria-hidden="true"></span>
                  <div class="relative z-[1] flex flex-col items-center text-center">
                    <p class="portrait-signature m-0 text-[26px] leading-[1.12]">
                      <span class="block">{{ nameParts.given }}</span>
                      <span class="block">{{ nameParts.surnames }}</span>
                    </p>
                    <span class="mt-3 mb-5 block h-px w-16 bg-gold/50" aria-hidden="true"></span>
                    <div class="flex items-center justify-center gap-2.5">
                      <a
                        :href="`mailto:${site.email}`"
                        class="btn-gold-fill inline-flex h-10 w-10 items-center justify-center p-0"
                        :aria-label="t.hero.backEmailAria"
                        :title="t.hero.backEmailAria"
                        @click.stop
                      >
                        <span><Mail :size="16" :stroke-width="1.6" aria-hidden="true" /></span>
                      </a>
                      <button
                        type="button"
                        class="btn-gold-fill inline-flex h-10 w-10 cursor-pointer items-center justify-center p-0"
                        :aria-label="shareLabel"
                        :title="shareLabel"
                        @click.stop="shareSite"
                      >
                        <span><Share2 :size="16" :stroke-width="1.6" aria-hidden="true" /></span>
                      </button>
                      <a
                        :href="site.telegram"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn-gold-fill inline-flex h-10 w-10 items-center justify-center p-0"
                        :aria-label="t.hero.backTelegramAria"
                        :title="t.hero.backTelegramAria"
                        @click.stop
                      >
                        <span><BrandIcon name="telegram" :size="16" /></span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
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
            <div
              role="button"
              tabindex="0"
              class="portrait-flip-btn relative block w-full cursor-pointer"
              :class="{ 'is-flipped': photoFlipped }"
              :aria-pressed="photoFlipped"
              :aria-label="t.hero.photoFlipLabel"
              :title="t.hero.photoFlipLabel"
              @click="togglePhotoFlip"
              @keydown.enter.prevent="togglePhotoFlip"
              @keydown.space.prevent="togglePhotoFlip"
            >
              <div class="portrait-flip-inner aspect-[3/4] w-full">
                <div class="portrait-face" :aria-hidden="photoFlipped">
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
                <div
                  class="portrait-face portrait-face-back"
                  :aria-hidden="!photoFlipped"
                  :inert="photoFlipped ? undefined : ''"
                >
                  <span class="portrait-signature-frame" aria-hidden="true"></span>
                  <div class="relative z-[1] flex flex-col items-center text-center">
                    <p class="portrait-signature m-0 text-[26px] leading-[1.12]">
                      <span class="block">{{ nameParts.given }}</span>
                      <span class="block">{{ nameParts.surnames }}</span>
                    </p>
                    <span class="mt-3 mb-5 block h-px w-16 bg-gold/50" aria-hidden="true"></span>
                    <div class="flex items-center justify-center gap-2.5">
                      <a
                        :href="`mailto:${site.email}`"
                        class="btn-gold-fill inline-flex h-10 w-10 items-center justify-center p-0"
                        :aria-label="t.hero.backEmailAria"
                        :title="t.hero.backEmailAria"
                        @click.stop
                      >
                        <span><Mail :size="16" :stroke-width="1.6" aria-hidden="true" /></span>
                      </a>
                      <button
                        type="button"
                        class="btn-gold-fill inline-flex h-10 w-10 cursor-pointer items-center justify-center p-0"
                        :aria-label="shareLabel"
                        :title="shareLabel"
                        @click.stop="shareSite"
                      >
                        <span><Share2 :size="16" :stroke-width="1.6" aria-hidden="true" /></span>
                      </button>
                      <a
                        :href="site.telegram"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn-gold-fill inline-flex h-10 w-10 items-center justify-center p-0"
                        :aria-label="t.hero.backTelegramAria"
                        :title="t.hero.backTelegramAria"
                        @click.stop
                      >
                        <span><BrandIcon name="telegram" :size="16" /></span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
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

    <div class="section-shell hero-enter hero-delay-3 mt-10 flex flex-col items-center justify-center gap-4 border-t hairline pt-6 text-center md:flex-row md:justify-between md:text-left">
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
