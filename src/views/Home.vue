<template>
  <div>
    <!-- Hero -->
    <div class="text-center mb-10">
      <h1 class="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
        🔥 提前退休的年轻人
      </h1>
      <p class="text-gray-500 text-lg max-w-xl mx-auto">
        12 个真实案例，看看他们靠什么在 30 岁左右实现财务自由
      </p>
      <div class="flex justify-center gap-8 mt-6 text-sm text-gray-500">
        <div><span class="text-fire-600 font-bold text-xl">{{ cases.length }}</span> 个案例</div>
        <div><span class="text-fire-600 font-bold text-xl">{{ categories.length }}</span> 种路径</div>
        <div><span class="text-fire-600 font-bold text-xl">{{ countries }}</span> 个国家</div>
      </div>
    </div>

    <!-- Category Tabs -->
    <div class="flex flex-wrap gap-2 justify-center mb-4">
      <button
        @click="activeCat = ''"
        :class="activeCat === '' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'"
        class="px-4 py-2 rounded-full text-sm font-medium transition border border-gray-200"
      >全部</button>
      <button
        v-for="cat in categories"
        :key="cat.key"
        @click="activeCat = cat.key; activeSub = ''"
        :class="activeCat === cat.key ? 'bg-fire-600 text-white border-fire-600' : 'bg-white text-gray-600 hover:bg-gray-100 border-gray-200'"
        class="px-4 py-2 rounded-full text-sm font-medium transition border flex items-center gap-1.5"
      >
        <span>{{ cat.icon }}</span>
        {{ cat.name }}
        <span class="text-xs opacity-70">({{ countByCat(cat.key) }})</span>
      </button>
    </div>

    <!-- Freelance Sub-categories -->
    <div v-if="activeCat === 'freelance'" class="flex flex-wrap gap-2 justify-center mb-6 animate-fadeIn">
      <button
        @click="activeSub = ''"
        :class="activeSub === '' ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
        class="px-3 py-1.5 rounded-full text-xs font-medium transition"
      >全部自由职业</button>
      <button
        v-for="sub in freelanceSubs"
        :key="sub.key"
        @click="activeSub = sub.key"
        :class="activeSub === sub.key ? 'bg-fire-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
        class="px-3 py-1.5 rounded-full text-xs font-medium transition"
      >{{ sub.name }}</button>
    </div>

    <!-- Active Category Description -->
    <div v-if="activeCat" class="text-center mb-8 text-gray-400 text-sm">
      {{ categories.find(c => c.key === activeCat)?.desc }}
    </div>

    <!-- Case Cards -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <router-link
        v-for="item in filtered"
        :key="item.id"
        :to="'/case/' + item.id"
        class="group bg-white rounded-2xl border border-gray-100 hover:border-fire-300 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
      >
        <!-- Card Top -->
        <div class="p-5 flex-1">
          <div class="flex items-start gap-3 mb-3">
            <div class="text-4xl flex-shrink-0">{{ item.avatar }}</div>
            <div class="min-w-0">
              <h3 class="font-bold text-gray-900 text-base group-hover:text-fire-600 transition truncate">
                {{ item.name }}
              </h3>
              <div class="text-xs text-gray-400 mt-0.5">
                {{ item.country }} · {{ item.retireAge }}岁退休
              </div>
            </div>
          </div>
          <p class="text-gray-500 text-sm leading-relaxed line-clamp-3">
            {{ item.summary }}
          </p>
        </div>
        <!-- Card Bottom -->
        <div class="px-5 pb-4 flex flex-wrap gap-1.5">
          <span class="px-2 py-0.5 rounded-md text-xs font-medium bg-fire-50 text-fire-700">
            {{ getCatName(item.method) }}
          </span>
          <span
            v-if="item.subMethod"
            class="px-2 py-0.5 rounded-md text-xs bg-gray-100 text-gray-500"
          >{{ getSubName(item.subMethod) }}</span>
          <span
            v-for="tag in item.tags.slice(0, 2)"
            :key="tag"
            class="px-2 py-0.5 rounded-md text-xs bg-gray-50 text-gray-400"
          >{{ tag }}</span>
        </div>
      </router-link>
    </div>

    <!-- Empty State -->
    <div v-if="filtered.length === 0" class="text-center py-20 text-gray-400">
      <p class="text-4xl mb-4">🔍</p>
      <p>这个分类下还没有案例，换个分类看看</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { cases, categories, freelanceSubs, type Case } from '../data/cases'

const activeCat = ref('')
const activeSub = ref('')

const countries = [...new Set(cases.map(c => c.country))].length

function countByCat(key: string): number {
  return cases.filter(c => c.method === key).length
}

const filtered = computed<Case[]>(() => {
  let result = cases
  if (activeCat.value) {
    result = result.filter(c => c.method === activeCat.value)
    if (activeCat.value === 'freelance' && activeSub.value) {
      result = result.filter(c => c.subMethod === activeSub.value)
    }
  }
  return result
})

function getCatName(key: string): string {
  return categories.find(c => c.key === key)?.name || key
}

function getSubName(key: string): string {
  return freelanceSubs.find(s => s.key === key)?.name || key
}
</script>
