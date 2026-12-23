import { ref, watch } from 'vue'
import { messages } from './messages'

export const SUPPORTED_LOCALES = ['fr', 'en']
export const DEFAULT_LOCALE = 'fr'
export const LOCALE_OPTIONS = {
  fr: { short: 'FR', name: 'Français' },
  en: { short: 'EN', name: 'English' },
}

const STORAGE_KEY = 'portfolio-locale'

const isSupportedLocale = (value) => SUPPORTED_LOCALES.includes(value)

const readStoredLocale = () => {
  if (typeof window === 'undefined') return DEFAULT_LOCALE
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isSupportedLocale(stored) ? stored : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

export const locale = ref(readStoredLocale())

const resolveMessage = (dictionary, key) => {
  let current = dictionary
  for (const part of key.split('.')) {
    if (current == null) return undefined
    current = current[part]
  }
  return typeof current === 'string' ? current : undefined
}

/**
 * Traduit une clé de message. Les paramètres `{nom}` sont remplacés par `params.nom`.
 * Repli sur le français puis sur la clé elle-même si la traduction est absente.
 */
export const t = (key, params = {}) => {
  const template =
    resolveMessage(messages[locale.value], key) ??
    resolveMessage(messages[DEFAULT_LOCALE], key) ??
    key

  return template.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match,
  )
}

const applyDocumentLocale = () => {
  if (typeof document === 'undefined') return

  const { meta } = messages[locale.value] ?? messages[DEFAULT_LOCALE]
  const root = document.documentElement
  root.lang = locale.value

  document.title = meta.title

  const setMeta = (attribute, value, content) => {
    const element = document.head.querySelector(`meta[${attribute}="${value}"]`)
    if (element) element.setAttribute('content', content)
  }

  setMeta('name', 'description', meta.description)
  setMeta('property', 'og:locale', meta.ogLocale)
  setMeta('property', 'og:title', meta.ogTitle)
  setMeta('property', 'og:description', meta.ogDescription)
}

watch(locale, applyDocumentLocale, { immediate: true })

export const setLocale = (next) => {
  if (!isSupportedLocale(next) || next === locale.value) return
  locale.value = next
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Stockage indisponible (navigation privée…) : la langue reste active pour la session.
  }
}

export const toggleLocale = () => {
  setLocale(locale.value === 'fr' ? 'en' : 'fr')
}

export const useI18n = () => ({ locale, t, setLocale, toggleLocale })
