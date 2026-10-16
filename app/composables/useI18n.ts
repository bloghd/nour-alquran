import { ref, computed, watch } from 'vue'
import { translations } from '~/data/translations'

export type Locale = 'ar' | 'en'

const currentLocale = ref<Locale>('ar')

export function useI18n() {
  function initLocale() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('nour_locale') as Locale | null
      if (saved && (saved === 'ar' || saved === 'en')) {
        setLocale(saved)
      } else {
        setLocale('ar')
      }
    }
  }

  function setLocale(loc: Locale) {
    currentLocale.value = loc
    if (typeof window !== 'undefined') {
      localStorage.setItem('nour_locale', loc)
      document.documentElement.lang = loc
      document.documentElement.dir = loc === 'ar' ? 'rtl' : 'ltr'
    }
  }

  function toggleLocale() {
    setLocale(currentLocale.value === 'ar' ? 'en' : 'ar')
  }

  const t = computed(() => {
    return translations[currentLocale.value]
  })

  return {
    locale: computed(() => currentLocale.value),
    isRTL: computed(() => currentLocale.value === 'ar'),
    t,
    setLocale,
    toggleLocale,
    initLocale
  }
}
