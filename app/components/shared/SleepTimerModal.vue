<script setup lang="ts">
import { useSleepTimer } from '~/composables/useSleepTimer'

defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const { isActive, selectedDuration, formattedTime, startTimer, clearTimer } = useSleepTimer()

const durations = [
  { mins: 15, label: '15 دقيقة' },
  { mins: 30, label: '30 دقيقة (نصف ساعة)' },
  { mins: 45, label: '45 دقيقة' },
  { mins: 60, label: '60 دقيقة (ساعة كاملة)' }
]

function chooseDuration(mins: number) {
  startTimer(mins)
  emit('close')
}

function stopTimer() {
  clearTimer()
  emit('close')
}
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    @click.self="emit('close')"
  >
    <div class="w-full max-w-sm bg-white dark:bg-sand-800 rounded-3xl p-6 shadow-2xl border border-sand-200 dark:border-neutral-700 text-center">
      <div class="w-12 h-12 mx-auto mb-3 rounded-2xl bg-primary-100 dark:bg-primary-900/50 text-primary-900 dark:text-gold-400 flex items-center justify-center text-2xl">
        ⏱️
      </div>

      <h3 class="text-lg font-bold text-primary-950 dark:text-sand-50 mb-1">
        مؤقت الإيقاف التلقائي
      </h3>
      <p class="text-xs text-neutral-500 dark:text-neutral-400 mb-5 leading-relaxed">
        إيقاف تلاوة القرآن أو البث تلقائيًا بعد انتهاء المدة لمساعدتك على النوم والراحة.
      </p>

      <!-- حالة المؤقت الحالية -->
      <div v-if="isActive" class="mb-4 p-3 rounded-2xl bg-gold-50 dark:bg-sand-700/60 border border-gold-300 dark:border-gold-600/30 flex items-center justify-between text-xs">
        <span class="font-semibold text-gold-800 dark:text-gold-300">متبقي على الإيقاف:</span>
        <span class="font-sans font-bold text-base text-primary-950 dark:text-gold-400">{{ formattedTime }}</span>
      </div>

      <!-- خيارات المدد -->
      <div class="space-y-2 mb-4">
        <button
          v-for="d in durations"
          :key="d.mins"
          type="button"
          class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-between border"
          :class="selectedDuration === d.mins && isActive
            ? 'bg-primary-900 text-gold-400 border-primary-900 shadow-sm'
            : 'bg-sand-50 dark:bg-sand-700/40 text-neutral-800 dark:text-sand-100 border-sand-200 dark:border-neutral-700 hover:border-primary-400'
          "
          @click="chooseDuration(d.mins)"
        >
          <span>{{ d.label }}</span>
          <span v-if="selectedDuration === d.mins && isActive">✓</span>
        </button>
      </div>

      <!-- أزرار الإلغاء والإغلاق -->
      <div class="flex items-center gap-2 pt-2 border-t border-sand-100 dark:border-neutral-700">
        <button
          v-if="isActive"
          type="button"
          class="flex-1 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 transition-colors"
          @click="stopTimer"
        >
          إلغاء المؤقت
        </button>
        <button
          type="button"
          class="flex-1 py-2 rounded-xl bg-sand-100 dark:bg-sand-700 text-neutral-700 dark:text-sand-200 text-xs font-bold hover:bg-sand-200 transition-colors"
          @click="emit('close')"
        >
          إغلاق
        </button>
      </div>
    </div>
  </div>
</template>
