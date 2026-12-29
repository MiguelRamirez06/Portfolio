<script setup>
import { onMounted, ref } from 'vue'
import { ArrowUpRight, BadgeCheck } from './icons.js'
import { useI18n } from '../i18n/index.js'

const { t, locale } = useI18n()
const loadedMedia = ref({})
const mediaEls = {}

function setMediaRef(el, key) {
  if (el) mediaEls[key] = el
  else delete mediaEls[key]
}

function markLoaded(key) {
  if (loadedMedia.value[key]) return
  loadedMedia.value = { ...loadedMedia.value, [key]: true }
}

onMounted(() => {
  Object.entries(mediaEls).forEach(([key, el]) => {
    if (el?.complete) markLoaded(key)
  })
})

const certifications = [
  {
    id: 'aws-ccp',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    badge: '/images/AWS/aws-ccp-badge.png',
    certificate: '/images/AWS/1776479493308.webp',
    credentialId: 'bed4a6b306004220beb35c0ce5f5a869',
    issued: { es: 'Abr. 2026', en: 'Apr 2026' },
    expires: { es: 'Abr. 2029', en: 'Apr 2029' },
    url: 'https://www.credly.com/badges/fe646fbe-120e-4061-922c-62851df90c5b/linked_in?t=tdnqzr',
  },
]
</script>

<template>
  <section id="certificaciones" aria-labelledby="certificaciones-title" class="section-pad border-b hairline" data-reveal>
    <div class="section-shell">
      <p class="section-label">{{ t.certifications.label }}</p>
      <h2 id="certificaciones-title" class="mt-6 text-center font-serif text-[clamp(2.25rem,5vw,3.25rem)] leading-[1.1] tracking-[-0.02em] md:text-left">
        {{ t.certifications.title }}
      </h2>
      <p class="mt-5 max-w-prose text-[16px] text-muted">
        {{ t.certifications.intro }}
      </p>

      <div class="mt-14 border-t hairline md:mt-20">
        <article
          v-for="cert in certifications"
          :key="cert.id"
          class="grid gap-8 border-b hairline py-10 md:grid-cols-[168px_minmax(0,1fr)] md:items-start md:gap-10 lg:grid-cols-[200px_minmax(0,1fr)_minmax(280px,0.95fr)]"
        >
          <a
            :href="cert.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group mx-auto block w-full max-w-[180px] md:mx-0"
            :aria-label="`${t.certifications.verify}: ${cert.name}`"
          >
            <div class="relative aspect-square overflow-hidden border hairline bg-surface p-5 transition-colors duration-300 group-hover:border-gold/40">
              <img
                :ref="(el) => setMediaRef(el, cert.id + '-badge')"
                :src="cert.badge"
                :alt="t.certifications.badgeAlt.replace('{name}', cert.name)"
                width="600"
                height="600"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-contain transition-[opacity,transform] duration-500 group-hover:scale-[1.03]"
                :class="{ 'opacity-0': !loadedMedia[cert.id + '-badge'] }"
                @load="markLoaded(cert.id + '-badge')"
                @error="markLoaded(cert.id + '-badge')"
              />
              <Transition name="fade">
                <div
                  v-if="!loadedMedia[cert.id + '-badge']"
                  class="skeleton absolute inset-0"
                  aria-hidden="true"
                ></div>
              </Transition>
            </div>
          </a>

          <div class="min-w-0">
            <p class="mono-label flex items-center gap-2 text-gold">
              <BadgeCheck :size="14" :stroke-width="1.5" aria-hidden="true" />
              <span>{{ cert.issuer }}</span>
            </p>
            <h3 class="mt-4 font-serif text-[28px] leading-[1.15] tracking-[-0.02em] text-ink md:text-[34px]">
              {{ cert.name }}
            </h3>

            <dl class="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <dt class="mono-label">{{ t.certifications.credentialId }}</dt>
                <dd class="mt-2 font-mono text-[12px] leading-relaxed tracking-[0.02em] text-ink/85 break-all">
                  {{ cert.credentialId }}
                </dd>
              </div>
              <div>
                <dt class="mono-label">{{ t.certifications.issued }}</dt>
                <dd class="mt-2 text-[15px] text-ink/85">{{ locale === 'en' ? cert.issued.en : cert.issued.es }}</dd>
              </div>
              <div>
                <dt class="mono-label">{{ t.certifications.expires }}</dt>
                <dd class="mt-2 text-[15px] text-ink/85">{{ locale === 'en' ? cert.expires.en : cert.expires.es }}</dd>
              </div>
            </dl>

            <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t hairline pt-5">
              <a
                :href="cert.url"
                target="_blank"
                rel="noopener noreferrer"
                class="underline-grow mono-label inline-flex items-center gap-2 text-ink transition-colors duration-200 hover:text-gold-light"
              >
                <span>{{ t.certifications.verify }}</span>
                <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
              </a>
              <a
                :href="cert.certificate"
                target="_blank"
                rel="noopener noreferrer"
                class="underline-grow mono-label inline-flex items-center gap-2 text-muted transition-colors duration-200 hover:text-gold-light"
              >
                <span>{{ t.certifications.viewCertificate }}</span>
                <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <a
            :href="cert.certificate"
            target="_blank"
            rel="noopener noreferrer"
            class="group relative block overflow-hidden border hairline bg-surface"
            :aria-label="`${t.certifications.viewCertificate}: ${cert.name}`"
          >
            <img
              :ref="(el) => setMediaRef(el, cert.id + '-certificate')"
              :src="cert.certificate"
              :alt="t.certifications.certificateAlt.replace('{name}', cert.name)"
              width="1056"
              height="816"
              loading="lazy"
              decoding="async"
              class="block aspect-[1056/816] h-auto w-full object-cover transition-[opacity,transform] duration-500 group-hover:scale-[1.01]"
              :class="{ 'opacity-0': !loadedMedia[cert.id + '-certificate'] }"
              @load="markLoaded(cert.id + '-certificate')"
              @error="markLoaded(cert.id + '-certificate')"
            />
            <Transition name="fade">
              <div
                v-if="!loadedMedia[cert.id + '-certificate']"
                class="skeleton absolute inset-0"
                aria-hidden="true"
              ></div>
            </Transition>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
