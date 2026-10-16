<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { usePrayer } from '~/composables/usePrayer'
import { useI18n } from '~/composables/useI18n'
import { calculateDistanceToKaaba } from '~/utils/astronomy'

const { qiblaAngle, selectedCity, currentCoords, cities, setCity, detectLocation } = usePrayer()
const { t } = useI18n()

const deviceHeading = ref<number | null>(null)
const sensorSupported = ref(false)
const isDetectingGps = ref(false)
const gpsNotice = ref<string | null>(null)

// حساب المسافة إلى الكعبة المشرفة بالكيلومتر
const distanceKm = computed(() => {
  return calculateDistanceToKaaba(currentCoords.value)
})

// هل الهاتف متطابق مع القبلة حالياً (في حدود ±5 درجات)؟
const isAligned = computed(() => {
  if (deviceHeading.value === null) return false
  const diff = Math.abs((qiblaAngle.value - deviceHeading.value + 360) % 360)
  return diff <= 5 || diff >= 355
})

let lastVibrated = 0
function handleOrientation(e: any) {
  let heading: number | null = null

  // 1. هواتف iOS / Safari
  if (typeof e.webkitCompassHeading === 'number') {
    heading = e.webkitCompassHeading
  }
  // 2. هواتف Android / Chrome عبر deviceorientationabsolute
  else if (e.alpha !== null && e.absolute) {
    heading = (360 - e.alpha) % 360
  }
  // 3. Fallback عادي
  else if (e.alpha !== null) {
    heading = (360 - e.alpha) % 360
  }

  if (heading !== null) {
    sensorSupported.value = true
    deviceHeading.value = Math.round(heading)

    // اهتزاز لمسي تأكيدي عند التوجه الدقيق نحو القبلة
    if (isAligned.value && typeof navigator !== 'undefined' && navigator.vibrate) {
      const now = Date.now()
      if (now - lastVibrated > 2500) {
        navigator.vibrate([80, 50, 80])
        lastVibrated = now
      }
    }
  }
}

