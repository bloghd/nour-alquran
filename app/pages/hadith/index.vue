<script setup lang="ts">
import { useHadith } from '~/composables/useHadith'

const { books } = useHadith()
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <!-- ترويسة القسم -->
    <div class="text-center mb-10">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 mb-3">
        السنة النبوية المطهرة
      </span>
      <h1 class="text-2xl sm:text-4xl font-extrabold text-primary-950 dark:text-sand-50 mb-3">
        مكتبة الأحاديث النبوية الشريفة
      </h1>
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
        موسوعة للأحاديث النبوية الموثقة بأسانيدها وتخريجها من أمهات كتب الحديث المعتمدة.
      </p>
    </div>

    <!-- شبكة كتب ومصنفات الحديث -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="book in books"
        :key="book.id"
        class="p-6 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between"
      >
        <div>
          <div class="flex items-center justify-between mb-4">
            <span class="px-3 py-1 rounded-full text-xs font-semibold"
              :class="book.isAvailableLocally ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-sand-100 text-neutral-600 dark:bg-sand-700 dark:text-neutral-300'"
            >
              {{ book.isAvailableLocally ? 'متاح للقراءة والبحث' : 'قيد الفهرسة والربط' }}
            </span>
            <span class="text-xs text-neutral-400">{{ book.totalHadiths }} حديث</span>
          </div>

          <h2 class="text-xl font-bold text-primary-950 dark:text-sand-50 mb-1">{{ book.title }}</h2>
          <p class="text-xs font-semibold text-gold-600 dark:text-gold-400 mb-3">{{ book.author }}</p>
          <p class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{{ book.description }}</p>
        </div>

        <div class="mt-6 pt-4 border-t border-sand-100 dark:border-neutral-700/60 flex items-center justify-between">
          <NuxtLink
            v-if="book.isAvailableLocally"
            :to="`/hadith/${book.id}`"
            class="px-5 py-2.5 rounded-xl bg-primary-900 hover:bg-primary-800 text-gold-400 font-bold text-xs sm:text-sm shadow-sm transition-all"
          >
            تصفح الأحاديث
          </NuxtLink>
          <button
            v-else
            type="button"
            disabled
            class="px-5 py-2.5 rounded-xl bg-sand-200 dark:bg-sand-700 text-neutral-400 text-xs sm:text-sm cursor-not-allowed"
          >
            جاري العمل عليه
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
