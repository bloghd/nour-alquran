<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAudioPlayer } from '~/composables/useAudioPlayer'
import { useSleepTimer } from '~/composables/useSleepTimer'
import SleepTimerModal from '~/components/shared/SleepTimerModal.vue'

const audioRef = ref<HTMLAudioElement | null>(null)
const isTimerOpen = ref(false)

const {
  currentStation,
  playerState,
  friendlyNotice,
  stations,
  setAudioRef,
  playStation,
  togglePlay,
  retry
} = useAudioPlayer()

const { isActive: isTimerActive, formattedTime } = useSleepTimer()

onMounted(() => {
  if (audioRef.value) {
    setAudioRef(audioRef.value)
  }
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <audio ref="audioRef" class="hidden"></audio>

    <div class="text-center mb-10">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 mb-3">
        بث صوتي مباشر
      </span>
      <h1 class="text-2xl sm:text-4xl font-extrabold text-primary-950 dark:text-sand-50 mb-3">
        إذاعة القرآن الكريم والتلاوات المباشرة
      </h1>
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
        استمع إلى إذاعات القرآن الكريم المعتمدة وتلاوات نخبة من كبار القراء عبر أثير حي ومستمر بجودة عالية.
      </p>
    </div>

    <!-- بطاقة المشغل الأساسية -->
    <div class="bg-white dark:bg-sand-800 rounded-3xl p-6 sm:p-8 shadow-sm border border-sand-200 dark:border-neutral-800 mb-10">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div class="flex items-center gap-4 text-center sm:text-start">
          <div class="w-16 h-16 rounded-2xl bg-primary-900 text-gold-400 flex items-center justify-center text-3xl shadow-inner border border-gold-500/20 shrink-0">
            📻
          </div>
          <div>
            <div class="flex items-center gap-2 justify-center sm:justify-start mb-1">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                :class="{
                  'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300': playerState === 'playing',
                  'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300': playerState === 'loading',
                  'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300': playerState === 'paused' || playerState === 'idle' || playerState === 'error'
                }"
              >
                <span v-if="playerState === 'playing'" class="w-2 h-2 rounded-full bg-emerald-500 me-1.5 animate-pulse"></span>
                {{ 
                  playerState === 'playing' ? 'بث مباشر نشط' :
                  playerState === 'loading' ? 'جارِ تهيئة البث...' : 'جاهز للاستماع'
                }}
              </span>

              <!-- مؤشر الوقت المتبقي في البطاقة -->
              <span
                v-if="isTimerActive"
                class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-gold-100 text-gold-900 dark:bg-gold-950 dark:text-gold-300 border border-gold-400/40"
              >
                <span>⏱️</span>
                <span class="font-sans">{{ formattedTime }}</span>
              </span>
            </div>
            <h2 class="text-xl font-bold text-primary-950 dark:text-sand-50">{{ currentStation.name }}</h2>
            <p class="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">{{ currentStation.description }}</p>
          </div>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <!-- زر فتح نافذة المؤقت -->
          <button
            type="button"
            class="p-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all"
            :class="isTimerActive
              ? 'bg-gold-500 text-primary-950 border-gold-500 shadow-sm'
              : 'bg-sand-100 dark:bg-sand-700 text-neutral-700 dark:text-sand-200 border-sand-300 dark:border-neutral-700 hover:bg-sand-200'
            "
            title="مؤقت الإيقاف التلقائي"
            @click="isTimerOpen = true"
          >
            <span>⏱️</span>
            <span>{{ isTimerActive ? formattedTime : 'مؤقت نوم' }}</span>
          </button>

          <!-- زر التشغيل -->
          <button
            type="button"
            class="px-8 py-3.5 rounded-2xl bg-primary-900 hover:bg-primary-800 text-gold-400 font-bold text-base shadow-md transition-transform active:scale-95 flex items-center gap-2 focus:ring-2 focus:ring-primary-500"
            :disabled="playerState === 'loading'"
            @click="togglePlay"
          >
            <span v-if="playerState === 'loading'" class="inline-block w-5 h-5 border-2 border-gold-400 border-t-transparent rounded-full animate-spin"></span>
            <span v-else-if="playerState === 'playing'">⏸️ إيقاف مؤقت</span>
            <span v-else>▶️ استماع الآن</span>
          </button>
        </div>
      </div>

      <div v-if="friendlyNotice" class="mt-6 p-4 rounded-2xl bg-sand-100 dark:bg-sand-700/60 border border-sand-300 dark:border-neutral-700 text-neutral-700 dark:text-sand-200 text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <span class="text-base">💡</span>
          <span>{{ friendlyNotice }}</span>
        </div>
        <button
          type="button"
          class="px-4 py-1.5 bg-primary-900 hover:bg-primary-800 text-gold-400 rounded-xl text-xs font-bold shrink-0 transition-colors"
          @click="retry"
        >
          إعادة المحاولة
        </button>
      </div>
    </div>

    <!-- قائمة المحطات -->
    <div>
      <h3 class="text-lg font-bold text-primary-950 dark:text-sand-50 mb-4">المحطات والإذاعات المتاحة</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="station in stations"
          :key="station.id"
          class="p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between"
          :class="station.id === currentStation.id
            ? 'bg-primary-50/80 dark:bg-sand-800 border-primary-500 shadow-sm'
            : 'bg-white dark:bg-sand-800/60 border-sand-200 dark:border-neutral-800 hover:border-primary-300'
          "
          @click="playStation(station)"
        >
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shrink-0"
              :class="station.id === currentStation.id ? 'bg-primary-900 text-gold-400' : 'bg-sand-100 dark:bg-sand-700 text-neutral-600 dark:text-neutral-300'"
            >
              {{ station.id === currentStation.id && playerState === 'playing' ? '🔊' : '📻' }}
            </div>
            <div>
              <h4 class="text-sm font-bold text-primary-950 dark:text-sand-50">{{ station.name }}</h4>
              <p class="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{{ station.country }} • {{ station.city }}</p>
            </div>
          </div>
          
          <button
            type="button"
            class="px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0"
            :class="station.id === currentStation.id && playerState === 'playing'
              ? 'bg-primary-900 text-gold-400'
              : 'bg-sand-100 dark:bg-sand-700 text-neutral-700 dark:text-neutral-200 hover:bg-primary-100'
            "
          >
            {{ station.id === currentStation.id && playerState === 'playing' ? 'يعمل الآن' : 'استماع' }}
          </button>
        </div>
      </div>
    </div>

    <!-- نافذة المؤقت -->
    <SleepTimerModal :is-open="isTimerOpen" @close="isTimerOpen = false" />
  </div>
</template>
