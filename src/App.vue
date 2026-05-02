<template>
  <div class="min-h-screen">
    <header class="bg-gradient-to-r from-fire-600 to-fire-800 text-white sticky top-0 z-50">
      <div class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <router-link to="/" class="flex items-center gap-2 hover:opacity-90">
          <span class="text-2xl">🔥</span>
          <span class="text-xl font-bold tracking-tight">FIRE 提前退休</span>
        </router-link>
        <div class="text-fire-100 text-sm hidden sm:block">
          看看年轻人都靠什么实现财务自由
        </div>
      </div>
    </header>
    <main class="max-w-6xl mx-auto px-4 py-8">
      <router-view />
    </main>
    <footer class="text-center text-gray-400 text-sm py-8 border-t mt-16">
      数据来源公开报道，持续更新中
    </footer>
  </div>
</template>
