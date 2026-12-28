<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowUpRight } from './components/icons.js'
import { site } from './data/site.js'
import { useI18n } from './i18n/index.js'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import StackSection from './components/StackSection.vue'
import CertificationsSection from './components/CertificationsSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import AmbientBackground from './components/AmbientBackground.vue'

const { locale, setLocale, supportedLocales, t } = useI18n()

const nameParts = computed(() => {
  const parts = site.name.trim().split(/\s+/)
  const surnameCount = parts.length >= 3 ? 2 : parts.length === 2 ? 1 : 0
  return {
    given: parts.slice(0, parts.length - surnameCount).join(' '),
    surnames: parts.slice(parts.length - surnameCount).join(' '),
  }
})

const progress = ref(0)
const menuOpen = ref(false)
const headerRef = ref(null)
const navItems = computed(() => [
  { href: '#proyectos', label: t.value.nav.projects, index: '01' },
  { href: '#stack', label: t.value.nav.stack, index: '02' },
  { href: '#certificaciones', label: t.value.nav.certifications, index: '03' },
  { href: '#sobre-mi', label: t.value.nav.about, index: '04' },
  { href: '#contacto', label: t.value.nav.contact, index: '05' },
])
let observer = null
let ticking = false

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  progress.value = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
  ticking = false
}

function onScroll() {
  if (!ticking) {
    ticking = true
    requestAnimationFrame(updateProgress)
  }
}

onMounted(() => {
  const targets = document.querySelectorAll('[data-reveal]')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'))
  } else {
    observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            activeObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -8% 0px' },
    )
    targets.forEach((el) => observer.observe(el))
  }

  updateProgress()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  window.addEventListener('keydown', onGlobalKeydown)
  window.addEventListener('click', onGlobalClick)
})

function onGlobalKeydown(event) {
  if (event.key === 'Escape') menuOpen.value = false
}

function onGlobalClick(event) {
  if (menuOpen.value && !headerRef.value?.contains(event.target)) {
    menuOpen.value = false
  }
}

onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('keydown', onGlobalKeydown)
  window.removeEventListener('click', onGlobalClick)
})
</script>

<template>
  <div class="min-h-screen bg-base text-ink">
    <div class="scroll-progress" :style="{ '--scroll-progress': progress }" aria-hidden="true"></div>
    <AmbientBackground />

    <div class="relative z-10">
      <a
        href="#contenido"
        class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:border focus:border-gold focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-[12px] focus:uppercase focus:tracking-[0.16em] focus:text-ink"
      >
        {{ t.a11y.skip }}
      </a>

      <header
        ref="headerRef"
        class="fixed inset-x-0 top-0 z-40 border-b hairline bg-[rgba(11,11,12,0.92)] backdrop-blur-sm"
      >
        <div class="section-shell flex h-16 items-center justify-between gap-2">
          <a
            href="#inicio"
            class="flex min-w-0 items-baseline font-serif italic text-[14px] leading-none tracking-[-0.01em] text-ink sm:text-[18px] md:text-[22px]"
            :aria-label="t.a11y.backToTop(site.name)"
            @click="menuOpen = false"
          >
            <span class="truncate">
              {{ nameParts.given }}<span v-if="nameParts.surnames" class="text-gold-light">&nbsp;{{ nameParts.surnames }}</span>
            </span><span class="not-italic text-gold">.</span>
          </a>

          <div class="flex shrink-0 items-center gap-3 sm:gap-5">
            <div
              class="flex items-center gap-1 border-l hairline pl-3 sm:pl-5"
              role="group"
              :aria-label="t.a11y.language"
            >
              <button
                v-for="code in supportedLocales"
                :key="code"
                type="button"
                :lang="code"
                :aria-pressed="locale === code"
                class="border-b px-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                :class="
                  locale === code
                    ? 'border-gold text-gold-light'
                    : 'border-transparent text-muted hover:text-ink'
                "
                @click="setLocale(code)"
              >
                {{ code }}
              </button>
            </div>

            <button
              type="button"
              :aria-expanded="menuOpen"
              aria-controls="main-menu"
              :aria-label="menuOpen ? t.a11y.closeMenu : t.a11y.openMenu"
              class="inline-flex h-10 w-10 items-center justify-center border hairline text-ink transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              @click="menuOpen = !menuOpen"
            >
              <span class="relative block h-3 w-5" aria-hidden="true">
                <span
                  class="absolute left-0 top-0 h-px w-5 bg-current transition-all duration-300"
                  :class="menuOpen ? 'top-[6px] rotate-45' : ''"
                ></span>
                <span
                  class="absolute left-0 top-[6px] h-px w-5 bg-current transition-opacity duration-200"
                  :class="menuOpen ? 'opacity-0' : ''"
                ></span>
                <span
                  class="absolute left-0 top-[12px] h-px w-5 bg-current transition-all duration-300"
                  :class="menuOpen ? 'top-[6px] -rotate-45' : ''"
                ></span>
              </span>
            </button>
          </div>
        </div>

        <Transition name="menu-drop">
          <nav
            v-if="menuOpen"
            id="main-menu"
            :aria-label="t.a11y.mainNav"
            class="border-t hairline bg-[rgba(11,11,12,0.97)] backdrop-blur-sm"
          >
            <div class="section-shell py-3">
              <a
                v-for="item in navItems"
                :key="item.href"
                :href="item.href"
                class="group flex items-baseline justify-between gap-4 border-b hairline py-4 transition-colors duration-200 last:border-b-0 hover:text-gold-light focus-visible:text-gold-light focus-visible:outline-none"
                @click="menuOpen = false"
              >
                <span class="flex items-baseline gap-5">
                  <span class="font-mono text-[10px] tracking-[0.14em] text-muted transition-colors duration-200 group-hover:text-gold">
                    {{ item.index }}
                  </span>
                  <span class="font-serif text-[22px] leading-none tracking-[-0.01em]">
                    {{ item.label }}
                  </span>
                </span>
                <ArrowUpRight
                  :size="16"
                  :stroke-width="1.4"
                  aria-hidden="true"
                  class="shrink-0 text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                />
              </a>
            </div>
          </nav>
        </Transition>
      </header>

      <main id="contenido">
        <HeroSection />
        <ProjectsSection />
        <StackSection />
        <CertificationsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  </div>
</template>
