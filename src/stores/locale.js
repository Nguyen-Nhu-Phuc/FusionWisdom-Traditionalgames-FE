import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { translations } from '@/i18n/translations'

const STORAGE_KEY = 'folk_games_locale'

export const useLocaleStore = defineStore('locale', () => {
  const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
  const current = ref(saved === 'en' || saved === 'vi' ? saved : 'vi')

  if (typeof document !== 'undefined') {
    document.documentElement.lang = current.value
  }

  function setLocale(lang) {
    if (lang !== 'vi' && lang !== 'en') return
    current.value = lang
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, lang)
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
    }
  }

  function toggleLocale() {
    setLocale(current.value === 'vi' ? 'en' : 'vi')
  }

  const dict = computed(() => translations[current.value] || translations.vi)

  function translateFeature(rawFeature) {
    if (!rawFeature) return ''
    const normalized = rawFeature.trim().toLowerCase()
    const map = dict.value.features || {}
    return map[normalized] || rawFeature.replace(/-/g, ' ')
  }

  return {
    current,
    dict,
    setLocale,
    toggleLocale,
    translateFeature,
  }
})
