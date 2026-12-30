<script setup>
import { computed, ref } from 'vue'
import { site } from '../data/site.js'
import { useI18n } from '../i18n/index.js'

const { t } = useI18n()
const spotifyLoaded = ref(false)
const paragraphs = computed(() =>
  t.value.about.paragraphs.map((text) => text.replace('{location}', site.location)),
)
</script>

<template>
  <section id="sobre-mi" aria-labelledby="sobre-mi-title" class="section-pad border-b hairline" data-reveal>
    <div class="section-shell">
      <div class="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <p class="section-label">{{ t.about.label }}</p>
          <h2 id="sobre-mi-title" class="mt-6 text-center font-serif text-[clamp(2.25rem,5vw,3.25rem)] leading-[1.1] tracking-[-0.02em] md:text-left">
            {{ t.about.title }}
          </h2>
          <p class="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-light">
            — {{ t.about.quoteAuthor }}
          </p>
        </div>

        <div class="max-w-prose">
          <p
            v-for="(paragraph, index) in paragraphs"
            :key="index"
            class="text-[17px] leading-[1.7]"
            :class="index === 0 ? 'text-ink' : 'mt-6 text-muted'"
          >
            {{ paragraph }}
          </p>

          <div class="mt-10 border-t hairline pt-6">
            <p class="mono-label text-center md:text-left">{{ t.about.interests }}</p>
            <ul class="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-2 font-mono text-[12px] uppercase tracking-[0.16em] text-ink md:justify-start">
              <li v-for="(interest, index) in t.about.interestList" :key="interest" class="flex items-center gap-3">
                <span>{{ interest }}</span>
                <span v-if="index < t.about.interestList.length - 1" class="text-muted" aria-hidden="true">/</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-16 border-t hairline pt-8 md:mt-20">
        <h3 class="mono-label">{{ t.about.playlist }}</h3>
        <p class="mt-3 text-[15px] leading-[1.7] text-muted">
          {{ t.about.playlistDescription }}
        </p>
        <div class="relative mt-5 overflow-hidden border hairline bg-surface/40 p-2">
          <iframe
            class="block w-full rounded-[12px] transition-opacity duration-500"
            :class="{ 'opacity-0': !spotifyLoaded }"
            src="https://open.spotify.com/embed/playlist/1iPQLUIL2k7lKVCc871p5d?utm_source=generator&amp;theme=0&amp;si=d11ef92ae1ab47b6"
            :title="t.about.playlist"
            width="100%"
            height="400"
            frameborder="0"
            allowfullscreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            @load="spotifyLoaded = true"
          ></iframe>
          <Transition name="fade">
            <div
              v-if="!spotifyLoaded"
              class="skeleton absolute inset-2 rounded-[12px]"
              role="status"
              :aria-label="t.a11y.loading"
            ></div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>
