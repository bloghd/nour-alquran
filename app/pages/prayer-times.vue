<script setup lang="ts">
import { ref } from 'vue'
import { usePrayer } from '~/composables/usePrayer'

const { cities, selectedCity, prayerTimes, setCity, detectLocation } = usePrayer()
const isDetecting = ref(false)
const locationNotice = ref<string | null>(null)

async function handleDetect() {
  isDetecting.value = true
  locationNotice.value = null
  const ok = await detectLocation()
  isDetecting.value = false
  if (ok) {
    locationNotice.value = 'تم تحديد إحداثيات موقعك الجغرافي بنجاح وحساب المواقيت بدقة.'
  } else {
    locationNotice.value = 'تعذر الوصول للموقع التلقائي، يمكنك اختيار مدينتك من القائمة أدناه.'
  }
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
    <div class="text-center mb-10">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 mb-3">
        فلكياً وفق المعايير الرسمية
      </span>
      <h1 class="text-2xl sm:text-4xl font-extrabold text-primary-950 dark:text-sand-50 mb-3">
        مواقيت الصلاة
      </h1>
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
        حساب فلكي دقيق لأوقات الصلوات اليومية وفق هيئات المساحة المعتمدة دون الحاجة للاتصال بالإنترنت.
      </p>
    </div>

    <!-- بطاقة الصلاة القادمة -->
    <div class="rounded-3xl bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-sand-50 p-6 sm:p-8 mb-8 shadow-md border border-primary-800 text-center relative overflow-hidden">
      <span class="text-xs font-semibold text-gold-400 uppercase tracking-widest block mb-2">
        الصلاة القادمة
      </span>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-sand-50 mb-2">
        صلاة {{ prayerTimes.nextPrayer.name }}
      </h2>
      <div class="font-sans text-4xl sm:text-5xl font-bold text-gold-400 mb-4 tracking-wider">
        {{ prayerTimes.nextPrayer.time }}
      </div>
      <p class="text-xs sm:text-sm text-sand-300">
        متبقي حوالي {{ Math.floor(prayerTimes.nextPrayer.remainingMinutes / 60) > 0 ? `${Math.floor(prayerTimes.nextPrayer.remainingMinutes / 60)} ساعة و ` : '' }}
        {{ prayerTimes.nextPrayer.remainingMinutes % 60 }} دقيقة
      </p>
    </div>

    <!-- اختيار المدينة والموقع -->
    <div class="mb-8 p-4 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-3 w-full sm:w-auto">
        <span class="text-xs font-bold text-neutral-600 dark:text-neutral-300">اختر المدينة:</span>
        <select
          :value="selectedCity.name"
          class="px-3 py-2 rounded-xl bg-sand-100 dark:bg-sand-700 text-xs sm:text-sm font-semibold border-none focus:ring-2 focus:ring-primary-500 text-neutral-800 dark:text-sand-100"
          @change="(e: any) => {
            const found = cities.find(c => c.name === e.target.value)
            if (found) setCity(found)
          }"
        >
          <option v-for="c in cities" :key="c.name" :value="c.name">
            {{ c.name }} ({{ c.country }})
          </option>
        </select>
      </div>

      <button
        type="button"
        class="w-full sm:w-auto px-4 py-2 rounded-xl bg-sand-100 dark:bg-sand-700 hover:bg-primary-100 text-xs font-bold text-neutral-700 dark:text-sand-200 transition-colors flex items-center justify-center gap-2"
        :disabled="isDetecting"
        @click="handleDetect"
      >
        <span>📍</span>
        <span>{{ isDetecting ? 'جارِ تحديد الموقع...' : 'تحديد موقعي الحالي (GPS)' }}</span>
      </button>
    </div>

    <div v-if="locationNotice" class="mb-6 p-3 rounded-xl bg-sand-100 dark:bg-sand-800 text-xs text-neutral-700 dark:text-sand-300 text-center">
      {{ locationNotice }}
    </div>

    <!-- شبكة المواقيت -->
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
      <div class="p-5 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 text-center shadow-sm">
        <span class="text-xs text-neutral-500 dark:text-neutral-400 block mb-1">الفجر</span>
        <span class="font-sans text-xl sm:text-2xl font-bold text-primary-950 dark:text-sand-50">{{ prayerTimes.fajr }}</span>
      </div>
      <div class="p-5 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 text-center shadow-sm">
        <span class="text-xs text-neutral-500 dark:text-neutral-400 block mb-1">الشروق</span>
        <span class="font-sans text-xl sm:text-2xl font-bold text-neutral-700 dark:text-sand-300">{{ prayerTimes.sunrise }}</span>
      </div>
      <div class="p-5 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 text-center shadow-sm">
        <span class="text-xs text-neutral-500 dark:text-neutral-400 block mb-1">الظهر</span>
        <span class="font-sans text-xl sm:text-2xl font-bold text-primary-950 dark:text-sand-50">{{ prayerTimes.dhuhr }}</span>
      </div>
      <div class="p-5 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 text-center shadow-sm">
        <span class="text-xs text-neutral-500 dark:text-neutral-400 block mb-1">العصر</span>
        <span class="font-sans text-xl sm:text-2xl font-bold text-primary-950 dark:text-sand-50">{{ prayerTimes.asr }}</span>
      </div>
      <div class="p-5 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 text-center shadow-sm">
        <span class="text-xs text-neutral-500 dark:text-neutral-400 block mb-1">المغرب</span>
        <span class="font-sans text-xl sm:text-2xl font-bold text-primary-950 dark:text-sand-50">{{ prayerTimes.maghrib }}</span>
      </div>
      <div class="p-5 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 text-center shadow-sm">
        <span class="text-xs text-neutral-500 dark:text-neutral-400 block mb-1">العشاء</span>
        <span class="font-sans text-xl sm:text-2xl font-bold text-primary-950 dark:text-sand-50">{{ prayerTimes.isha }}</span>
      </div>
    </div>

    <!-- بطاقة القبلة -->
    <div class="p-6 rounded-3xl bg-sand-100 dark:bg-sand-800/80 border border-sand-200 dark:border-neutral-800 flex items-center justify-between">
      <div>
        <h3 class="text-sm font-bold text-primary-950 dark:text-sand-50">هل تبحث عن اتجاه القبلة؟</h3>
        <p class="text-xs text-neutral-500 dark:text-neutral-400 mt-1">تحديد زاوية الكعبة المشرفة بدقة مع بوصلة الجهاز.</p>
      </div>
      <NuxtLink to="/qibla" class="px-4 py-2 rounded-xl bg-primary-900 text-gold-400 text-xs font-bold hover:bg-primary-800 transition-colors shrink-0">
        فتح البوصلة
      </NuxtLink>
    </div>
  </div>
</template>
