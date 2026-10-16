<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { surahsList } from '~/data/surahs'
import { nawawiHadiths } from '~/data/nawawi40'
import { radioStations } from '~/data/radioStations'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const query = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    query.value = ''
    nextTick(() => {
      inputRef.value?.focus()
    })
  }
})

// نتائج البحث المجمعة
const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return { surahs: [], hadiths: [], radios: [] }

  const matchedSurahs = surahsList.filter(s =>
    s.name.includes(q) ||
    s.transliteration.toLowerCase().includes(q) ||
    s.id.toString() === q
  ).slice(0, 4)

  const matchedHadiths = nawawiHadiths.filter(h =>
    h.text.includes(q) ||
    h.chapter.includes(q) ||
    h.narrator.includes(q)
  ).slice(0, 3)

  const matchedRadios = radioStations.filter(r =>
    r.name.includes(q) ||
    r.description.includes(q)
  ).slice(0, 3)

  return {
    surahs: matchedSurahs,
    hadiths: matchedHadiths,
    radios: matchedRadios
  }
})

const hasResults = computed(() => {
  return results.value.surahs.length > 0 ||
         results.value.hadiths.length > 0 ||
         results.value.radios.length > 0
})

function close() {
  emit('close')
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24" @click.self="close">
    <div class="w-full max-w-xl bg-white dark:bg-sand-800 rounded-3xl shadow-2xl border border-sand-200 dark:border-neutral-700 overflow-hidden flex flex-col">
      <!-- شريط إدخال البحث -->
      <div class="p-4 border-b border-sand-200 dark:border-neutral-700 flex items-center gap-3">
        <span class="text-lg text-neutral-400">🔍</span>
        <input
          ref="inputRef"
          v-model="query"
          type="text"
          placeholder="ابحث في السور، الأحاديث، الإذاعات..."
          class="flex-1 bg-transparent border-none focus:outline-none text-base text-neutral-800 dark:text-sand-50 placeholder-neutral-400"
        />
        <button
          type="button"
          class="p-1 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-sand-200 text-sm font-bold"
          @click="close"
        >
          ✕
        </button>
      </div>

      <!-- نتائج البحث -->
      <div class="max-h-96 overflow-y-auto p-4 space-y-4">
        <div v-if="!query.trim()" class="text-center py-8 text-neutral-400 text-xs">
          اكتب كلمة للبحث الفوري في محتوى المنصة
        </div>

        <div v-else-if="!hasResults" class="text-center py-8 text-neutral-400 text-xs">
          لا توجد نتائج مطابقة لـ "{{ query }}"
        </div>

        <div v-else class="space-y-4">
          <!-- نتائج السور -->
          <div v-if="results.surahs.length > 0">
            <span class="text-[11px] font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider block mb-2">
              📖 سور القرآن الكريم
            </span>
            <div class="space-y-1">
              <NuxtLink
                v-for="s in results.surahs"
                :key="s.id"
                :to="`/quran/${s.id}`"
                class="flex items-center justify-between p-2.5 rounded-xl hover:bg-sand-100 dark:hover:bg-sand-700/60 transition-colors"
                @click="close"
              >
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded bg-primary-100 dark:bg-primary-900/50 text-primary-900 dark:text-gold-400 text-xs font-bold flex items-center justify-center">
                    {{ s.id }}
                  </span>
                  <span class="text-sm font-bold text-neutral-800 dark:text-sand-100">سورة {{ s.name }}</span>
                </div>
                <span class="text-xs text-neutral-400">{{ s.totalVerses }} آية</span>
              </NuxtLink>
            </div>
          </div>

          <!-- نتائج الأحاديث -->
          <div v-if="results.hadiths.length > 0">
            <span class="text-[11px] font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider block mb-2">
              📜 الأحاديث النبوية
            </span>
            <div class="space-y-1">
              <NuxtLink
                v-for="h in results.hadiths"
                :key="h.id"
                :to="`/hadith/${h.bookId}`"
                class="block p-2.5 rounded-xl hover:bg-sand-100 dark:hover:bg-sand-700/60 transition-colors"
                @click="close"
              >
                <div class="flex items-center justify-between mb-1">
                  <span class="text-xs font-bold text-neutral-800 dark:text-sand-100">باب {{ h.chapter }}</span>
                  <span class="text-[10px] text-emerald-600 font-semibold">{{ h.grade }}</span>
                </div>
                <p class="text-xs text-neutral-500 line-clamp-1 leading-relaxed">{{ h.text }}</p>
              </NuxtLink>
            </div>
          </div>

          <!-- نتائج الإذاعات -->
          <div v-if="results.radios.length > 0">
            <span class="text-[11px] font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider block mb-2">
              📻 الإذاعات والتلاوات
            </span>
            <div class="space-y-1">
              <NuxtLink
                v-for="r in results.radios"
                :key="r.id"
                to="/radio"
                class="flex items-center justify-between p-2.5 rounded-xl hover:bg-sand-100 dark:hover:bg-sand-700/60 transition-colors"
                @click="close"
              >
                <span class="text-xs font-bold text-neutral-800 dark:text-sand-100">{{ r.name }}</span>
                <span class="text-[11px] text-neutral-400">{{ r.city }}</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
