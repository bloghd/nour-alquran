<script setup lang="ts">
import { ref, onMounted } from 'vue'

const deferredPrompt = ref<any>(null)
const showPrompt = ref(false)

onMounted(() => {
  if (typeof window !== 'undefined') {
    // التقاط حدث التثبيت من المتصفح
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      deferredPrompt.value = e
      // لا نعرض الشريط إذا كان المستخدم قد رفضه مؤخراً
      const dismissed = localStorage.getItem('nour_pwa_dismissed')
      if (!dismissed) {
        showPrompt.value = true
      }
    })

    // إخفاء الشريط عند اكتمال التثبيت
    window.addEventListener('appinstalled', () => {
      showPrompt.value = false
      deferredPrompt.value = null
    })
  }
})

async function installPwa() {
  if (!deferredPrompt.value) return
  deferredPrompt.value.prompt()
  const { outcome } = await deferredPrompt.value.userChoice
  if (outcome === 'accepted') {
    showPrompt.value = false
  }
  deferredPrompt.value = null
}

function dismissPrompt() {
  showPrompt.value = false
  if (typeof window !== 'undefined') {
    localStorage.setItem('nour_pwa_dismissed', 'true')
  }
}
</script>

<template>
  <div
    v-if="showPrompt"
    class="fixed bottom-4 inset-x-4 max-w-md mx-auto z-50 p-4 rounded-3xl bg-primary-950 text-sand-50 shadow-2xl border border-gold-500/30 flex items-center justify-between gap-3 animate-fade-in"
  >
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-xl bg-gold-500 text-primary-950 font-bold flex items-center justify-center text-lg shrink-0">
        ن
      </div>
      <div>
        <h4 class="text-xs font-bold text-sand-50">تثبيت «نور القرآن»</h4>
        <p class="text-[11px] text-sand-300">أضف التطبيق لشاشتك للوصول السريع بدون متصفح</p>
      </div>
    </div>

    <div class="flex items-center gap-2 shrink-0">
      <button
        type="button"
        class="px-3.5 py-1.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-primary-950 text-xs font-bold shadow-sm transition-colors"
        @click="installPwa"
      >
        تثبيت
      </button>
      <button
        type="button"
        class="p-1.5 text-sand-400 hover:text-sand-200 text-xs font-bold"
        aria-label="إغلاق"
        @click="dismissPrompt"
      >
        ✕
      </button>
    </div>
  </div>
</template>
