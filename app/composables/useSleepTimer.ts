import { ref, computed } from 'vue'
import { useAudioPlayer } from '~/composables/useAudioPlayer'

const remainingSeconds = ref<number>(0)
const selectedDuration = ref<number | null>(null)
let intervalId: any = null

export function useSleepTimer() {
  const { togglePlay, playerState } = useAudioPlayer()

  const isActive = computed(() => remainingSeconds.value > 0)

  const formattedTime = computed(() => {
    if (remainingSeconds.value <= 0) return '00:00'
    const mins = Math.floor(remainingSeconds.value / 60)
    const secs = remainingSeconds.value % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  })

  function startTimer(minutes: number) {
    clearTimer()
    selectedDuration.value = minutes
    remainingSeconds.value = minutes * 60

    intervalId = setInterval(() => {
      if (remainingSeconds.value > 1) {
        remainingSeconds.value--
      } else {
        clearTimer()
        // إيقاف بث الراديو إن كان يعمل
        if (playerState.value === 'playing') {
          togglePlay()
        }
        // إيقاف أي مشغل صوت آخر في الصفحة (كتلاوة الآيات)
        if (typeof window !== 'undefined') {
          document.querySelectorAll('audio').forEach((el) => {
            el.pause()
          })
        }
      }
    }, 1000)
  }

  function clearTimer() {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
    remainingSeconds.value = 0
    selectedDuration.value = null
  }

  return {
    isActive,
    remainingSeconds,
    selectedDuration,
    formattedTime,
    startTimer,
    clearTimer
  }
}
