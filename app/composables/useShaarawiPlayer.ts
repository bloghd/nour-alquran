import { ref, readonly } from 'vue'
import type { ShaarawiEpisode } from '~/types/shaarawi'
import { shaarawiEpisodes } from '~/data/shaarawiEpisodes'

const currentEpisode = ref<ShaarawiEpisode>(shaarawiEpisodes[0])
const isPlaying = ref(false)
const isLoading = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const errorMessage = ref<string | null>(null)

let audio: HTMLAudioElement | null = null

export function useShaarawiPlayer() {
  function getAudio(): HTMLAudioElement {
    if (!audio && typeof window !== 'undefined') {
      audio = new Audio()
      audio.preload = 'metadata'

      audio.addEventListener('playing', () => {
        isPlaying.value = true
        isLoading.value = false
        errorMessage.value = null
      })

      audio.addEventListener('waiting', () => {
        isLoading.value = true
      })

      audio.addEventListener('pause', () => {
        isPlaying.value = false
      })

      audio.addEventListener('timeupdate', () => {
        if (audio) {
          currentTime.value = audio.currentTime
        }
      })

      audio.addEventListener('loadedmetadata', () => {
        if (audio) {
          duration.value = audio.duration
        }
      })

      audio.addEventListener('ended', () => {
        isPlaying.value = false
        // الانتقال للحلقة التالية تلقائياً
        const currentIndex = shaarawiEpisodes.findIndex(e => e.id === currentEpisode.value.id)
        if (currentIndex >= 0 && currentIndex < shaarawiEpisodes.length - 1) {
          playEpisode(shaarawiEpisodes[currentIndex + 1])
        }
      })

      audio.addEventListener('error', () => {
        isLoading.value = false
        isPlaying.value = false
        errorMessage.value = 'تعذر تحميل التسجيل الصوتي حالياً، يرجى إعادة المحاولة.'
      })
    }
    return audio!
  }

  function playEpisode(ep: ShaarawiEpisode) {
    if (typeof window === 'undefined') return
    const el = getAudio()

    if (currentEpisode.value.id !== ep.id || !el.src || !el.src.includes(ep.audioUrl)) {
      currentEpisode.value = ep
      el.src = ep.audioUrl
      el.load()
    }

    isLoading.value = true
    errorMessage.value = null
    el.play().catch(() => {
      isLoading.value = false
      isPlaying.value = false
      errorMessage.value = 'اضغط على زر التشغيل لبدء الاستماع.'
    })
  }

  function togglePlay() {
    if (typeof window === 'undefined') return
    const el = getAudio()

    if (isPlaying.value) {
      el.pause()
    } else {
      if (!el.src || !el.src.includes(currentEpisode.value.audioUrl)) {
        el.src = currentEpisode.value.audioUrl
        el.load()
      }
      isLoading.value = true
      errorMessage.value = null
      el.play().catch(() => {
        isLoading.value = false
        isPlaying.value = false
        errorMessage.value = 'اضغط مرة أخرى للمحاولة.'
      })
    }
  }

  function seek(seconds: number) {
    const el = getAudio()
    el.currentTime = Math.max(0, Math.min(duration.value, seconds))
  }

  function forward10() {
    seek(currentTime.value + 10)
  }

  function backward10() {
    seek(currentTime.value - 10)
  }

  function formatTime(sec: number): string {
    if (!sec || isNaN(sec)) return '00:00'
    const mins = Math.floor(sec / 60)
    const secs = Math.floor(sec % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return {
    currentEpisode: readonly(currentEpisode),
    isPlaying: readonly(isPlaying),
    isLoading: readonly(isLoading),
    currentTime: readonly(currentTime),
    duration: readonly(duration),
    errorMessage: readonly(errorMessage),
    episodes: shaarawiEpisodes,
    playEpisode,
    togglePlay,
    seek,
    forward10,
    backward10,
    formatTime
  }
}
