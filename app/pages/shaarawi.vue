<script setup lang="ts">
import { ref, computed } from 'vue'
import { useShaarawiPlayer } from '~/composables/useShaarawiPlayer'
import { useSleepTimer } from '~/composables/useSleepTimer'
import SleepTimerModal from '~/components/shared/SleepTimerModal.vue'

const {
  currentEpisode,
  isPlaying,
  isLoading,
  currentTime,
  duration,
  errorMessage,
  episodes,
  playEpisode,
  togglePlay,
  seek,
  forward10,
  backward10,
  formatTime
} = useShaarawiPlayer()

const { isActive: isTimerActive, formattedTime: timerLeft } = useSleepTimer()
const isTimerModalOpen = ref(false)
const searchQuery = ref('')

const filteredEpisodes = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return episodes
  return episodes.filter(e =>
    e.title.includes(q) ||
    e.surahName.includes(q) ||
    e.description.includes(q)
  )
})

function onSeekChange(e: any) {
  seek(Number(e.target.value))
}
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <!-- ترويسة القسم وبطاقة الإمام الشعراوي -->
    <div class="rounded-3xl bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-sand-50 p-6 sm:p-10 mb-8 shadow-md border border-primary-800 relative overflow-hidden">
      <div class="max-w-2xl relative z-10">
        <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gold-500/20 text-gold-300 border border-gold-400/30 mb-3">
          إمام الدعاة وعلامة العصر
        </span>
        <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
          خواطر فضيلة الشيخ محمد متولي الشعراوي
        </h1>
        <p class="text-xs sm:text-sm text-sand-200 leading-relaxed">
          مكتبة صوتية تجمع خواطر وتفسير الشيخ الشعراوي لسور القرآن الكريم بأسلوبه السلس الفريد الذي يجمع بين عمق المعنى وبلاغة البيان. اختر السورة واستمع للحلقة التي تريدها مباشرة.
        </p>
      </div>
    </div>

    <!-- بطاقة المشغل الصوتي المتقدمة -->
    <div class="sticky top-20 z-30 mb-8 p-5 sm:p-7 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-lg backdrop-blur">
      <div class="flex flex-col gap-4">
        <!-- معلومات الحلقة الحالية -->
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-primary-900 text-gold-400 flex items-center justify-center text-xl shrink-0">
              🎙️
            </div>
            <div>
              <span class="text-[11px] font-bold text-gold-700 dark:text-gold-400 block mb-0.5">يتم الاستماع الآن إلى:</span>
              <h2 class="text-sm sm:text-base font-bold text-primary-950 dark:text-sand-50 line-clamp-1">
                {{ currentEpisode.title }}
              </h2>
            </div>
          </div>

          <!-- مؤشر مؤقت النوم وزر التفعيل -->
          <button
            type="button"
            class="px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0"
            :class="isTimerActive
              ? 'bg-gold-500 text-primary-950 border-gold-500'
              : 'bg-sand-100 dark:bg-sand-700 text-neutral-700 dark:text-sand-200 border-sand-300 dark:border-neutral-700 hover:bg-sand-200'
            "
            @click="isTimerModalOpen = true"
          >
            <span>⏱️</span>
            <span>{{ isTimerActive ? timerLeft : 'مؤقت نوم' }}</span>
          </button>
        </div>

        <!-- شريط التمرير والوقت (Seeker Bar) -->
        <div class="space-y-1">
          <input
            type="range"
            min="0"
            :max="duration || 100"
            :value="currentTime"
            class="w-full accent-gold-500 cursor-pointer h-1.5 bg-sand-200 dark:bg-sand-700 rounded-lg"
            @input="onSeekChange"
          />
          <div class="flex items-center justify-between text-[11px] font-sans text-neutral-400">
            <span>{{ formatTime(currentTime) }}</span>
            <span>{{ formatTime(duration) }}</span>
          </div>
        </div>

        <!-- أزرار التحكم في التشغيل (ترجيع 10 ثوان، تشغيل/إيقاف، تقديم 10 ثوان) -->
        <div class="flex items-center justify-center gap-4 pt-1">
          <button
            type="button"
            class="p-2.5 rounded-full bg-sand-100 dark:bg-sand-700 text-neutral-700 dark:text-sand-200 hover:bg-sand-200 text-xs font-bold flex items-center gap-1"
            title="ترجيع 10 ثوانٍ"
            @click="backward10"
          >
            <span>-10 ث</span>
            <span>↺</span>
          </button>

          <button
            type="button"
            class="px-8 py-3 rounded-2xl bg-primary-900 hover:bg-primary-800 text-gold-400 font-bold text-sm shadow-md transition-transform active:scale-95 flex items-center gap-2"
            :disabled="isLoading"
            @click="togglePlay"
          >
            <span v-if="isLoading" class="inline-block w-4 h-4 border-2 border-gold-400 border-t-transparent rounded-full animate-spin"></span>
            <span v-else-if="isPlaying">⏸️ إيقاف مؤقت</span>
            <span v-else>▶️ متابعة الاستماع</span>
          </button>

          <button
            type="button"
            class="p-2.5 rounded-full bg-sand-100 dark:bg-sand-700 text-neutral-700 dark:text-sand-200 hover:bg-sand-200 text-xs font-bold flex items-center gap-1"
            title="تقديم 10 ثوانٍ"
            @click="forward10"
          >
            <span>↻</span>
            <span>+10 ث</span>
          </button>
        </div>

        <div v-if="errorMessage" class="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 text-xs text-center">
          {{ errorMessage }}
        </div>
      </div>
    </div>

    <!-- شريط البحث في الحلقات والسور -->
    <div class="mb-6 flex items-center justify-between gap-4">
      <div class="relative flex-1">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="ابحث باسم السورة أو الخاطرة (مثال: الفاتحة، الكهف، يس)..."
          class="w-full ps-10 pe-4 py-2.5 rounded-2xl bg-white dark:bg-sand-800 border border-sand-300 dark:border-neutral-700 text-xs sm:text-sm focus:ring-2 focus:ring-primary-500 text-neutral-800 dark:text-sand-50"
        />
        <span class="absolute inset-y-0 start-3 flex items-center text-neutral-400 text-xs">🔍</span>
      </div>
      <span class="text-xs text-neutral-400 shrink-0">{{ filteredEpisodes.length }} خاطرة</span>
    </div>

    <!-- شبكة تسجيلات الحلقات المتاحة -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        v-for="ep in filteredEpisodes"
        :key="ep.id"
        class="p-5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between"
        :class="ep.id === currentEpisode.id
          ? 'bg-primary-50/80 dark:bg-sand-800 border-primary-500 shadow-sm ring-1 ring-primary-500/30'
          : 'bg-white dark:bg-sand-800/80 border-sand-200 dark:border-neutral-800 hover:border-primary-300 shadow-sm'
        "
        @click="playEpisode(ep)"
      >
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
              :class="ep.id === currentEpisode.id ? 'bg-primary-900 text-gold-400' : 'bg-sand-100 dark:bg-sand-700 text-neutral-600 dark:text-neutral-300'"
            >
              سورة {{ ep.surahName }}
            </span>
            <span class="text-[11px] text-neutral-400 font-sans">{{ ep.duration }}</span>
          </div>

          <h3 class="text-sm sm:text-base font-bold text-primary-950 dark:text-sand-50 mb-1">
            {{ ep.title }}
          </h3>
          <p class="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-4">
            {{ ep.description }}
          </p>
        </div>

        <div class="pt-3 border-t border-sand-100 dark:border-neutral-700/60 flex items-center justify-between">
          <span class="text-[11px] font-semibold text-neutral-400">
            {{ ep.id === currentEpisode.id && isPlaying ? '🎙️ يستمع الآن' : 'تسجيل صوتي كامل' }}
          </span>

          <button
            type="button"
            class="px-4 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm"
            :class="ep.id === currentEpisode.id && isPlaying
              ? 'bg-primary-900 text-gold-400'
              : 'bg-sand-100 dark:bg-sand-700 text-neutral-800 dark:text-sand-200 hover:bg-gold-500 hover:text-primary-950'
            "
          >
            {{ ep.id === currentEpisode.id && isPlaying ? '⏸️ إيقاف' : '▶️ استماع' }}
          </button>
        </div>
      </div>
    </div>

    <!-- نافذة المؤقت -->
    <SleepTimerModal :is-open="isTimerModalOpen" @close="isTimerModalOpen = false" />
  </div>
</template>
