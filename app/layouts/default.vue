<script setup lang="ts">
import TheHeader from '~/components/shared/TheHeader.vue'
import TheFooter from '~/components/shared/TheFooter.vue'
import PwaInstallPrompt from '~/components/shared/PwaInstallPrompt.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-sand-50 dark:bg-sand-900 text-neutral-800 dark:text-neutral-100 transition-colors duration-200">
    <TheHeader />
    <main class="flex-grow">
      <slot />
    </main>
    <TheFooter />
    <PwaInstallPrompt />
  </div>
</template>
