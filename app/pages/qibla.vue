<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { usePrayer } from '~/composables/usePrayer'

const { qiblaAngle, selectedCity } = usePrayer()
const deviceHeading = ref<number | null>(null)
const sensorSupported = ref(false)

function handleOrientation(e: DeviceOrientationEvent) {
  if (e.alpha !== null) {
    sensorSupported.value = true
    deviceHeading.value = 360 - e.alpha
  }
}

onMounted(() => {
  if (typeof window !== 'undefined' && window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', handleOrientation, true)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('deviceorientation', handleOrientation, true)
  }
})
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
    <div class="text-center mb-10">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 mb-3">
        فلكياً نحو البيت الحرام
      </span>
      <h1 class="text-2xl sm:text-4xl font-extrabold text-primary-950 dark:text-sand-50 mb-3">
        اتجاه القبلة المشرفة
      </h1>
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto">
        حساب الزاوية الجغرافية بدقة نحو مكة المكرمة استناداً إلى موقع: {{ selectedCity.name }}.
      </p>
    </div>

    <div class="bg-white dark:bg-sand-800 rounded-3xl p-8 border border-sand-200 dark:border-neutral-800 shadow-sm text-center mb-8 flex flex-col items-center">
      <div class="mb-4">
        <span class="text-xs font-bold text-neutral-500 uppercase tracking-widest block mb-1">زاوية القبلة من الشمال الجغرافي</span>
        <span class="font-sans text-4xl sm:text-5xl font-extrabold text-primary-950 dark:text-gold-400">{{ qiblaAngle }}°</span>
      </div>

      <!-- دائرة البوصلة الرسومية -->
      <div class="relative w-64 h-64 sm:w-72 sm:h-72 my-6 flex items-center justify-center">
        <div class="w-full h-full rounded-full border-4 border-dashed border-sand-300 dark:border-neutral-700 bg-sand-50 dark:bg-sand-900 relative shadow-inner flex items-center justify-center">
          <span class="absolute top-2 font-bold text-xs text-rose-600">N (الشمال)</span>
          <span class="absolute bottom-2 font-bold text-xs text-neutral-400">S (الجنوب)</span>
          <span class="absolute end-3 font-bold text-xs text-neutral-400">E (الشرق)</span>
          <span class="absolute start-3 font-bold text-xs text-neutral-400">W (الغرب)</span>

          <!-- سهم اتجاه القبلة -->
          <div
            class="w-full h-full absolute inset-0 flex items-center justify-center transition-transform duration-500 pointer-events-none"
            :style="{
              transform: `rotate(${deviceHeading !== null ? qiblaAngle - deviceHeading : qiblaAngle}deg)`
            }"
          >
            <div class="w-2 h-28 bg-gradient-to-t from-transparent via-gold-500 to-primary-900 rounded-full relative -top-10 flex flex-col items-center">
              <div class="w-6 h-6 rounded-full bg-primary-900 text-gold-300 flex items-center justify-center text-xs shadow-md border border-gold-400 font-bold -top-2 relative">
                🕋
              </div>
            </div>
          </div>

          <div class="w-4 h-4 rounded-full bg-primary-900 border-2 border-gold-400 z-10"></div>
        </div>
      </div>

      <p class="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed">
        وجه أعلى الهاتف حتى يتطابق المؤشر مع رمز الكعبة المشرفة 🕋. 
        <span v-if="sensorSupported" class="text-emerald-600 dark:text-emerald-400 block mt-1 font-semibold">
          ✓ مستشعر الهاتف نشط وتتم قراءة الاتجاه حركياً.
        </span>
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-sand-100 dark:bg-sand-800/60 border border-sand-200 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
      <h4 class="font-bold text-primary-950 dark:text-sand-100 mb-2">💡 نصيحة لتحقيق أعلى دقة:</h4>
      <p class="leading-relaxed">
        للحصول على قراءة مثالية، احرص على وضع الهاتف في وضع أفقي مستوٍ بعيداً عن المعادن، مع تحريك الهاتف برسم الرقم (8) لمعايرة البوصلة.
      </p>
    </div>
  </div>
</template>
