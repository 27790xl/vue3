<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSearch } from '@/composables/useSearch.js'

const route = useRoute()
const router = useRouter()
const { query, results, loading, hasResults, isEmpty, search } = useSearch()

const inputText = ref('')

function doSearch() {
  if (!inputText.value.trim()) return
  router.replace({ path: '/search', query: { q: inputText.value.trim() } })
  search(inputText.value.trim())
}

onMounted(() => {
  const q = route.query.q
  if (q) {
    inputText.value = q
    search(q)
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 pt-14 md:pt-16">
    <div class="max-w-3xl mx-auto px-5 py-8">
      <!-- 搜索框 -->
      <div class="search-bar mb-8">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gray-400 shrink-0">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.3-4.3"/>
        </svg>
        <input
          v-model="inputText"
          type="text"
          placeholder="搜索目的地、体验、美食..."
          class="flex-1 border-none outline-none text-base bg-transparent py-2 px-1 text-gray-700 placeholder-gray-400"
          @keyup.enter="doSearch"
        />
        <button class="shrink-0 px-6 py-2 rounded-full text-sm font-semibold text-white bg-sky-400 hover:bg-sky-500 transition-colors" @click="doSearch">
          搜索
        </button>
      </div>

      <!-- 加载态 -->
      <div v-if="loading" class="flex justify-center py-20">
        <p class="text-gray-400">搜索中...</p>
      </div>

      <!-- 空结果 -->
      <div v-else-if="isEmpty" class="text-center py-20">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="mx-auto mb-4 text-gray-300">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.3-4.3"/>
          <line x1="8" y1="8" x2="16" y2="16" stroke-width="2"/>
        </svg>
        <p class="text-gray-500 text-lg">未找到与「{{ query }}」相关的内容</p>
        <p class="text-gray-400 text-sm mt-2">换个关键词试试？</p>
      </div>

      <!-- 搜索结果 -->
      <div v-else-if="hasResults" class="space-y-4">
        <p class="text-sm text-gray-500">
          找到 <strong class="text-gray-700">{{ results.length }}</strong> 条与「<strong class="text-gray-700">{{ query }}</strong>」相关的结果
        </p>
        <div
          v-for="item in results"
          :key="item.id"
          class="flex gap-4 bg-white rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow"
          @click="router.push(item.route)"
        >
          <div class="w-20 h-20 md:w-24 md:h-24 rounded-lg bg-gray-200 shrink-0 overflow-hidden">
            <img v-if="item.image" :src="item.image" alt="" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center text-gray-400 text-xs">暂无图片</div>
          </div>
          <div class="flex-1 min-w-0">
            <span class="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-sky-100 text-sky-600 mb-2">
              {{ item.category }}
            </span>
            <h3 class="text-base font-bold text-gray-800">{{ item.title }}</h3>
            <p class="text-sm text-gray-500 mt-1 line-clamp-2">{{ item.subtitle }}</p>
            <p class="text-xs text-amber-500 mt-2">★ {{ item.rating }}（{{ item.reviews }}条评价）</p>
          </div>
        </div>
      </div>

      <!-- 初始空态 -->
      <div v-else class="text-center py-20">
        <p class="text-gray-400">输入关键词开始探索柳州</p>
      </div>
    </div>

    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: #fff;
  border-radius: 50px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
}

@media (min-width: 768px) {
  .search-bar {
    padding: 12px 20px;
    gap: 16px;
  }
}
</style>
