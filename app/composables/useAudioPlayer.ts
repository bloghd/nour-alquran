import { ref, readonly } from 'vue'
import type { RadioStation, PlayerState } from '~/types/radio'
import { radioStations } from '~/data/radioStations'

const currentStation = ref<RadioStation>(radioStations[0])
const playerState = ref<PlayerState>('idle')
const friendlyNotice = ref<string | null>(null)
let audioElement: HTMLAudioElement | null = null

export function useAudioPlayer() {
  function setAudioRef(el: HTMLAudioElement | null) {
    if (el) {
      audioElement = el
      audioElement.preload = 'none'

      audioElement.onplaying = () => {
        playerState.value = 'playing'
        friendlyNotice.value = null
      }

      audioElement.onwaiting = () => {
        playerState.value = 'loading'
      }

      audioElement.onpause = () => {
        if (playerState.value !== 'loading' && playerState.value !== 'error') {
          playerState.value = 'paused'
        }
      }

      audioElement.onerror = () => {
        playerState.value = 'error'
        friendlyNotice.value = 'جودة الاتصال بالبث تأثرت لحظياً، يرجى النقر مرة أخرى للمحاولة أو تجربة محطة أخرى وستعمل معك بسلاسة.'
      }
    }
  }

  function playStation(station: RadioStation) {
    if (!audioElement) return
    currentStation.value = station
    audioElement.src = station.url
    audioElement.load()
    playerState.value = 'loading'
    friendlyNotice.value = null

    audioElement.play().catch(() => {
      playerState.value = 'paused'
      friendlyNotice.value = 'يرجى النقر على زر التشغيل للبدء.'
    })
  }

  function togglePlay() {
    if (!audioElement) return

    if (playerState.value === 'playing') {
      audioElement.pause()
    } else {
      if (!audioElement.src || !audioElement.src.includes(currentStation.value.url)) {
        audioElement.src = currentStation.value.url
        audioElement.load()
      }
      playerState.value = 'loading'
      friendlyNotice.value = null

      audioElement.play().catch(() => {
        playerState.value = 'error'
        friendlyNotice.value = 'تعذر بدء البث في هذه اللحظة، اضغط لإعادة المحاولة أو تنقل بين المحطات.'
      })
    }
  }

  function retry() {
    togglePlay()
  }

  return {
    currentStation: readonly(currentStation),
    playerState: readonly(playerState),
    friendlyNotice: readonly(friendlyNotice),
    stations: radioStations,
    setAudioRef,
    playStation,
    togglePlay,
    retry
  }
}
