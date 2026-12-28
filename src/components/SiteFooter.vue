<script setup>
import { site } from '../data/site.js'
import { useI18n } from '../i18n/index.js'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="section-pad py-10 md:py-12">
    <div class="section-shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p class="mono-label">{{ t.footer.built }}</p>
      <p class="mono-label">© {{ year }} {{ site.name }}</p>
    </div>
  </footer>
</template>
