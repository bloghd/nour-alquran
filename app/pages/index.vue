<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAudioPlayer } from '~/composables/useAudioPlayer'
import { usePrayer } from '~/composables/usePrayer'
import { useQuran } from '~/composables/useQuran'
import { nawawiHadiths } from '~/data/nawawi40'

const { currentStation, playerState, togglePlay } = useAudioPlayer()
const { prayerTimes, selectedCity } = usePrayer()
const { getLastRead } = useQuran()

const lastRead = ref<{ surahId: number; surahName: string; verseNumber: number } | null>(null)
// حديث اليوم (الحديث الأول كمثال موثق)
const todayHadith = nawawiHadiths[0]

onMounted(() => {
  lastRead.value = getLastRead()
})

const quickServices = [
  { title: 'المصحف الشريف', desc: 'تلاوة بالرسم العثماني الموثق مع التفسير الميسر', to: '/quran', icon: '📖' },
  { title: 'إذاعة القرآن الكريم', desc: 'أثير إذاعة القاهرة وباقة كبار القراء على مدار الساعة', to: '/radio', icon: '📻' },
  { title: 'الأحاديث النبوية', desc: 'موسوعة الأحاديث النبوية المسندة مع التخريج المعتمد', to: '/hadith', icon: '📜' },
  { title: 'مواقيت الصلاة', desc: 'حساب فلكي دقيق بالمعايير الفقهية المعتمدة رسمياً', to: '/prayer-times', icon: '⏱️' },
  { title: 'اتجاه القبلة', desc: 'تحديد دقيق لزاوية الكعبة المشرفة مع البوصلة التفاعلية', to: '/qibla', icon: '🧭' },
  { title: 'الأذكار والسبحة', desc: 'حصن المسلم والسبحة الإلكترونية التفاعلية مع الاهتزاز', to: '/adhkar', icon: '📿' },
]
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-8">
    <!-- بطاقة الترحيب الأساسية -->
    <section class="rounded-3xl bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-sand-50 p-6 sm:p-10 shadow-lg border border-primary-800 relative overflow-hidden">
      <div class="relative z-10 max-w-2xl">
        <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gold-500/20 text-gold-300 border border-gold-400/30 mb-3">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </span>
        <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 leading-tight">
          «نور القرآن» المنصة الإسلامية الشاملة
        </h1>
        <p class="text-sand-200 text-xs sm:text-sm leading-relaxed mb-6">
          تطبيق إسلامي نقي وسريع يجمع لك القرآن الكريم بالرسم العثماني، والبث الإذاعي الحي، ومواقيت الصلاة، والأحاديث النبوية المحققة بدون إعلانات أو مشتتات.
        </p>
        <div class="flex flex-wrap gap-3">
          <NuxtLink to="/quran" class="px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-primary-950 font-bold text-xs sm:text-sm shadow-sm transition-colors">
            فتح المصحف الشريف
          </NuxtLink>
          <NuxtLink to="/radio" class="px-5 py-2.5 rounded-xl bg-primary-800/80 hover:bg-primary-700/80 text-sand-100 font-semibold text-xs sm:text-sm border border-sand-100/20 transition-colors">
            الإذاعة المباشرة
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- صف بطاقات المواقيت والبث المباشر ومتابعة القراءة -->
    <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <!-- 1. بطاقة الصلاة القادمة -->
      <div class="p-6 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold text-gold-700 dark:text-gold-400">مواقيت الصلاة • {{ selectedCity.name }}</span>
            <NuxtLink to="/prayer-times" class="text-xs text-primary-800 dark:text-gold-400 font-semibold hover:underline">
              كل الأوقات ←
            </NuxtLink>
          </div>
          <h2 class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">الصلاة القادمة</h2>
          <div class="flex items-baseline gap-3 mb-2">
            <span class="text-2xl font-extrabold text-primary-950 dark:text-sand-50">صلاة {{ prayerTimes.nextPrayer.name }}</span>
            <span class="font-sans text-xl font-bold text-gold-600 dark:text-gold-400">{{ prayerTimes.nextPrayer.time }}</span>
          </div>
          <p class="text-xs text-neutral-500 dark:text-neutral-400">
            متبقي {{ prayerTimes.nextPrayer.remainingMinutes }} دقيقة
          </p>
        </div>
        <div class="mt-4 pt-3 border-t border-sand-100 dark:border-neutral-700/60 flex items-center justify-between text-[11px] text-neutral-500">
          <span>الفجر: {{ prayerTimes.fajr }}</span>
          <span>الظهر: {{ prayerTimes.dhuhr }}</span>
          <span>المغرب: {{ prayerTimes.maghrib }}</span>
        </div>
      </div>

      <!-- 2. بطاقة البث المباشر التفاعلية -->
      <div class="p-6 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold text-primary-800 dark:text-gold-400 flex items-center gap-1.5">
              <span>📻</span>
              <span>بث صوتي مباشر</span>
              <span v-if="playerState === 'playing'" class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </span>
            <NuxtLink to="/radio" class="text-xs text-neutral-500 hover:underline">المحطات ←</NuxtLink>
          </div>
          <h2 class="text-base font-bold text-primary-950 dark:text-sand-50 mb-1 line-clamp-1">{{ currentStation.name }}</h2>
          <p class="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">{{ currentStation.description }}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-sand-100 dark:border-neutral-700/60 flex items-center justify-between">
          <span class="text-xs text-neutral-400">{{ playerState === 'playing' ? 'يعمل الآن' : 'جاهز للتشغيل' }}</span>
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-primary-900 hover:bg-primary-800 text-gold-400 text-xs font-bold transition-transform active:scale-95"
            @click="togglePlay"
          >
            {{ playerState === 'playing' ? '⏸️ إيقاف' : '▶️ استمع الآن' }}
          </button>
        </div>
      </div>

      <!-- 3. بطاقة تابع قراءتك أو فتح المصحف -->
      <div class="p-6 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold text-gold-700 dark:text-gold-400 flex items-center gap-1">
              <span>🔖</span>
              <span>المصحف الشريف</span>
            </span>
          </div>
          <div v-if="lastRead">
            <span class="text-xs text-neutral-500 dark:text-neutral-400 block mb-1">آخر موضع قراءة محفوظ</span>
            <h2 class="text-lg font-bold text-primary-950 dark:text-sand-50 mb-1">سورة {{ lastRead.surahName }}</h2>
            <p class="text-xs text-neutral-500">توقفت عند الآية الكريمة ({{ lastRead.verseNumber }})</p>
          </div>
          <div v-else>
            <h2 class="text-base font-bold text-primary-950 dark:text-sand-50 mb-1">ابدأ ختمة جديدة</h2>
            <p class="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">تصفح سور القرآن الكريم الـ 114 بالرسم العثماني الموثق مع التفسير الميسر.</p>
          </div>
        </div>
        <div class="mt-4 pt-3 border-t border-sand-100 dark:border-neutral-700/60 flex items-center justify-between">
          <NuxtLink
            :to="lastRead ? `/quran/${lastRead.surahId}` : '/quran'"
            class="px-4 py-2 rounded-xl bg-gold-500 text-primary-950 text-xs font-bold hover:bg-gold-600 transition-colors"
          >
            {{ lastRead ? 'متابعة القراءة ←' : 'تصفح السور ←' }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- بطاقة حديث نبوي شريف مختار -->
    <section class="p-6 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm">
      <div class="flex items-center justify-between mb-3">
        <span class="text-xs font-bold text-gold-700 dark:text-gold-400">📜 من جوامع الكلم</span>
        <NuxtLink to="/hadith/nawawi40" class="text-xs text-primary-800 dark:text-gold-400 font-semibold hover:underline">
          الأربعون النووية ←
        </NuxtLink>
      </div>
      <p class="font-sans text-sm sm:text-base text-neutral-900 dark:text-sand-50 leading-[2.1] font-medium mb-3">
        {{ todayHadith.text }}
      </p>
      <div class="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 pt-2 border-t border-sand-100 dark:border-neutral-700/60">
        <span>عن {{ todayHadith.narrator }}</span>
        <span class="text-emerald-600 font-semibold">{{ todayHadith.grade }}</span>
      </div>
    </section>

    <!-- شبكة الخدمات والأقسام الرئيسية -->
    <section>
      <h2 class="text-lg font-bold text-primary-950 dark:text-sand-50 mb-4">أقسام المنصة</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <NuxtLink
          v-for="item in quickServices"
          :key="item.to"
          :to="item.to"
          class="group p-5 rounded-2xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 hover:border-primary-500 dark:hover:border-primary-400 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div>
            <div class="w-11 h-11 rounded-xl bg-sand-100 dark:bg-sand-700 text-2xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              {{ item.icon }}
            </div>
            <h3 class="text-sm font-bold text-primary-950 dark:text-sand-50 mb-1 group-hover:text-primary-700 dark:group-hover:text-gold-400 transition-colors">
              {{ item.title }}
            </h3>
            <p class="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              {{ item.desc }}
            </p>
          </div>
          <div class="mt-4 pt-3 border-t border-sand-100 dark:border-neutral-700/60 flex items-center text-xs font-semibold text-primary-700 dark:text-gold-400">
            <span>دخول القسم</span>
            <span class="ms-1 group-hover:-translate-x-1 transition-transform">←</span>
          </div>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
