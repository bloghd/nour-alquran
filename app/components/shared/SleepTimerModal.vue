<script setup lang="ts">
import { ref } from 'vue'
import { useSleepTimer } from '~/composables/useSleepTimer'

defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const { isActive, selectedDuration, formattedTime, startTimer, clearTimer } = useSleepTimer()

const customMinutes = ref<number | ''>('')
const durations = [
  { mins: 15, label: '15 دقيقة' },
  { mins: 30, label: 'نصف ساعة (30 د)' },
  { mins: 45, label: '45 دقيقة' },
  { mins: 60, label: 'ساعة (60 د)' }
]

function chooseDuration(mins: number) {
  startTimer(mins)
  emit('close')
}

function handleCustomStart() {
  const val = Number(customMinutes.value)
  if (val && val > 0 && val <= 720) { // بحد أقصى 12 ساعة
    startTimer(val)
    customMinutes.value = ''
    emit('close')
  }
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
    <div class="w-full max-w-sm bg-white dark:bg-sand-800 rounded-3xl p-6 shadow-2xl border border-sand-200 dark:border-neutral-700 text-center animate-fade-in">
      <div class="w-12 h-12 mx-auto mb-3 rounded-2xl bg-primary-100 dark:bg-primary-900/50 text-primary-900 dark:text-gold-400 flex items-center justify-center text-2xl">
        ⏱️
      </div>

      <h3 class="text-lg font-bold text-primary-950 dark:text-sand-50 mb-1">
        مؤقت الإيقاف التلقائي
      </h3>
      <p class="text-xs text-neutral-500 dark:text-neutral-400 mb-4 leading-relaxed">
        حدد مدة تشغيل الصوت وسيتوقف المشغل تلقائياً عند انتهائها.
      </p>

      <!-- حالة المؤقت الحالية إن كان يعمل -->
      <div v-if="isActive" class="mb-4 p-3 rounded-2xl bg-gold-50 dark:bg-sand-700/60 border border-gold-300 dark:border-gold-600/30 flex items-center justify-between text-xs">
        <span class="font-semibold text-gold-800 dark:text-gold-300">متبقي على الإيقاف:</span>
        <span class="font-sans font-bold text-base text-primary-950 dark:text-gold-400">{{ formattedTime }}</span>
      </div>

      <!-- خانة الوقت المخصص (أي مدة يحددها المستخدم) -->
      <div class="mb-4 p-3 rounded-2xl bg-sand-50 dark:bg-sand-900/50 border border-sand-200 dark:border-neutral-700">
        <label class="block text-[11px] font-bold text-neutral-600 dark:text-neutral-300 mb-2 text-start">
          تحديد وقت مخصص بالدقائق:
        </label>
        <div class="flex items-center gap-2">
          <input
            v-model.number="customMinutes"
            type="number"
            min="1"
            max="720"
            placeholder="مثال: 10 أو 90 أو 120"
            class="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-sand-800 border border-sand-300 dark:border-neutral-700 text-xs sm:text-sm font-sans focus:ring-2 focus:ring-primary-500 text-neutral-800 dark:text-sand-50"
            @keyup.enter="handleCustomStart"
          />
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-gold-500 hover:bg-gold-600 text-primary-950 text-xs font-bold transition-colors disabled:opacity-50"
            :disabled="!customMinutes || customMinutes <= 0"
            @click="handleCustomStart"
          >
            بدء
          </button>
        </div>
      </div>

      <!-- خيارات سريعة جاهزة -->
      <div class="grid grid-cols-2 gap-2 mb-4">
        <button
          v-for="d in durations"
          :key="d.mins"
          type="button"
          class="py-2 px-3 rounded-xl text-xs font-bold transition-all border text-center"
          :class="selectedDuration === d.mins && isActive
            ? 'bg-primary-900 text-gold-400 border-primary-900 shadow-sm'
            : 'bg-sand-50 dark:bg-sand-700/40 text-neutral-700 dark:text-sand-200 border-sand-200 dark:border-neutral-700 hover:border-primary-400'
          "
          @click="chooseDuration(d.mins)"
        >
          {{ d.label }}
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
