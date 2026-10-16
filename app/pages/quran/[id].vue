<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useQuran, verseReciters } from '~/composables/useQuran'
import { useI18n } from '~/composables/useI18n'
import type { Verse, VerseTafsir } from '~/types/quran'

const route = useRoute()
const surahId = computed(() => Number(route.params.id))
const { getSurahMeta, fetchSurahVerses, fetchVerseTafsir, fetchVerseTranslation, getVerseAudioUrl, saveLastRead, loading, error } = useQuran()
const { t } = useI18n()

const surah = computed(() => getSurahMeta(surahId.value))
const verses = ref<Verse[]>([])
const fontSize = ref<number>(24)
const activeTafsir = ref<VerseTafsir | null>(null)
const loadingTafsir = ref(false)
const toastMessage = ref<string | null>(null)

// ترجمات الآيات المفتوحة
const activeTranslations = ref<Record<string, string>>({})
const loadingTranslations = ref<Record<string, boolean>>({})

// مشغل تلاوة الآيات
const selectedReciter = ref(verseReciters[0])
const currentlyPlayingVerse = ref<number | null>(null)
const isAudioLoading = ref(false)
let verseAudio: HTMLAudioElement | null = null

let toastTimer: any = null
function showToast(msg: string) {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = null
  }, 2200)
}

onMounted(async () => {
  if (surahId.value >= 1 && surahId.value <= 114) {
    verses.value = await fetchSurahVerses(surahId.value)
    saveLastRead(surahId.value, 1)
  }
  if (typeof window !== 'undefined') {
    verseAudio = new Audio()
    verseAudio.onended = () => {
      if (currentlyPlayingVerse.value !== null && currentlyPlayingVerse.value < (surah.value?.totalVerses || 0)) {
        playVerseAudio(currentlyPlayingVerse.value + 1)
      } else {
        currentlyPlayingVerse.value = null
      }
    }
    verseAudio.onerror = () => {
      currentlyPlayingVerse.value = null
      isAudioLoading.value = false
      showToast('تعذر تحميل تلاوة الآية.')
    }
  }
})

onUnmounted(() => {
  if (verseAudio) {
    verseAudio.pause()
    verseAudio = null
  }
})

function playVerseAudio(verseNum: number) {
  if (!verseAudio) return

  if (currentlyPlayingVerse.value === verseNum && !verseAudio.paused) {
    verseAudio.pause()
    currentlyPlayingVerse.value = null
    return
  }

  const url = getVerseAudioUrl(surahId.value, verseNum, selectedReciter.value.subfolder)
  currentlyPlayingVerse.value = verseNum
  isAudioLoading.value = true

  verseAudio.src = url
  verseAudio.load()
  verseAudio.play().then(() => {
    isAudioLoading.value = false
  }).catch(() => {
    isAudioLoading.value = false
    currentlyPlayingVerse.value = null
    showToast('اضغط مجدداً لبدء التلاوة.')
  })
}

async function openTafsir(verseKey: string) {
  if (activeTafsir.value?.verseKey === verseKey) {
    activeTafsir.value = null
    return
  }
  loadingTafsir.value = true
  activeTafsir.value = await fetchVerseTafsir(verseKey)
  loadingTafsir.value = false
}

async function toggleTranslation(verseKey: string) {
  if (activeTranslations.value[verseKey]) {
    delete activeTranslations.value[verseKey]
    return
  }
  loadingTranslations.value[verseKey] = true
  const translationText = await fetchVerseTranslation(verseKey)
  loadingTranslations.value[verseKey] = false
  if (translationText) {
    activeTranslations.value[verseKey] = translationText
  } else {
    showToast('تعذر جلب الترجمة الإنجليزية حالياً.')
  }
}

function handleCopyVerse(text: string, verseNum: number) {
  if (typeof window !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(`${text} [سورة ${surah.value?.name}: ${verseNum}]`)
    showToast('تم نسخ الآية الكريمة بنجاح')
  }
}

