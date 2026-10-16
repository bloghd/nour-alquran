<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useQuran } from '~/composables/useQuran'
import type { Verse, VerseTafsir } from '~/types/quran'

const route = useRoute()
const surahId = computed(() => Number(route.params.id))
const { getSurahMeta, fetchSurahVerses, fetchVerseTafsir, saveLastRead, loading, error } = useQuran()

const surah = computed(() => getSurahMeta(surahId.value))
const verses = ref<Verse[]>([])
const fontSize = ref<number>(24)
const activeTafsir = ref<VerseTafsir | null>(null)
const loadingTafsir = ref(false)
const toastMessage = ref<string | null>(null)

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
})

async function openTafsir(verseKey: string) {
  if (activeTafsir.value?.verseKey === verseKey) {
    activeTafsir.value = null
    return
  }
  loadingTafsir.value = true
  activeTafsir.value = await fetchVerseTafsir(verseKey)
  loadingTafsir.value = false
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
    <!-- إشعار عائم لطيف يظهر للعميل أسفل الشاشة -->
    <div
      v-if="toastMessage"
      class="fixed bottom-6 start-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl bg-primary-950 text-gold-300 shadow-xl border border-gold-500/30 text-xs sm:text-sm font-semibold flex items-center gap-2 animate-bounce"
    >
      <span>✨</span>
      <span>{{ toastMessage }}</span>
    </div>

    <!-- شريط التحكم العلوي -->
    <div class="sticky top-16 z-30 bg-sand-50/95 dark:bg-sand-900/95 backdrop-blur py-3 border-b border-sand-200 dark:border-neutral-800 flex items-center justify-between mb-8">
      <NuxtLink to="/quran" class="inline-flex items-center gap-1 text-sm font-semibold text-primary-800 dark:text-gold-400 hover:underline">
        <span>←</span>
        <span>فهرس السور</span>
      </NuxtLink>

      <div class="flex items-center gap-2">
        <span class="text-xs text-neutral-500 dark:text-neutral-400">حجم الخط:</span>
        <button
          type="button"
          class="w-7 h-7 rounded-lg bg-sand-200 dark:bg-sand-800 text-xs font-bold flex items-center justify-center hover:bg-sand-300"
          @click="fontSize = Math.max(18, fontSize - 2)"
        >
          -
        </button>
        <button
          type="button"
          class="w-7 h-7 rounded-lg bg-sand-200 dark:bg-sand-800 text-xs font-bold flex items-center justify-center hover:bg-sand-300"
          @click="fontSize = Math.min(42, fontSize + 2)"
        >
          +
        </button>
      </div>
    </div>

    <!-- ترويسة السورة -->
    <div v-if="surah" class="text-center mb-10">
      <div class="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 text-xs font-bold mb-3">
        سورة {{ surah.revelationType === 'meccan' ? 'مكية' : 'مدنية' }} • {{ surah.totalVerses }} آية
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

    <!-- قائمة الآيات الكريمة -->
    <div v-else class="space-y-6">
      <div
        v-for="v in verses"
        :key="v.id"
        class="p-5 sm:p-6 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm transition-all"
      >
        <div class="mb-4 leading-loose text-end">
          <p
            class="font-quran text-neutral-900 dark:text-sand-50 leading-[2.2]"
            :style="{ fontSize: `${fontSize}px` }"
          >
            {{ v.textUthmani }}
            <span class="inline-flex items-center justify-center w-8 h-8 mx-1 text-xs font-bold text-primary-900 dark:text-gold-400 border border-gold-500/40 rounded-full align-middle font-sans bg-sand-100 dark:bg-sand-700/50">
              {{ v.verseNumber }}
            </span>
          </p>
        </div>

        <div class="pt-3 border-t border-sand-100 dark:border-neutral-700/60 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
          <div class="flex items-center gap-3">
            <button
              type="button"
              class="hover:text-primary-800 dark:hover:text-gold-400 flex items-center gap-1 font-semibold"
              @click="openTafsir(v.verseKey)"
            >
              <span>📖</span>
              <span>التفسير</span>
            </button>
            <button
              type="button"
              class="hover:text-primary-800 dark:hover:text-gold-400 flex items-center gap-1 font-semibold"
              @click="handleCopyVerse(v.textUthmani, v.verseNumber)"
            >
              <span>📋</span>
              <span>نسخ</span>
            </button>
            <button
              type="button"
              class="hover:text-primary-800 dark:hover:text-gold-400 flex items-center gap-1 font-semibold"
              @click="handleSaveBookmark(v.verseNumber)"
            >
              <span>🔖</span>
              <span>حفظ موضع</span>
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
