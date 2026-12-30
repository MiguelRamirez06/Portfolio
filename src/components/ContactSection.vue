<script setup>
import { computed, onMounted, ref } from 'vue'
import { ArrowUpRight, FileText, Mail } from './icons.js'
import { site } from '../data/site.js'
import { useI18n } from '../i18n/index.js'
import BrandIcon from './BrandIcon.vue'

const { t } = useI18n()
const gifLoaded = ref(false)
const gifRef = ref(null)

onMounted(() => {
  if (gifRef.value?.complete) gifLoaded.value = true
})
const mailto = computed(
  () => `mailto:${site.email}?subject=${encodeURIComponent(t.value.contact.subject)}`,
)
</script>

<template>
  <section id="contacto" aria-labelledby="contacto-title" class="section-pad border-b hairline" data-reveal>
    <div class="section-shell">
      <div class="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <div>
          <p class="section-label">{{ t.contact.label }}</p>
          <h2
            id="contacto-title"
            class="mt-6 text-center font-serif text-[clamp(2.5rem,6vw,4rem)] leading-[1.08] tracking-[-0.025em] md:text-left"
          >
            {{ t.contact.title }}
          </h2>
          <p class="mt-6 max-w-prose text-[17px] text-muted">
            {{ t.contact.intro }}
          </p>

          <div class="mt-10 flex flex-col items-center gap-6 md:flex-row md:flex-wrap">
            <a
              :href="mailto"
              class="btn-gold-fill inline-flex min-h-[52px] items-center gap-3 px-8 font-mono text-[12px] uppercase tracking-[0.16em]"
            >
              <span class="inline-flex items-center gap-3">
                <Mail :size="15" :stroke-width="1.5" aria-hidden="true" />
                {{ t.contact.cta }}
              </span>
            </a>
            <a
              :href="site.telegram"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-gold-fill inline-flex min-h-[52px] items-center gap-3 px-8 font-mono text-[12px] uppercase tracking-[0.16em]"
            >
              <span class="inline-flex items-center gap-3">
                <BrandIcon name="telegram" :size="15" />
                {{ t.contact.telegramCta }}
              </span>
            </a>
            <span class="mono-label">{{ site.email }}</span>
          </div>
        </div>

        <figure class="relative border hairline bg-surface/40 p-2">
          <img
            ref="gifRef"
            src="/images/dev.gif"
            :alt="t.contact.devAlt"
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
            class="block aspect-[4/3] w-full object-cover transition-opacity duration-500"
            :class="{ 'opacity-0': !gifLoaded }"
            @load="gifLoaded = true"
            @error="gifLoaded = true"
          />
          <Transition name="fade">
            <div
              v-if="!gifLoaded"
              class="skeleton absolute inset-2 aspect-[4/3]"
              aria-hidden="true"
            ></div>
          </Transition>
        </figure>
      </div>

      <div class="mt-14 grid justify-items-center gap-6 border-t hairline pt-8 sm:grid-cols-2 lg:grid-cols-4 md:justify-items-start">
        <a
          :href="site.github"
          target="_blank"
          rel="noopener noreferrer"
          class="underline-grow mono-label inline-flex w-fit items-center gap-2.5 text-ink transition-colors duration-200 hover:text-gold-light"
        >
          <BrandIcon name="github" :size="15" />
          <span>GitHub</span>
          <ArrowUpRight :size="13" :stroke-width="1.5" aria-hidden="true" />
        </a>
        <a
          :href="site.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="underline-grow mono-label inline-flex w-fit items-center gap-2.5 text-ink transition-colors duration-200 hover:text-gold-light"
        >
          <BrandIcon name="linkedin" :size="15" />
          <span>LinkedIn</span>
          <ArrowUpRight :size="13" :stroke-width="1.5" aria-hidden="true" />
        </a>
        <a
          :href="site.telegram"
          target="_blank"
          rel="noopener noreferrer"
          class="underline-grow mono-label inline-flex w-fit items-center gap-2.5 text-ink transition-colors duration-200 hover:text-gold-light"
        >
          <BrandIcon name="telegram" :size="15" />
          <span>Telegram</span>
          <ArrowUpRight :size="13" :stroke-width="1.5" aria-hidden="true" />
        </a>
        <a
          :href="site.cv"
          download
          class="underline-grow mono-label inline-flex w-fit items-center gap-2.5 text-ink transition-colors duration-200 hover:text-gold-light"
        >
          <FileText :size="15" :stroke-width="1.5" aria-hidden="true" />
          <span>{{ t.contact.cv }}</span>
        </a>
      </div>
    </div>
  </section>
</template>
