<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHadith } from '~/composables/useHadith'
import type { HadithItem } from '~/types/hadith'

const route = useRoute()
const bookId = computed(() => String(route.params.bookId))
const { getBookMeta, getHadithsByBook, toggleFavorite, isFavorite } = useHadith()

const book = computed(() => getBookMeta(bookId.value))
const allHadiths = computed(() => getHadithsByBook(bookId.value))
const searchQuery = ref('')
const toastMessage = ref<string | null>(null)

let toastTimer: any = null
function showToast(msg: string) {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = null
  }, 2200)
}

const filteredHadiths = computed(() => {
  if (!searchQuery.value.trim()) return allHadiths.value
  const q = searchQuery.value.trim().toLowerCase()
  return allHadiths.value.filter(h =>
    h.text.includes(q) ||
    h.narrator.includes(q) ||
    h.chapter.includes(q) ||
    h.number.toString() === q
  )
})

function copyHadith(h: HadithItem) {
  if (typeof window !== 'undefined' && navigator.clipboard) {
    const textToCopy = `${h.text}\n\n[الراوي: ${h.narrator} | ${book.value?.title} حديث رقم: ${h.number} | ${h.grade}]`
    navigator.clipboard.writeText(textToCopy)
    showToast('تم نسخ الحديث وتخريجه بنجاح')
  }
}

function handleFavorite(h: HadithItem) {
  const added = toggleFavorite(h)
  showToast(added ? 'تمت إضافة الحديث إلى المفضلة' : 'تمت إزالة الحديث من المفضلة')
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-10 relative">
    <!-- إشعار عائم راقٍ للمستخدم -->
    <div
      v-if="toastMessage"
      class="fixed bottom-6 start-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl bg-primary-950 text-gold-300 shadow-xl border border-gold-500/30 text-xs sm:text-sm font-semibold flex items-center gap-2"
    >
      <span>✨</span>
      <span>{{ toastMessage }}</span>
    </div>

    <!-- شريط الرجوع والبحث -->
    <div class="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
      <NuxtLink to="/hadith" class="inline-flex items-center gap-1 text-sm font-semibold text-primary-800 dark:text-gold-400 hover:underline">
        <span>←</span>
        <span>العودة لكتب الحديث</span>
      </NuxtLink>

      <div class="relative w-full sm:w-72">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="ابحث بكلمة من الحديث أو الراوي..."
          class="w-full ps-10 pe-4 py-2 rounded-xl bg-white dark:bg-sand-800 border border-sand-300 dark:border-neutral-700 text-xs sm:text-sm focus:ring-2 focus:ring-primary-500 text-neutral-800 dark:text-sand-50"
        />
        <span class="absolute inset-y-0 start-3 flex items-center text-neutral-400 text-xs">🔍</span>
      </div>
    </div>

    <!-- ترويسة الكتاب -->
    <div v-if="book" class="text-center mb-10 bg-white dark:bg-sand-800 p-6 rounded-3xl border border-sand-200 dark:border-neutral-800 shadow-sm">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 mb-2">
        {{ book.author }}
      </span>
      <h1 class="text-2xl sm:text-3xl font-extrabold text-primary-950 dark:text-sand-50 mb-2">{{ book.title }}</h1>
      <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">{{ book.description }}</p>
    </div>

    <!-- قائمة الأحاديث -->
    <div v-if="filteredHadiths.length > 0" class="space-y-6">
      <article
        v-for="h in filteredHadiths"
        :key="h.id"
        class="p-6 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm"
      >
        <!-- رأس بطاقة الحديث -->
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <span class="w-8 h-8 rounded-lg bg-primary-900 text-gold-400 font-bold text-xs flex items-center justify-center">
              {{ h.number }}
            </span>
            <span class="text-xs font-bold text-primary-950 dark:text-sand-50">باب {{ h.chapter }}</span>
          </div>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            {{ h.grade }}
          </span>
        </div>

        <!-- الراوي ومتن الحديث -->
        <div class="mb-5 leading-loose">
          <p class="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-2">
            عن {{ h.narrator }}:
          </p>
          <p class="font-sans text-base sm:text-lg text-neutral-900 dark:text-sand-50 leading-[2.1] font-medium">
            {{ h.text }}
          </p>
        </div>

        <!-- التخريج والسند المعتمد -->
        <div class="p-3 rounded-xl bg-sand-50 dark:bg-sand-900/60 border border-sand-200 dark:border-neutral-700/60 text-xs text-neutral-600 dark:text-neutral-400 mb-4">
          <span class="font-semibold text-gold-700 dark:text-gold-400">التخريج: </span>
          <span>{{ h.takhrij }}</span>
        </div>

        <!-- أزرار المشاركة والمفضلة -->
        <div class="pt-3 border-t border-sand-100 dark:border-neutral-700/60 flex items-center justify-between text-xs">
          <div class="flex items-center gap-3">
            <button
              type="button"
              class="hover:text-primary-800 dark:hover:text-gold-400 flex items-center gap-1 font-semibold text-neutral-600 dark:text-neutral-300"
              @click="copyHadith(h)"
            >
              <span>📋</span>
              <span>نسخ الحديث</span>
            </button>
            <button
              type="button"
              class="hover:text-primary-800 dark:hover:text-gold-400 flex items-center gap-1 font-semibold text-neutral-600 dark:text-neutral-300"
              @click="handleFavorite(h)"
            >
              <span>{{ isFavorite(h.id, h.bookId) ? '⭐' : '☆' }}</span>
              <span>{{ isFavorite(h.id, h.bookId) ? 'في المفضلة' : 'أضف للمفضلة' }}</span>
            </button>
          </div>
          <span class="text-[11px] text-neutral-400">حديث رقم {{ h.number }}</span>
        </div>
      </article>
    </div>

    <!-- حالة عدم وجود نتائج عند البحث -->
    <div v-else class="text-center py-12 bg-white dark:bg-sand-800 rounded-3xl border border-sand-200 dark:border-neutral-800 p-8">
      <span class="text-4xl mb-3 block">🔍</span>
      <h3 class="text-base font-bold text-neutral-800 dark:text-sand-100 mb-1">لا توجد نتائج مطابقة للبحث</h3>
      <p class="text-xs text-neutral-500">جرب البحث بكلمة أخرى من متن الحديث أو اسم الصحابي.</p>
    </div>
  </div>
</template>
