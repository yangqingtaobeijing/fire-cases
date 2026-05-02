<template>
  <div v-if="item" class="max-w-3xl mx-auto">
    <!-- Back -->
    <router-link to="/" class="inline-flex items-center gap-1 text-gray-400 hover:text-gray-600 text-sm mb-6 transition">
      ← 返回所有案例
    </router-link>

    <!-- Header -->
    <div class="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 mb-6">
      <div class="flex items-start gap-4 mb-5">
        <div class="text-5xl sm:text-6xl">{{ item.avatar }}</div>
        <div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">{{ item.name }}</h1>
          <div class="flex flex-wrap gap-2 mt-2 text-sm text-gray-500">
            <span>{{ item.country }}</span>
            <span>·</span>
            <span class="text-fire-600 font-semibold">{{ item.retireAge }}岁退休</span>
            <span>·</span>
            <span>现年{{ item.age }}岁</span>
          </div>
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div class="bg-gray-50 rounded-xl p-3 text-center">
          <div class="text-xs text-gray-400 mb-1">实现方式</div>
          <div class="font-bold text-gray-900 text-sm">{{ getCatName(item.method) }}</div>
        </div>
        <div v-if="item.subMethod" class="bg-gray-50 rounded-xl p-3 text-center">
          <div class="text-xs text-gray-400 mb-1">职业细分</div>
          <div class="font-bold text-gray-900 text-sm">{{ getSubName(item.subMethod) }}</div>
        </div>
        <div v-if="item.netWorth" class="bg-gray-50 rounded-xl p-3 text-center">
          <div class="text-xs text-gray-400 mb-1">净资产</div>
          <div class="font-bold text-gray-900 text-sm">{{ item.netWorth }}</div>
        </div>
        <div v-if="item.monthlyPassive" class="bg-gray-50 rounded-xl p-3 text-center">
          <div class="text-xs text-gray-400 mb-1">月被动收入</div>
          <div class="font-bold text-fire-600 text-sm">{{ item.monthlyPassive }}</div>
        </div>
      </div>

      <!-- Tags -->
      <div class="flex flex-wrap gap-1.5 mb-5">
        <span class="px-3 py-1 rounded-full text-sm font-medium bg-fire-50 text-fire-700">
          {{ getCatName(item.method) }}
        </span>
        <span
          v-if="item.subMethod"
          class="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-600"
        >{{ getSubName(item.subMethod) }}</span>
        <span
          v-for="tag in item.tags"
          :key="tag"
          class="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-500"
        >{{ tag }}</span>
      </div>

      <!-- Story -->
      <div class="prose prose-gray max-w-none">
        <p class="text-gray-600 text-lg leading-relaxed font-medium mb-4">
          {{ item.summary }}
        </p>
        <div class="text-gray-700 leading-relaxed whitespace-pre-line">
          {{ item.story }}
        </div>
      </div>
    </div>

    <!-- Products -->
    <div v-if="item.products.length" class="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 mb-6">
      <h2 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span>🔗</span> 产品 & 项目链接
      </h2>
      <div class="space-y-3">
        <a
          v-for="(p, i) in item.products"
          :key="i"
          :href="p.url"
          target="_blank"
          class="block p-4 rounded-xl border border-gray-100 hover:border-fire-300 hover:bg-fire-50/30 transition group"
        >
          <div class="font-semibold text-gray-900 group-hover:text-fire-600 transition">
            {{ p.name }}
          </div>
          <div v-if="p.desc" class="text-sm text-gray-500 mt-0.5">{{ p.desc }}</div>
        </a>
      </div>
    </div>

    <!-- Sources -->
    <div v-if="item.sources.length" class="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
      <h2 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span>📰</span> 信息来源
      </h2>
      <div class="space-y-2">
        <a
          v-for="(s, i) in item.sources"
          :key="i"
          :href="s.url"
          target="_blank"
          class="block text-sm text-gray-500 hover:text-fire-600 transition"
        >{{ s.name }} →</a>
      </div>
    </div>
  </div>

  <!-- Not Found -->
  <div v-else class="text-center py-20 text-gray-400">
    <p class="text-4xl mb-4">🤷</p>
    <p>案例未找到</p>
    <router-link to="/" class="text-fire-500 hover:underline mt-2 inline-block">返回首页</router-link>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { cases, categories, freelanceSubs } from '../data/cases'

const route = useRoute()
const id = computed(() => route.params.id as string)
const item = computed(() => cases.find(c => c.id === id.value) || null)

function getCatName(key: string): string {
  return categories.find(c => c.key === key)?.name || key
}
function getSubName(key: string): string {
  return freelanceSubs.find(s => s.key === key)?.name || key
}
</script>
