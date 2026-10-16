export interface Coordinates {
  latitude: number
  longitude: number
}

export interface CityOption {
  name: string
  country: string
  coordinates: Coordinates
  timezoneOffset: number // الساعات بالنسبة لـ UTC
  method: 'Egypt' | 'Makkah' | 'MWL'
}

export interface PrayerTimesResult {
  fajr: string
  sunrise: string
  dhuhr: string
  asr: string
  maghrib: string
  isha: string
  nextPrayer: {
    name: string
    time: string
    remainingMinutes: number
  }
}