function handleSaveBookmark(verseNum: number) {
  saveLastRead(surahId.value, verseNum)
  showToast(`تم حفظ موضع القراءة عند الآية (${verseNum})`)
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-10 relative">
    <div
      v-if="toastMessage"
      class="fixed bottom-6 start-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl bg-primary-950 text-gold-300 shadow-xl border border-gold-500/30 text-xs sm:text-sm font-semibold flex items-center gap-2"
    >
      <span>✨</span>
      <span>{{ toastMessage }}</span>
    </div>

    <!-- شريط التحكم العلوي -->
    <div class="sticky top-16 z-30 bg-sand-50/95 dark:bg-sand-900/95 backdrop-blur py-3 border-b border-sand-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3 mb-8">
      <NuxtLink to="/quran" class="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary-800 dark:text-gold-400 hover:underline">
        <span class="rtl:rotate-0 ltr:rotate-180">←</span>
        <span>{{ t.surahIndex }}</span>
      </NuxtLink>

      <div class="flex items-center gap-2">
        <span class="text-xs text-neutral-500 dark:text-neutral-400">{{ t.reciter }}:</span>
        <select
          :value="selectedReciter.id"
          class="px-2.5 py-1 rounded-xl bg-sand-100 dark:bg-sand-800 text-xs font-semibold border-none focus:ring-1 focus:ring-primary-500 text-neutral-800 dark:text-sand-100"
          @change="(e: any) => {
            const r = verseReciters.find(x => x.id === e.target.value)
            if (r) selectedReciter = r
          }"
        >
          <option v-for="r in verseReciters" :key="r.id" :value="r.id">
            {{ r.name }}
          </option>
        </select>
      </div>

      <div class="flex items-center gap-1.5">
        <button
          type="button"
          class="w-7 h-7 rounded-lg bg-sand-200 dark:bg-sand-800 text-xs font-bold flex items-center justify-center hover:bg-sand-300"
          @click="fontSize = Math.max(18, fontSize - 2)"
        >
          -
        </button>
        <span class="text-xs text-neutral-400 w-4 text-center">A</span>
        <button
          type="button"
          class="w-7 h-7 rounded-lg bg-sand-200 dark:bg-sand-800 text-xs font-bold flex items-center justify-center hover:bg-sand-300"
          @click="fontSize = Math.min(42, fontSize + 2)"
        >
          +
        </button>
      </div>
    </div>

    <!-- ترويسة السورة والبسملة -->
    <div v-if="surah" class="text-center mb-10">
      <div class="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 text-xs font-bold mb-3">
        سورة {{ surah.revelationType === 'meccan' ? t.meccan : t.medinan }} • {{ surah.totalVerses }} {{ t.versesCount }}
      </div>
      <h1 class="font-quran text-3xl sm:text-5xl font-bold text-primary-950 dark:text-sand-50 mb-6">
        سورة {{ surah.name }}
      </h1>

      <div v-if="surah.id !== 9 && surah.id !== 1" class="py-4 text-center">
        <p class="font-quran text-2xl sm:text-3xl text-primary-900 dark:text-gold-400">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
      </div>
    </div>

    <!-- حالة التحميل -->
    <div v-if="loading" class="text-center py-20">
      <div class="inline-block w-8 h-8 border-3 border-primary-800 border-t-transparent rounded-full animate-spin mb-3"></div>
      <p class="text-sm text-neutral-500 dark:text-neutral-400">جارِ تحميل آيات السورة الكريمة بالرسم العثماني...</p>
    </div>

    <!-- حالة الخطأ -->
    <div v-else-if="error" class="p-6 rounded-2xl bg-sand-100 dark:bg-sand-800 border border-sand-300 text-center">
      <p class="text-sm text-neutral-700 dark:text-sand-200 mb-4">{{ error }}</p>
      <button
        type="button"
        class="px-5 py-2 rounded-xl bg-primary-900 text-gold-400 text-xs font-bold"
        @click="fetchSurahVerses(surahId)"
      >
        إعادة المحاولة
      </button>
    </div>

    <!-- قائمة الآيات -->
    <div v-else class="space-y-6">
      <div
        v-for="v in verses"
        :key="v.id"
        class="p-5 sm:p-6 rounded-2xl border transition-all duration-300"
        :class="currentlyPlayingVerse === v.verseNumber
          ? 'bg-primary-50/90 dark:bg-sand-800 border-primary-500 shadow-md ring-2 ring-primary-500/20'
          : 'bg-white dark:bg-sand-800 border-sand-200 dark:border-neutral-800 shadow-sm'
        "
      >
        <!-- متن الآية بالرسم العثماني -->
        <div class="mb-4 leading-loose text-end" dir="rtl">
          <p
            class="font-quran leading-[2.2] transition-colors"
            :class="currentlyPlayingVerse === v.verseNumber ? 'text-primary-950 dark:text-gold-300 font-semibold' : 'text-neutral-900 dark:text-sand-50'"
            :style="{ fontSize: `${fontSize}px` }"
          >
            {{ v.textUthmani }}
            <span
              class="inline-flex items-center justify-center w-8 h-8 mx-1 text-xs font-bold border rounded-full align-middle font-sans transition-colors"
              :class="currentlyPlayingVerse === v.verseNumber
                ? 'bg-primary-900 text-gold-400 border-gold-400'
                : 'text-primary-900 dark:text-gold-400 border-gold-500/40 bg-sand-100 dark:bg-sand-700/50'
              "
            >
              {{ v.verseNumber }}
            </span>
          </p>
        </div>

        <!-- الترجمة الإنجليزية إن تم تفعيلها -->
        <div
          v-if="activeTranslations[v.verseKey]"
          class="mb-4 p-3.5 rounded-xl bg-sand-100 dark:bg-sand-900/80 border border-sand-300 dark:border-neutral-700 text-start"
          dir="ltr"
        >
          <span class="text-[10px] uppercase tracking-wider font-bold text-gold-600 block mb-1">Sahih International:</span>
          <p class="text-xs sm:text-sm text-neutral-800 dark:text-sand-100 font-sans leading-relaxed">
            {{ activeTranslations[v.verseKey] }}
          </p>
        </div>

        <!-- شريط أدوات الآية -->
        <div class="pt-3 border-t border-sand-100 dark:border-neutral-700/60 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
          <div class="flex items-center gap-3">
            <!-- تلاوة -->
            <button
              type="button"
              class="px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-colors"
              :class="currentlyPlayingVerse === v.verseNumber
                ? 'bg-primary-900 text-gold-400'
                : 'bg-sand-100 dark:bg-sand-700/60 text-neutral-700 dark:text-sand-200 hover:bg-primary-100'
              "
              @click="playVerseAudio(v.verseNumber)"
            >
              <span v-if="currentlyPlayingVerse === v.verseNumber && isAudioLoading" class="inline-block w-3 h-3 border-2 border-gold-400 border-t-transparent rounded-full animate-spin"></span>
              <span v-else>{{ currentlyPlayingVerse === v.verseNumber ? '⏸️ إيقاف' : '🔊 تلاوة' }}</span>
            </button>

            <!-- الترجمة الإنجليزية -->
            <button
              type="button"
              class="hover:text-primary-800 dark:hover:text-gold-400 flex items-center gap-1 font-semibold"
              @click="toggleTranslation(v.verseKey)"
            >
              <span>🌐</span>
              <span>{{ activeTranslations[v.verseKey] ? 'إخفاء الترجمة' : t.translationBtn }}</span>
            </button>

            <!-- التفسير -->
            <button
              type="button"
              class="hover:text-primary-800 dark:hover:text-gold-400 flex items-center gap-1 font-semibold"
              @click="openTafsir(v.verseKey)"
            >
              <span>📖</span>
              <span>{{ t.tafsirBtn }}</span>
            </button>

            <!-- نسخ -->
            <button
              type="button"
              class="hover:text-primary-800 dark:hover:text-gold-400 flex items-center gap-1 font-semibold"
              @click="handleCopyVerse(v.textUthmani, v.verseNumber)"
            >
              <span>📋</span>
              <span>{{ t.copyBtn }}</span>
            </button>

            <!-- حفظ موضع -->
            <button
              type="button"
              class="hover:text-primary-800 dark:hover:text-gold-400 flex items-center gap-1 font-semibold"
              @click="handleSaveBookmark(v.verseNumber)"
            >
              <span>🔖</span>
              <span>{{ t.bookmarkBtn }}</span>
            </button>
          </div>

          <span class="text-[11px] text-neutral-400">
            جزء {{ v.juzNumber }} • ص {{ v.pageNumber }}
          </span>
        </div>

        <!-- لوحة التفسير المنسدلة -->
        <div
          v-if="activeTafsir?.verseKey === v.verseKey"
          class="mt-4 p-4 rounded-xl bg-sand-100 dark:bg-sand-900 border border-gold-400/30 text-xs sm:text-sm text-neutral-800 dark:text-sand-100 leading-relaxed"
        >
          <div class="flex items-center justify-between font-bold text-gold-700 dark:text-gold-400 mb-2">
            <span>{{ activeTafsir.resourceName }}</span>
            <button type="button" class="text-neutral-400 hover:text-neutral-600" @click="activeTafsir = null">✕</button>
          </div>
          <div v-html="activeTafsir.text"></div>
        </div>
      </div>
    </div>
  </div>
</template>
