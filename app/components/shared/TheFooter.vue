<script setup lang="ts">
import { useI18n } from '~/composables/useI18n'
const { t } = useI18n()
</script>

<template>
  <footer class="bg-primary-950 text-sand-100 mt-auto border-t border-primary-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div class="flex items-center gap-3 mb-3">
            <div class="w-8 h-8 rounded-lg bg-sand-50 text-primary-950 flex items-center justify-center font-bold">ن</div>
            <h2 class="text-lg font-bold text-sand-50">{{ t.platformTitle }}</h2>
          </div>
          <p class="text-sm text-sand-300 leading-relaxed">
            {{ t.footerDesc }}
          </p>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-gold-400 tracking-wider uppercase mb-3">{{ t.quickLinks }}</h3>
          <ul class="space-y-2 text-sm text-sand-300">
            <li><NuxtLink to="/quran" class="hover:text-sand-50 transition-colors">{{ t.navQuran }}</NuxtLink></li>
            <li><NuxtLink to="/radio" class="hover:text-sand-50 transition-colors">{{ t.navRadio }}</NuxtLink></li>
            <li><NuxtLink to="/hadith" class="hover:text-sand-50 transition-colors">{{ t.navHadith }}</NuxtLink></li>
            <li><NuxtLink to="/prayer-times" class="hover:text-sand-50 transition-colors">{{ t.navPrayer }} & {{ t.navQibla }}</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-gold-400 tracking-wider uppercase mb-3">{{ t.contentIntegrity }}</h3>
          <p class="text-xs text-sand-300 leading-relaxed">
            {{ t.privacyDesc }}
          </p>
          <div class="mt-4 text-xs text-sand-400">
            {{ t.footerRights }} © {{ new Date().getFullYear() }}
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
