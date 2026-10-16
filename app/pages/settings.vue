<script setup lang="ts">
import { ref, onMounted } from 'vue'

const isDarkMode = ref(false)
const quranFontSize = ref(24)
const toastMessage = ref<string | null>(null)

function showToast(msg: string) {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = null
  }, 2500)
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    isDarkMode.value = document.documentElement.classList.contains('dark') ||
                       localStorage.getItem('nour_theme') === 'dark'
    const savedSize = localStorage.getItem('nour_quran_font_size')
    if (savedSize) quranFontSize.value = parseInt(savedSize, 10) || 24
  }
})

function toggleTheme() {
  isDarkMode.value = !isDarkMode.value
  if (typeof window !== 'undefined') {
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('nour_theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('nour_theme', 'light')
    }
  }
}

function updateFontSize(delta: number) {
  quranFontSize.value = Math.max(18, Math.min(42, quranFontSize.value + delta))
  if (typeof window !== 'undefined') {
    localStorage.setItem('nour_quran_font_size', quranFontSize.value.toString())
  }
}

function clearAllData() {
  if (confirm('هل أنت متأكد من مسح جميع المحفوظات المحلية (آخر موضع قراءة، المفضلة، عداد السبحة)؟')) {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('nour_quran_last_read')
      localStorage.removeItem('nour_hadith_favorites')
      localStorage.removeItem('nour_tasbeeh_total')
      showToast('تم مسح جميع البيانات المحلية بنجاح')
    }
  }
}
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12 relative">
    <div
      v-if="toastMessage"
      class="fixed bottom-6 start-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl bg-primary-950 text-gold-300 shadow-xl border border-gold-500/30 text-xs sm:text-sm font-semibold flex items-center gap-2"
    >
      <span>✨</span>
      <span>{{ toastMessage }}</span>
    </div>

    <div class="text-center mb-10">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 mb-3">
        التفضيلات والخصوصية
      </span>
      <h1 class="text-2xl sm:text-4xl font-extrabold text-primary-950 dark:text-sand-50 mb-3">
        إعدادات المنصة
      </h1>
      <p class="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
        تخصيص تجربة القراءة والمظهر، مع التحكم الكامل في خصوصية بياناتك المحلية.
      </p>
    </div>

    <div class="space-y-6">
      <!-- بطاقة المظهر -->
      <div class="p-6 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm flex items-center justify-between">
        <div>
          <h2 class="text-base font-bold text-primary-950 dark:text-sand-50 mb-1">المظهر (الوضع الداكن / الفاتح)</h2>
          <p class="text-xs text-neutral-500 dark:text-neutral-400">تفعيل الوضع الليلي المريح للقراءة في الإضاءة الخافتة</p>
        </div>
        <button
          type="button"
          class="px-4 py-2 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5"
          :class="isDarkMode ? 'bg-gold-500 text-primary-950' : 'bg-sand-100 text-neutral-700 hover:bg-sand-200'"
          @click="toggleTheme"
        >
          <span>{{ isDarkMode ? '🌙 الوضع الليلي' : '☀️ الوضع النهاري' }}</span>
        </button>
      </div>

      <!-- بطاقة حجم خط المصحف -->
      <div class="p-6 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm flex items-center justify-between">
        <div>
          <h2 class="text-base font-bold text-primary-950 dark:text-sand-50 mb-1">حجم خط المصحف الافتراضي</h2>
          <p class="text-xs text-neutral-500 dark:text-neutral-400">الحجم الحالي: {{ quranFontSize }} بكسل</p>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="w-9 h-9 rounded-xl bg-sand-100 dark:bg-sand-700 text-sm font-bold flex items-center justify-center hover:bg-sand-200"
            @click="updateFontSize(-2)"
          >
            -
          </button>
          <span class="font-sans font-bold text-sm w-8 text-center">{{ quranFontSize }}</span>
          <button
            type="button"
            class="w-9 h-9 rounded-xl bg-sand-100 dark:bg-sand-700 text-sm font-bold flex items-center justify-center hover:bg-sand-200"
            @click="updateFontSize(2)"
          >
            +
          </button>
        </div>
      </div>

      <!-- بطاقة الخصوصية ومسح البيانات -->
      <div class="p-6 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm">
        <div class="mb-4">
          <h2 class="text-base font-bold text-primary-950 dark:text-sand-50 mb-1">الخصوصية والبيانات المخزنة</h2>
          <p class="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
            منصة «نور القرآن» تعمل دون إنشاء حساب ولا تقوم بتتبعك أو إرسال موقعك الجغرافي لأي خادم خارجي. جميع الإشارات المرجعية والمفضلات وعداد التسبيح محفوظة بالكامل داخل متصفح جهازك.
          </p>
        </div>
        <button
          type="button"
          class="px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 transition-colors"
          @click="clearAllData"
        >
          🗑️ مسح جميع البيانات والمحفوظات المحلية
        </button>
      </div>
    </div>
  </div>
</template>
