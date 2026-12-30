<script setup>
import { computed } from 'vue'
import {
  Cloud,
  Coffee,
  Database,
  KeyRound,
  Layout,
  ScanEye,
  Server,
  Smartphone,
  Wrench,
  Workflow,
} from './icons.js'
import { stackIcons } from '../data/stackIcons.js'
import { useI18n } from '../i18n/index.js'

const { t } = useI18n()
const icons = {
  server: Server,
  layout: Layout,
  mobile: Smartphone,
  database: Database,
  cloud: Cloud,
  wrench: Wrench,
}
const conceptIcons = {
  Java: Coffee,
  'Agile/SCRUM': Workflow,
  Autenticación: KeyRound,
  Authentication: KeyRound,
  'Accesibilidad web': ScanEye,
  'Web accessibility': ScanEye,
  'Modelado relacional': Workflow,
  'Relational modeling': Workflow,
}
const groups = computed(() =>
  t.value.stack.groups.map((group) => ({
    ...group,
    iconComponent: icons[group.icon],
    items: group.items.map((name) => ({
      name,
      brand: stackIcons[name] ?? null,
      icon: conceptIcons[name] ?? null,
    })),
  })),
)
</script>

<template>
  <section id="stack" aria-labelledby="stack-title" class="section-pad border-b hairline" data-reveal>
    <div class="section-shell">
      <p class="section-label">{{ t.stack.label }}</p>
      <h2 id="stack-title" class="mt-6 text-center font-serif text-[clamp(2.25rem,5vw,3.25rem)] leading-[1.1] tracking-[-0.02em] md:text-left">
        {{ t.stack.title }}
      </h2>
      <p class="mt-5 max-w-prose text-[16px] text-muted">
        {{ t.stack.intro }}
      </p>

      <div class="mt-14 grid gap-6 md:mt-20 md:grid-cols-2">
        <div
          v-for="group in groups"
          :key="group.label"
          class="group/card border hairline bg-surface/40 p-6 transition-colors duration-300 hover:border-gold/40 sm:p-7"
        >
          <div class="relative flex items-center justify-between border-b hairline pb-5">
            <component
              :is="group.iconComponent"
              :size="16"
              :stroke-width="1.4"
              aria-hidden="true"
              class="shrink-0 text-gold"
            />
            <h3 class="absolute left-1/2 -translate-x-1/2 text-center mono-label text-ink">{{ group.label }}</h3>
            <span class="mono-label text-muted/60">{{ String(group.items.length).padStart(2, '0') }}</span>
          </div>

          <ul class="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <li
              v-for="item in group.items"
              :key="item.name"
              class="flex items-center gap-3 border hairline bg-base/40 px-3 py-2.5 transition-colors duration-200 hover:border-gold/30"
            >
              <span class="flex h-7 w-7 shrink-0 items-center justify-center">
                <svg
                  v-if="item.brand"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  class="h-[18px] w-[18px] text-muted transition-colors duration-200 group-hover/card:text-ink"
                >
                  <path :d="item.brand.path" />
                </svg>
                <component
                  :is="item.icon"
                  v-else-if="item.icon"
                  :size="18"
                  :stroke-width="1.6"
                  aria-hidden="true"
                  class="text-muted transition-colors duration-200 group-hover/card:text-ink"
                />
                <span v-else class="h-1.5 w-1.5 rounded-full bg-gold/70" aria-hidden="true"></span>
              </span>
              <span class="font-mono text-[11px] uppercase tracking-[0.1em] text-ink">{{ item.name }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
