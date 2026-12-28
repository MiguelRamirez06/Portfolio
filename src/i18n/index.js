import { computed, ref } from 'vue'
import { site } from '../data/site.js'
import { messages } from './messages.js'

export const supportedLocales = ['es', 'en']

const STORAGE_KEY = 'portfolio-locale'

function detectLocale() {
  if (typeof window === 'undefined') return 'es'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (supportedLocales.includes(saved)) return saved
  } catch {
    // Almacenamiento bloqueado: se usa el idioma del navegador.
  }
  const browserLang = window.navigator.language?.slice(0, 2)
  return supportedLocales.includes(browserLang) ? browserLang : 'es'
}

export const locale = ref(detectLocale())

/** Resuelve campos localizados ({ es, en }) o valores planos como texto. */
export function localize(value, lang = locale.value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value[lang] ?? value.es ?? Object.values(value)[0] ?? ''
  }
  return value ?? ''
}

export function applyDocumentMeta(lang) {
  if (typeof document === 'undefined' || !messages[lang]) return
  const meta = messages[lang].meta
  const title = `Portfolio - ${site.name}`
  const metaTitle = `${site.name} — ${meta.titleSuffix}`
  const description = meta.description
    .replace('{name}', site.name)
    .replace('{location}', site.location)

  document.documentElement.lang = lang
  document.title = title

  const setMeta = (selector, content) => {
    const tag = document.querySelector(selector)
    if (tag) tag.setAttribute('content', content)
  }

  setMeta('meta[name="description"]', description)
  setMeta('meta[property="og:locale"]', meta.locale)
  setMeta('meta[property="og:title"]', metaTitle)
  setMeta('meta[property="og:description"]', meta.ogDescription)
  setMeta('meta[name="twitter:title"]', metaTitle)
  setMeta('meta[name="twitter:description"]', meta.ogDescription)
}

export function useI18n() {
  const t = computed(() => messages[locale.value])

  function setLocale(next) {
    if (!supportedLocales.includes(next) || next === locale.value) return
    locale.value = next
    try {
      if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Sin persistencia: el idioma aplica solo a esta sesión.
    }
    applyDocumentMeta(next)
  }

  return { locale, t, setLocale, localize, supportedLocales }
}
