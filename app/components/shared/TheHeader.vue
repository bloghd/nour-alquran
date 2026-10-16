<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from '~/composables/useI18n'
import GlobalSearchModal from '~/components/shared/GlobalSearchModal.vue'

const { locale, toggleLocale, initLocale, t } = useI18n()

const isMobileMenuOpen = ref(false)
const isSearchOpen = ref(false)

onMounted(() => {
  initLocale()
})

const navLinks = [
  { nameKey: 'navHome', to: '/' },
  { nameKey: 'navQuran', to: '/quran' },
  { nameKey: 'navRadio', to: '/radio' },
  { nameKey: 'navHadith', to: '/hadith' },
  { nameKey: 'navPrayer', to: '/prayer-times' },
  { nameKey: 'navQibla', to: '/qibla' },
  { nameKey: 'navAdhkar', to: '/adhkar' },
  { nameKey: 'navSettings', to: '/settings' },
]

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-sand-50/95 dark:bg-sand-900/95 backdrop-blur border-b border-sand-200 dark:border-neutral-800 transition-colors">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- الشعار -->
        <NuxtLink to="/" class="flex items-center gap-3 group focus-visible:rounded-md p-1">
          <div class="w-10 h-10 rounded-xl bg-primary-900 text-gold-400 flex items-center justify-center font-bold text-xl shadow-sm border border-gold-500/30">
            ن
          </div>
          <div class="flex flex-col">
            <span class="font-bold text-lg text-primary-950 dark:text-sand-50 tracking-wide">{{ t.platformTitle }}</span>
            <span class="text-[10px] text-neutral-500 dark:text-neutral-400">{{ t.platformSubtitle }}</span>
          </div>
        </NuxtLink>

        <!-- روابط سطح المكتب -->
        <nav class="hidden lg:flex items-center gap-1" aria-label="التنقل الأساسي">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-2.5 py-1.5 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-primary-800 dark:hover:text-sand-50 hover:bg-sand-100 dark:hover:bg-sand-800/60 transition-colors"
            active-class="!text-primary-900 dark:!text-gold-400 !bg-primary-50 dark:!bg-sand-800 font-bold"
          >
            {{ (t as any)[link.nameKey] }}
          </NuxtLink>
        </nav>

        <!-- أزرار الإجراءات (تبديل اللغة + بحث + قائمة الموبايل) -->
        <div class="flex items-center gap-2">
          <!-- زر تبديل اللغة الفوري -->
          <button
            type="button"
            class="px-2.5 py-1.5 rounded-xl bg-sand-100 dark:bg-sand-800 text-neutral-700 dark:text-sand-200 hover:bg-primary-100 text-xs font-bold transition-colors flex items-center gap-1"
            :aria-label="locale === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'"
            @click="toggleLocale"
          >
            <span>🌐</span>
            <span>{{ locale === 'ar' ? 'English' : 'عربي' }}</span>
          </button>

          <!-- زر البحث الشامل -->
          <button
            type="button"
            class="p-2 rounded-xl bg-sand-100 dark:bg-sand-800 text-neutral-700 dark:text-neutral-300 hover:bg-primary-100 transition-colors flex items-center gap-1.5 text-xs font-semibold"
            aria-label="البحث في المنصة"
            @click="isSearchOpen = true"
          >
            <span>🔍</span>
            <span class="hidden sm:inline">{{ t.globalSearch }}</span>
          </button>

          <!-- زر قائمة الموبايل -->
          <button
            type="button"
            class="p-2 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-sand-100 dark:hover:bg-sand-800 focus:outline-none lg:hidden"
            :aria-expanded="isMobileMenuOpen"
            aria-label="القائمة"
            @click="toggleMobileMenu"
          >
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- قائمة الموبايل -->
      <div v-show="isMobileMenuOpen" class="lg:hidden py-3 border-t border-sand-200 dark:border-neutral-800">
        <nav class="flex flex-col gap-1" aria-label="التنقل عبر الموبايل">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-4 py-2 rounded-lg text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-sand-100 dark:hover:bg-sand-800 transition-colors"
            active-class="!text-primary-900 dark:!text-gold-400 !bg-primary-50 dark:!bg-sand-800 font-bold"
            @click="isMobileMenuOpen = false"
          >
            {{ (t as any)[link.nameKey] }}
          </NuxtLink>
        </nav>
      </div>
    </div>

    <GlobalSearchModal :is-open="isSearchOpen" @close="isSearchOpen = false" />
  </header>
</template>
