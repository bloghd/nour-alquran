import type { CityOption } from '~/types/prayer'

export const defaultCities: CityOption[] = [
  { name: 'القاهرة', country: 'مصر', coordinates: { latitude: 30.0444, longitude: 31.2357 }, timezoneOffset: 3, method: 'Egypt' },
  { name: 'الإسكندرية', country: 'مصر', coordinates: { latitude: 31.2001, longitude: 29.9187 }, timezoneOffset: 3, method: 'Egypt' },
  { name: 'الفيوم', country: 'مصر', coordinates: { latitude: 29.3084, longitude: 30.8428 }, timezoneOffset: 3, method: 'Egypt' },
  { name: 'الجيزة', country: 'مصر', coordinates: { latitude: 30.0131, longitude: 31.2089 }, timezoneOffset: 3, method: 'Egypt' },
  { name: 'مكة المكرمة', country: 'السعودية', coordinates: { latitude: 21.4225, longitude: 39.8262 }, timezoneOffset: 3, method: 'Makkah' },
  { name: 'المدينة المنورة', country: 'السعودية', coordinates: { latitude: 24.5247, longitude: 39.5692 }, timezoneOffset: 3, method: 'Makkah' },
  { name: 'الرياض', country: 'السعودية', coordinates: { latitude: 24.7136, longitude: 46.6753 }, timezoneOffset: 3, method: 'Makkah' },
  { name: 'القدس الشريف', country: 'فلسطين', coordinates: { latitude: 31.7683, longitude: 35.2137 }, timezoneOffset: 3, method: 'MWL' },
  { name: 'دبي', country: 'الإمارات', coordinates: { latitude: 25.2048, longitude: 55.2708 }, timezoneOffset: 4, method: 'MWL' },
]
