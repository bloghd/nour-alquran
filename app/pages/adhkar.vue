<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { adhkarList } from '~/data/adhkar'
import type { DhikrCategoryKey } from '~/types/adhkar'

const activeTab = ref<'adhkar' | 'tasbeeh'>('adhkar')
const selectedCategory = ref<DhikrCategoryKey>('morning')

// حالة عدادات الأذكار المؤقتة
const userCounts = ref<Record<number, number>>({})

function getCount(id: number) {
  return userCounts.value[id] || 0
}

function incrementDhikr(id: number, maxCount: number) {
  const current = getCount(id)
  if (current < maxCount) {
    userCounts.value[id] = current + 1
    // اهتزاز لمسي خفيف
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(35)
    }
  }
}

function resetDhikr(id: number) {
  userCounts.value[id] = 0
}

const filteredAdhkar = computed(() => {
  return adhkarList.filter(a => a.category === selectedCategory.value)
})

// منطق السبحة الإلكترونية
const tasbeehPhrases = [
  'سُبْحَانَ اللَّهِ',
  'الْحَمْدُ لِلَّهِ',
  'لاَ إِلَهَ إِلاَّ اللَّهُ',
  'اللَّهُ أَكْبَرُ',
  'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
  'لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ',
  'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ'
]

const currentPhrase = ref(tasbeehPhrases[0])
const tasbeehCount = ref(0)
const tasbeehTarget = ref(33)
const totalTasbeehAllTime = ref(0)

onMounted(() => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('nour_tasbeeh_total')
    if (saved) totalTasbeehAllTime.value = parseInt(saved, 10) || 0
  }
})

function countTasbeeh() {
  tasbeehCount.value++
  totalTasbeehAllTime.value++
  if (typeof window !== 'undefined') {
    localStorage.setItem('nour_tasbeeh_total', totalTasbeehAllTime.value.toString())
  }

  // اهتزاز لمسي
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    if (tasbeehCount.value % tasbeehTarget.value === 0) {
      navigator.vibrate([60, 50, 60]) // اهتزاز مميز عند بلوغ الهدف
    } else {
      navigator.vibrate(40)
    }
  }
}

function resetCurrentTasbeeh() {
  tasbeehCount.value = 0
}

// حساب التاريخ الهجري الدقيق بواسطة Intl المدمج
const hijriDateString = computed(() => {
  try {
    const formatter = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
    return formatter.format(new Date())
  } catch {
    return 'التقويم الهجري متاح'
  }
})

