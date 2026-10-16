<template>
  <footer class="bg-primary-950 text-sand-100 mt-auto border-t border-primary-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div class="flex items-center gap-3 mb-3">
            <div class="w-8 h-8 rounded-lg bg-sand-50 text-primary-950 flex items-center justify-center font-bold">ن</div>
            <h2 class="text-lg font-bold text-sand-50">نور القرآن</h2>
          </div>
          <p class="text-sm text-sand-300 leading-relaxed">
            منصة إسلامية رقمية شاملة ترتكز على المصادر المعتمدة الموثقة، مجانية بالكامل ومصممة لخدمة المسلمين بأعلى كفاءة وسرعة.
          </p>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-gold-400 tracking-wider uppercase mb-3">الأقسام السريعة</h3>
          <ul class="space-y-2 text-sm text-sand-300">
            <li><NuxtLink to="/quran" class="hover:text-sand-50 transition-colors">المصحف الشريف</NuxtLink></li>
            <li><NuxtLink to="/radio" class="hover:text-sand-50 transition-colors">إذاعة القرآن الكريم</NuxtLink></li>
            <li><NuxtLink to="/hadith" class="hover:text-sand-50 transition-colors">مكتبة الأحاديث</NuxtLink></li>
            <li><NuxtLink to="/prayer-times" class="hover:text-sand-50 transition-colors">مواقيت الصلاة والقبلة</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-gold-400 tracking-wider uppercase mb-3">سلامة المحتوى والتراخيص</h3>
          <p class="text-xs text-sand-300 leading-relaxed">
            النص القرآني والتفاسير مأخوذة من واجهة مؤسسة Quran Foundation الرسمية. الحسابات الفلكية للمواقيت تعتمد معادلات المساحة وهيئة أم القرى. لا يتم جمع أو إرسال أي بيانات موقع لخوادم خارجية.
          </p>
          <div class="mt-4 text-xs text-sand-400">
            جميع الحقوق مفتوحة لخدمة الأمة الإسلامية © {{ new Date().getFullYear() }}
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
