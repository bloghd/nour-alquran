<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useQuran } from '~/composables/useQuran'
import { useI18n } from '~/composables/useI18n'

const { surahs, getLastRead } = useQuran()
const { t, locale } = useI18n()

const searchQuery = ref('')
const filterType = ref<'all' | 'meccan' | 'medinan'>('all')
const lastRead = ref<{ surahId: number; surahName: string; verseNumber: number } | null>(null)

onMounted(() => {
  lastRead.value = getLastRead()
})

const filteredSurahs = computed(() => {
  return surahs.filter(s => {
    const q = searchQuery.value.trim().toLowerCase()
    const matchesSearch = s.name.includes(q) || 
                          s.transliteration.toLowerCase().includes(q) ||
                          s.id.toString() === q
    const matchesType = filterType.value === 'all' || s.revelationType === filterType.value
    return matchesSearch && matchesType
  })
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <div class="text-center mb-8">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 mb-3">
        {{ t.quranTag }}
      </span>
      <h1 class="text-2xl sm:text-4xl font-extrabold text-primary-950 dark:text-sand-50 mb-3">
        {{ t.quranTitle }}
      </h1>
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed">
        {{ t.quranSubtitle }}
      </p>
    </div>

    <!-- بطاقة متابعة القراءة -->
    <div v-if="lastRead" class="mb-8 p-4 sm:p-5 rounded-2xl bg-gold-50 dark:bg-sand-800 border border-gold-300 dark:border-gold-600/30 flex items-center justify-between shadow-sm">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gold-500 text-primary-950 flex items-center justify-center font-bold text-lg">
          🔖
        </div>
        <div>
          <span class="text-xs font-semibold text-gold-700 dark:text-gold-400">{{ t.continueReading }}</span>
          <h2 class="text-base font-bold text-primary-950 dark:text-sand-50">{{ t.surahWord }} {{ lastRead.surahName }} ({{ lastRead.verseNumber }})</h2>
        </div>
      </div>
      <NuxtLink
        :to="`/quran/${lastRead.surahId}`"
        class="px-4 py-2 rounded-xl bg-primary-900 text-gold-400 text-xs sm:text-sm font-bold hover:bg-primary-800 transition-colors"
      >
        {{ t.resumeReadingBtn }}
      </NuxtLink>
    </div>

    <!-- شريط البحث والتصفية -->
    <div class="mb-8 flex flex-col sm:flex-row gap-3 items-center justify-between">
      <div class="relative w-full sm:w-80">
        <input
          v-model="searchQuery"
          type="text"
          :placeholder="t.searchSurahPlaceholder"
          class="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white dark:bg-sand-800 border border-sand-300 dark:border-neutral-700 text-sm focus:ring-2 focus:ring-primary-500 text-neutral-800 dark:text-sand-50"
        />
        <span class="absolute inset-y-0 start-3 flex items-center text-neutral-400 text-sm">🔍</span>
      </div>

      <div class="flex items-center gap-1.5 w-full sm:w-auto justify-end">
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
          :class="filterType === 'all' ? 'bg-primary-900 text-gold-400' : 'bg-sand-100 dark:bg-sand-800 text-neutral-600 dark:text-neutral-300'"
          @click="filterType = 'all'"
        >
          {{ t.allSurahsFilter }}
        </button>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
          :class="filterType === 'meccan' ? 'bg-primary-900 text-gold-400' : 'bg-sand-100 dark:bg-sand-800 text-neutral-600 dark:text-neutral-300'"
          @click="filterType = 'meccan'"
        >
          {{ t.meccanFilter }}
        </button>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
          :class="filterType === 'medinan' ? 'bg-primary-900 text-gold-400' : 'bg-sand-100 dark:bg-sand-800 text-neutral-600 dark:text-neutral-300'"
          @click="filterType = 'medinan'"
        >
          {{ t.medinanFilter }}
        </button>
      </div>
    </div>

    <!-- شبكة السور -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <NuxtLink
        v-for="surah in filteredSurahs"
        :key="surah.id"
        :to="`/quran/${surah.id}`"
        class="group p-4 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 hover:border-primary-500 dark:hover:border-primary-400 hover:shadow-md transition-all flex items-center justify-between"
      >
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-xl bg-sand-100 dark:bg-sand-700/60 border border-sand-200 dark:border-neutral-700 flex items-center justify-center font-bold text-sm text-primary-900 dark:text-gold-400 group-hover:bg-primary-900 group-hover:text-gold-400 transition-colors">
            {{ surah.id }}
          </div>
          <div>
            <h3 class="text-base font-bold text-primary-950 dark:text-sand-50 group-hover:text-primary-700 dark:group-hover:text-gold-400 transition-colors">
              {{ locale === 'ar' ? `سورة ${surah.name}` : surah.transliteration }}
            </h3>
            <p class="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              {{ surah.revelationType === 'meccan' ? t.meccan : t.medinan }} • {{ surah.totalVerses }} {{ t.versesCount }} • {{ t.pageAbbr }} {{ surah.page }}
            </p>
          </div>
        </div>

        <div class="text-end">
          <span class="font-quran text-lg text-primary-900 dark:text-sand-200 block">
            {{ surah.name }}
          </span>
          <span class="text-xs text-neutral-400">
            {{ locale === 'ar' ? surah.transliteration : surah.translation }}
          </span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
