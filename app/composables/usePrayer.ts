import { ref, computed } from 'vue'
import { defaultCities } from '~/data/cities'
import { calculatePrayerTimes, calculateQiblaAngle } from '~/utils/astronomy'
import type { CityOption, PrayerTimesResult } from '~/types/prayer'

const selectedCity = ref<CityOption>(defaultCities[0])
const customCoordinates = ref<{ latitude: number; longitude: number } | null>(null)

export function usePrayer() {
  const currentCoords = computed(() => {
    return customCoordinates.value || selectedCity.value.coordinates
  })

  const qiblaAngle = computed(() => {
    return Math.round(calculateQiblaAngle(currentCoords.value))
  })

  const prayerTimes = computed((): PrayerTimesResult => {
    const now = new Date()
    const isMakkah = selectedCity.value.method === 'Makkah'
    const fajrAngle = isMakkah ? 18.5 : 19.5
    const ishaAngle = isMakkah ? 18.0 : 17.5

    const times = calculatePrayerTimes(currentCoords.value, now, fajrAngle, ishaAngle)

    const prayers = [
      { name: 'الفجر', time: times.fajr },
      { name: 'الظهر', time: times.dhuhr },
      { name: 'العصر', time: times.asr },
      { name: 'المغرب', time: times.maghrib },
      { name: 'العشاء', time: times.isha }
    ]

    const currentMinutes = now.getHours() * 60 + now.getMinutes()
    let next = prayers[0]
    let remainingMinutes = 0

    for (const p of prayers) {
      const [h, m] = p.time.split(':').map(Number)
      const pMinutes = h * 60 + m
      if (pMinutes > currentMinutes) {
        next = p
        remainingMinutes = pMinutes - currentMinutes
        break
      }
    }

    if (remainingMinutes === 0) {
      const [fh, fm] = times.fajr.split(':').map(Number)
      const fajrTomorrow = 1440 - currentMinutes + (fh * 60 + fm)
      next = prayers[0]
      remainingMinutes = fajrTomorrow
    }

    return {
      fajr: times.fajr,
      sunrise: times.sunrise,
      dhuhr: times.dhuhr,
      asr: times.asr,
      maghrib: times.maghrib,
      isha: times.isha,
      nextPrayer: {
        name: next.name,
        time: next.time,
        remainingMinutes
      }
    }
  })

  function setCity(city: CityOption) {
    selectedCity.value = city
    customCoordinates.value = null
  }

  function detectLocation(): Promise<boolean> {
    return new Promise((resolve) => {
      if (typeof window !== 'undefined' && 'geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            customCoordinates.value = {
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude
            }
            resolve(true)
          },
          () => resolve(false),
          { timeout: 7000 }
        )
      } else {
        resolve(false)
      }
    })
  }

  return {
    cities: defaultCities,
    selectedCity,
    currentCoords,
    qiblaAngle,
    prayerTimes,
    setCity,
    detectLocation
  }
}
