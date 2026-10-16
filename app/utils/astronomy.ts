import type { Coordinates } from '~/types/prayer'

export const KAABA_COORDS: Coordinates = { latitude: 21.422487, longitude: 39.826206 }

// حساب زاوية القبلة الدقيقة بالدرجات من الشمال الجغرافي (0° إلى 360°)
export function calculateQiblaAngle(userCoords: Coordinates): number {
  const phiK = (KAABA_COORDS.latitude * Math.PI) / 180
  const lambdaK = (KAABA_COORDS.longitude * Math.PI) / 180
  const phi = (userCoords.latitude * Math.PI) / 180
  const lambda = (userCoords.longitude * Math.PI) / 180

  const deltaLambda = lambdaK - lambda
  const y = Math.sin(deltaLambda) * Math.cos(phiK)
  const x = Math.cos(phi) * Math.sin(phiK) - Math.sin(phi) * Math.cos(phiK) * Math.cos(deltaLambda)

  const qiblaRad = Math.atan2(y, x)
  const qiblaDeg = (qiblaRad * 180) / Math.PI
  return (qiblaDeg + 360) % 360
}

// حساب المسافة المباشرة إلى الكعبة المشرفة بالكيلومتر (معادلة هافرسين)
export function calculateDistanceToKaaba(userCoords: Coordinates): number {
  const R = 6371 // نصف قطر الأرض بالكيلومتر
  const phi1 = (userCoords.latitude * Math.PI) / 180
  const phi2 = (KAABA_COORDS.latitude * Math.PI) / 180
  const deltaPhi = phi2 - phi1
  const deltaLambda = ((KAABA_COORDS.longitude - userCoords.longitude) * Math.PI) / 180

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return Math.round(R * c)
}

// حساب مواقيت الصلاة فلكياً
export function calculatePrayerTimes(
  coords: Coordinates,
  date: Date,
  fajrAngle = 19.5,
  ishaAngle = 17.5
) {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24
  )

  const b = (2 * Math.PI * (dayOfYear - 81)) / 365
  const equationOfTime = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b)
  const declination = 23.45 * Math.sin(((dayOfYear - 81) * 2 * Math.PI) / 365)

  const toRad = (deg: number) => (deg * Math.PI) / 180
  const toDeg = (rad: number) => (rad * 180) / Math.PI

  const timezoneOffsetHours = -date.getTimezoneOffset() / 60
  const solarNoonMin = 720 - 4 * coords.longitude - equationOfTime + timezoneOffsetHours * 60

  function getHourAngle(altitudeDeg: number): number {
    const phi = toRad(coords.latitude)
    const delta = toRad(declination)
    const alt = toRad(altitudeDeg)
    const cosH = (Math.sin(alt) - Math.sin(phi) * Math.sin(delta)) / (Math.cos(phi) * Math.cos(delta))
    if (cosH > 1 || cosH < -1) return 0
    return toDeg(Math.acos(cosH)) * 4
  }

  const sunriseSunsetOnHorizon = -0.833
  const sunRiseSetDiff = getHourAngle(sunriseSunsetOnHorizon)

  const fajrDiff = getHourAngle(-fajrAngle)
  const ishaDiff = getHourAngle(-ishaAngle)

  const phi = toRad(coords.latitude)
  const delta = toRad(declination)
  const asrAltitude = toDeg(Math.atan(1 / (1 + Math.tan(Math.abs(phi - delta)))))
  const asrDiff = getHourAngle(asrAltitude)

  const formatMin = (mins: number) => {
    let normalized = (mins + 1440) % 1440
    const h = Math.floor(normalized / 60)
    const m = Math.floor(normalized % 60)
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
  }

  return {
    fajr: formatMin(solarNoonMin - fajrDiff),
    sunrise: formatMin(solarNoonMin - sunRiseSetDiff),
    dhuhr: formatMin(solarNoonMin),
    asr: formatMin(solarNoonMin + asrDiff),
    maghrib: formatMin(solarNoonMin + sunRiseSetDiff),
    isha: formatMin(solarNoonMin + ishaDiff),
  }
}