const gregorianDateString = computed(() => {
  return new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date())
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
    <!-- بطاقة التاريخ الهجري والميلادي اليومي -->
    <div class="mb-8 p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-primary-950 via-primary-900 to-primary-800 text-sand-50 shadow-md border border-primary-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
      <div>
        <span class="text-xs font-semibold text-gold-400 block mb-1">تاريخ اليوم</span>
        <h2 class="text-xl sm:text-2xl font-bold font-quran text-sand-50">{{ hijriDateString }}</h2>
        <p class="text-xs text-sand-300 mt-1">{{ gregorianDateString }}</p>
      </div>
      <div class="px-4 py-2 rounded-2xl bg-primary-800/80 border border-gold-500/20 text-center">
        <span class="text-[11px] text-sand-300 block">إجمالي التسبيحات</span>
        <span class="font-sans text-xl font-bold text-gold-300">{{ totalTasbeehAllTime }}</span>
      </div>
    </div>

    <!-- التبديل بين الأذكار والسبحة -->
    <div class="flex items-center justify-center gap-2 mb-8">
      <button
        type="button"
        class="px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-sm"
        :class="activeTab === 'adhkar' ? 'bg-primary-900 text-gold-400 shadow-md' : 'bg-white dark:bg-sand-800 text-neutral-600 dark:text-neutral-300 border border-sand-200 dark:border-neutral-800'"
        @click="activeTab = 'adhkar'"
      >
        📖 أذكار المسلم
      </button>
      <button
        type="button"
        class="px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-sm"
        :class="activeTab === 'tasbeeh' ? 'bg-primary-900 text-gold-400 shadow-md' : 'bg-white dark:bg-sand-800 text-neutral-600 dark:text-neutral-300 border border-sand-200 dark:border-neutral-800'"
        @click="activeTab = 'tasbeeh'"
      >
        📿 السبحة الإلكترونية
      </button>
    </div>

    <!-- قسم أذكار المسلم -->
    <div v-if="activeTab === 'adhkar'">
      <!-- شريط تبويب فئات الأذكار -->
      <div class="flex flex-wrap items-center justify-center gap-2 mb-8">
        <button
          type="button"
          class="px-4 py-2 rounded-xl text-xs font-bold transition-colors"
          :class="selectedCategory === 'morning' ? 'bg-gold-500 text-primary-950 shadow-sm' : 'bg-sand-100 dark:bg-sand-800 text-neutral-600 dark:text-neutral-300'"
          @click="selectedCategory = 'morning'"
        >
          أذكار الصباح
        </button>
        <button
          type="button"
          class="px-4 py-2 rounded-xl text-xs font-bold transition-colors"
          :class="selectedCategory === 'evening' ? 'bg-gold-500 text-primary-950 shadow-sm' : 'bg-sand-100 dark:bg-sand-800 text-neutral-600 dark:text-neutral-300'"
          @click="selectedCategory = 'evening'"
        >
          أذكار المساء
        </button>
        <button
          type="button"
          class="px-4 py-2 rounded-xl text-xs font-bold transition-colors"
          :class="selectedCategory === 'after_prayer' ? 'bg-gold-500 text-primary-950 shadow-sm' : 'bg-sand-100 dark:bg-sand-800 text-neutral-600 dark:text-neutral-300'"
          @click="selectedCategory = 'after_prayer'"
        >
          بعد الصلاة
        </button>
        <button
          type="button"
          class="px-4 py-2 rounded-xl text-xs font-bold transition-colors"
          :class="selectedCategory === 'sleep' ? 'bg-gold-500 text-primary-950 shadow-sm' : 'bg-sand-100 dark:bg-sand-800 text-neutral-600 dark:text-neutral-300'"
          @click="selectedCategory = 'sleep'"
        >
          أذكار النوم
        </button>
      </div>

      <!-- بطاقات الأذكار -->
      <div class="space-y-4">
        <div
          v-for="item in filteredAdhkar"
          :key="item.id"
          class="p-6 rounded-3xl bg-white dark:bg-sand-800 border transition-all"
          :class="getCount(item.id) >= item.count ? 'border-emerald-500/40 bg-emerald-50/20 dark:bg-sand-800' : 'border-sand-200 dark:border-neutral-800 shadow-sm'"
        >
          <!-- متن الذكر المشكول -->
          <p class="font-sans text-base sm:text-lg leading-[2.1] text-neutral-900 dark:text-sand-50 mb-4 font-medium">
            {{ item.text }}
          </p>

          <!-- الفضل والسند إن وجد -->
          <div v-if="item.reward || item.source" class="mb-4 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed bg-sand-50 dark:bg-sand-900/60 p-3 rounded-xl border border-sand-200 dark:border-neutral-700/60">
            <span v-if="item.reward" class="block font-semibold text-gold-700 dark:text-gold-400 mb-0.5">💡 {{ item.reward }}</span>
            <span v-if="item.source" class="block text-neutral-400">المصدر: {{ item.source }}</span>
          </div>

          <!-- شريط العداد التفاعلي لكل ذكر -->
          <div class="pt-3 border-t border-sand-100 dark:border-neutral-700/60 flex items-center justify-between">
            <span class="text-xs font-semibold" :class="getCount(item.id) >= item.count ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-400'">
              {{ getCount(item.id) >= item.count ? '✓ تم إكمال الذكر' : `المتبقي: ${item.count - getCount(item.id)} مرة` }}
            </span>

            <div class="flex items-center gap-3">
              <button
                v-if="getCount(item.id) > 0"
                type="button"
                class="text-xs text-neutral-400 hover:text-neutral-600"
                @click="resetDhikr(item.id)"
              >
                إعادة
              </button>

              <button
                type="button"
                class="px-6 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-sm"
                :class="getCount(item.id) >= item.count
                  ? 'bg-emerald-600 text-white cursor-default'
                  : 'bg-primary-900 hover:bg-primary-800 text-gold-400'
                "
                :disabled="getCount(item.id) >= item.count"
                @click="incrementDhikr(item.id, item.count)"
              >
                {{ getCount(item.id) }} / {{ item.count }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- قسم السبحة الإلكترونية التفاعلية -->
    <div v-else class="max-w-md mx-auto text-center">
      <div class="bg-white dark:bg-sand-800 p-8 rounded-3xl border border-sand-200 dark:border-neutral-800 shadow-sm flex flex-col items-center">
        <!-- اختيار صيغة الذكر -->
        <label class="text-xs font-semibold text-neutral-500 mb-2 block">اختر صيغة التسبيح:</label>
        <select
          v-model="currentPhrase"
          class="w-full mb-6 px-4 py-2.5 rounded-xl bg-sand-100 dark:bg-sand-700 text-xs sm:text-sm font-bold border-none focus:ring-2 focus:ring-primary-500 text-neutral-800 dark:text-sand-100 text-center"
          @change="resetCurrentTasbeeh"
        >
          <option v-for="p in tasbeehPhrases" :key="p" :value="p">{{ p }}</option>
        </select>

        <h3 class="font-sans text-xl sm:text-2xl font-extrabold text-primary-950 dark:text-sand-50 mb-6 min-h-[3rem] flex items-center justify-center">
          {{ currentPhrase }}
        </h3>

        <!-- العداد الرقمي الرئيسي -->
        <div class="font-sans text-6xl sm:text-7xl font-black text-primary-900 dark:text-gold-400 mb-8 tracking-wider">
          {{ tasbeehCount }}
        </div>

        <!-- زر التسبيح الدائري الضخم المريح باللمس -->
        <button
          type="button"
          class="w-44 h-44 rounded-full bg-gradient-to-tr from-primary-950 to-primary-800 text-gold-300 font-bold text-xl shadow-xl hover:shadow-2xl transition-transform active:scale-90 flex flex-col items-center justify-center border-4 border-gold-400/40 focus:outline-none mb-8"
          @click="countTasbeeh"
        >
          <span class="text-3xl mb-1">👆</span>
          <span class="text-sm tracking-wide">اضغط للتسبيح</span>
        </button>

        <!-- أدوات التحكم والهدف -->
        <div class="w-full flex items-center justify-between text-xs text-neutral-500 pt-4 border-t border-sand-100 dark:border-neutral-700">
          <div class="flex items-center gap-1">
            <span>الدورة:</span>
            <button
              type="button"
              class="px-2 py-1 rounded font-bold"
              :class="tasbeehTarget === 33 ? 'bg-primary-900 text-gold-400' : 'bg-sand-100 dark:bg-sand-700'"
              @click="tasbeehTarget = 33"
            >
              33
            </button>
            <button
              type="button"
              class="px-2 py-1 rounded font-bold"
              :class="tasbeehTarget === 100 ? 'bg-primary-900 text-gold-400' : 'bg-sand-100 dark:bg-sand-700'"
              @click="tasbeehTarget = 100"
            >
              100
            </button>
          </div>

          <button
            type="button"
            class="text-rose-600 hover:underline font-bold"
            @click="resetCurrentTasbeeh"
          >
            تصفير العداد
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