async function handleDetectGps() {
  isDetectingGps.value = true
  gpsNotice.value = null
  const ok = await detectLocation()
  isDetectingGps.value = false
  gpsNotice.value = ok ? t.value.gpsSuccess : t.value.gpsFail
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    // محاولة استخدام الحساس المطلق أولاً لأجهزة أندرويد
    if ('ondeviceorientationabsolute' in window) {
      window.addEventListener('deviceorientationabsolute', handleOrientation, true)
    } else if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation, true)
    }
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('deviceorientationabsolute', handleOrientation, true)
    window.removeEventListener('deviceorientation', handleOrientation, true)
  }
})
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
    <!-- ترويسة الصفحة -->
    <div class="text-center mb-8">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 mb-3">
        {{ t.qiblaTag }}
      </span>
      <h1 class="text-2xl sm:text-4xl font-extrabold text-primary-950 dark:text-sand-50 mb-2">
        {{ t.qiblaTitle }}
      </h1>
      <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto leading-relaxed">
        {{ t.qiblaSubtitle }}
      </p>
    </div>

    <!-- شريط تحديد وتغيير الموقع الجغرافي داخل صفحة القبلة -->
    <div class="mb-8 p-4 rounded-3xl bg-white dark:bg-sand-800 border border-sand-200 dark:border-neutral-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-3 w-full sm:w-auto">
        <span class="text-xs font-bold text-neutral-600 dark:text-neutral-300 shrink-0">{{ t.selectCity }}</span>
        <select
          :value="selectedCity.name"
          class="w-full sm:w-auto px-3 py-2 rounded-xl bg-sand-100 dark:bg-sand-700 text-xs sm:text-sm font-semibold border-none focus:ring-2 focus:ring-primary-500 text-neutral-800 dark:text-sand-100"
          @change="(e: any) => {
            const found = cities.find(c => c.name === e.target.value)
            if (found) setCity(found)
          }"
        >
          <option v-for="c in cities" :key="c.name" :value="c.name">
            {{ c.name }} ({{ c.country }})
          </option>
        </select>
      </div>

      <button
        type="button"
        class="w-full sm:w-auto px-4 py-2 rounded-xl bg-primary-900 hover:bg-primary-800 text-gold-400 text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
        :disabled="isDetectingGps"
        @click="handleDetectGps"
      >
        <span>📍</span>
        <span>{{ isDetectingGps ? t.detectingGps : t.detectGps }}</span>
      </button>
    </div>

    <div v-if="gpsNotice" class="mb-6 p-3 rounded-2xl bg-sand-100 dark:bg-sand-800 text-xs text-neutral-700 dark:text-sand-200 text-center border border-sand-200 dark:border-neutral-700">
      {{ gpsNotice }}
    </div>

    <!-- بطاقة البوصلة التفاعلية الرئيسية -->
    <div
      class="rounded-3xl p-6 sm:p-8 border shadow-sm text-center mb-8 flex flex-col items-center transition-colors duration-300"
      :class="isAligned
        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500/60 ring-2 ring-emerald-500/30'
        : 'bg-white dark:bg-sand-800 border-sand-200 dark:border-neutral-800'
      "
    >
      <!-- تنبيه المحاذاة الدقيقة مع القبلة -->
      <div v-if="isAligned" class="mb-4 px-4 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold animate-bounce shadow">
        {{ t.alignedNotice }}
      </div>

      <!-- إحصائيات الزاوية والمسافة -->
      <div class="grid grid-cols-2 gap-4 w-full max-w-sm mb-4">
        <div class="p-3 rounded-2xl bg-sand-50 dark:bg-sand-900/60 border border-sand-200 dark:border-neutral-700/60">
          <span class="text-[11px] text-neutral-500 dark:text-neutral-400 block mb-1">{{ t.angleFromNorth }}</span>
          <span class="font-sans text-2xl sm:text-3xl font-extrabold text-primary-950 dark:text-gold-400">{{ qiblaAngle }}°</span>
        </div>
        <div class="p-3 rounded-2xl bg-sand-50 dark:bg-sand-900/60 border border-sand-200 dark:border-neutral-700/60">
          <span class="text-[11px] text-neutral-500 dark:text-neutral-400 block mb-1">{{ t.distanceToKaaba }}</span>
          <span class="font-sans text-2xl sm:text-3xl font-extrabold text-primary-950 dark:text-gold-400">{{ distanceKm }} <span class="text-xs font-sans">{{ t.km }}</span></span>
        </div>
      </div>

      <!-- قرص البوصلة الرسومية الدقيقة -->
      <div class="relative w-64 h-64 sm:w-72 sm:h-72 my-4 flex items-center justify-center">
        <!-- الدائرة الخارجية للبوصلة -->
        <div class="w-full h-full rounded-full border-4 border-sand-300 dark:border-neutral-700 bg-sand-50 dark:bg-sand-900 relative shadow-inner flex items-center justify-center overflow-hidden">
          <!-- تدريجات البوصلة (الاتجاهات الأصلية) -->
          <span class="absolute top-2 font-bold text-xs text-rose-600 font-sans">N</span>
          <span class="absolute bottom-2 font-bold text-xs text-neutral-400 font-sans">S</span>
          <span class="absolute end-3 font-bold text-xs text-neutral-400 font-sans">E</span>
          <span class="absolute start-3 font-bold text-xs text-neutral-400 font-sans">W</span>

          <!-- خط الدرجة 0 (الشمال) الخفيف -->
          <div class="absolute w-0.5 h-full bg-sand-200 dark:bg-neutral-800"></div>
          <div class="absolute h-0.5 w-full bg-sand-200 dark:bg-neutral-800"></div>

          <!-- سهم اتجاه القبلة المحسوب بالنسبة لاتجاه الهاتف الحقيقي -->
          <div
            class="w-full h-full absolute inset-0 flex items-center justify-center transition-transform duration-300 pointer-events-none"
            :style="{
              transform: `rotate(${deviceHeading !== null ? (qiblaAngle - deviceHeading) : qiblaAngle}deg)`
            }"
          >
            <!-- السهم المتجه نحو الكعبة -->
            <div class="w-2.5 h-28 bg-gradient-to-t from-transparent via-gold-500 to-primary-900 dark:to-gold-400 rounded-full relative -top-10 flex flex-col items-center">
              <div
                class="w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-lg border -top-3 relative transition-all"
                :class="isAligned
                  ? 'bg-emerald-600 text-white border-white scale-110'
                  : 'bg-primary-900 text-gold-300 border-gold-400'
                "
              >
                🕋
              </div>
            </div>
          </div>

          <!-- المركز المحوري -->
          <div class="w-5 h-5 rounded-full bg-primary-900 border-2 border-gold-400 z-10 shadow"></div>
        </div>
      </div>

      <!-- إرشادات التوجيه والحالة -->
      <p class="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed mt-2">
        {{ isAligned ? t.alignedNotice : t.alignHelp }}
      </p>

      <div class="mt-3 text-[11px] font-semibold" :class="sensorSupported ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'">
        {{ sensorSupported ? t.compassActive : t.compassInactive }}
      </div>
    </div>
  </div>
</template>
