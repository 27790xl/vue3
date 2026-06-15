<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import CarouselBanner from '@/components/CarouselBanner.vue'
import ExperienceCards from '@/components/ExperienceCards.vue'
import SeasonHighlights from '@/components/SeasonHighlights.vue'
import TravelRoutes from '@/components/TravelRoutes.vue'
import FoodFeatured from '@/components/FoodFeatured.vue'
import DataStats from '@/components/DataStats.vue'
import TravelerReviews from '@/components/TravelerReviews.vue'

const router = useRouter()
const searchQuery = ref('')

function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({ path: '/search', query: { q: searchQuery.value.trim() } })
  }
}
</script>

<template>
  <div class="pt-14 md:pt-16">
    <!-- 轮播区 -->
    <CarouselBanner />

    <!-- 搜索栏 - 悬浮在轮播图下方 -->
    <div class="relative -mt-10 mx-5 md:mx-8 z-20">
      <div class="search-bar">
        <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.3-4.3"/>
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="想去哪里探索？"
          class="search-input"
          @keyup.enter="handleSearch"
        />
        <button class="search-btn" @click="handleSearch">搜索</button>
      </div>
    </div>

    <!-- 热门体验 -->
    <ExperienceCards />

    <!-- 当季精选 -->
    <SeasonHighlights />

    <!-- 精选路线 -->
    <TravelRoutes />

    <!-- 美食推荐 -->
    <FoodFeatured />

    <!-- 数据统计 -->
    <DataStats />

    <!-- 旅人印象 -->
    <TravelerReviews />

    <!-- 占位内容 -->
    <div class="pb-20 text-center"></div>

    <!-- Element Plus 回到顶部 -->
    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* 搜索栏容器 */
.search-bar {
  max-width: 680px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: #fff;
  border-radius: 50px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  transition: all 0.3s ease;
}
.search-bar:hover {
  transform: scale(1.02);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}
.search-icon {
  flex-shrink: 0;
  color: #9ca3af;
}
.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  color: #374151;
  background: transparent;
  padding: 8px 4px;
}
.search-input::placeholder {
  color: #9ca3af;
}
.search-btn {
  flex-shrink: 0;
  padding: 10px 24px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  background: #22c55e;
  border: none;
  border-radius: 40px;
  cursor: pointer;
  transition: all 0.25s ease;
}
.search-btn:hover {
  background: #16a34a;
  transform: scale(1.05);
}
.search-btn:active {
  transform: scale(0.98);
}

@media (min-width: 768px) {
  .search-bar { padding: 12px 16px; gap: 16px; }
  .search-input { font-size: 17px; }
  .search-btn { padding: 12px 32px; font-size: 16px; }
}
</style>
