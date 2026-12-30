<script setup>
import { site } from '../data/site.js'
import { useI18n } from '../i18n/index.js'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="section-pad py-10 md:py-12">
    <div class="section-shell flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
      <p class="mono-label">{{ t.footer.built }}</p>
      <p class="mono-label">© {{ year }} {{ site.name }}</p>
    </div>
  </footer>
</template>
