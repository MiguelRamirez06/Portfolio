import { createApp } from 'vue'
import Particles from '@tsparticles/vue3'
import { loadSlim } from '@tsparticles/slim'
import App from './App.vue'
import { applyDocumentMeta, locale } from './i18n/index.js'
import './styles/main.css'

document.documentElement.classList.add('js-reveal')
applyDocumentMeta(locale.value)

const app = createApp(App)
app.use(Particles, {
  init: async (engine) => {
    await loadSlim(engine)
  },
})
app.mount('#app')
