<script setup>
import { ref } from 'vue'
import CardRouteModal from '@/components/CardRouteModal.vue'

const routes = [
  {
    title: '柳江一日游',
    desc: '经典路线，一日看尽柳州精华',
    tag: '推荐路线',
    gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    steps: [
      { time: '08:00', text: '马鞍山公园登顶观日出' },
      { time: '10:00', text: '柳州博物馆探索历史' },
      { time: '12:30', text: '五星街品尝地道螺蛳粉' },
      { time: '15:00', text: '龙潭公园漫步山水间' },
      { time: '19:00', text: '夜游百里柳江赏瀑布灯光' },
    ],
  },
  {
    title: '龙城两日深度游',
    desc: '沉浸式体验，吃喝玩乐全覆盖',
    tag: '推荐路线',
    gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    steps: [
      { time: 'D1 8:00', text: '马鞍山公园 + 柳侯公园' },
      { time: 'D1 12:00', text: '青云市场地道小吃巡礼' },
      { time: 'D1 15:00', text: '窑埠古镇 + 紫荆花大道' },
      { time: 'D1 19:00', text: '文慧桥夜景观柳江灯火' },
      { time: 'D2 9:00', text: '融水贝江苗族风情体验' },
    ],
  },
  {
    title: '美食文化之旅',
    desc: '嗦粉、逛馆、探非遗',
    tag: '专题路线',
    gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    steps: [
      { time: '09:30', text: '青云市场早餐小吃巡礼' },
      { time: '11:00', text: '柳州博物馆 + 油纸伞展' },
      { time: '13:00', text: '五星街老字号螺蛳粉店' },
      { time: '15:30', text: '工业博物馆见证柳州制造' },
      { time: '18:00', text: '窑埠古镇夜景 + 非遗体验' },
    ],
  },
  {
    title: '自然奇观一日',
    desc: '山水之间，感受自然鬼斧神工',
    tag: '专题路线',
    gradient: 'linear-gradient(135deg, #155e75, #0891b2)',
    steps: [
      { time: '08:30', text: '龙潭公园晨间漫步' },
      { time: '10:30', text: '马鞍山公园俯瞰柳州全景' },
      { time: '13:00', text: '环江滨水大道骑行赏花' },
      { time: '16:00', text: '蟠龙山登高看日落' },
      { time: '19:30', text: '柳江夜游赏音乐喷泉' },
    ],
  },
]

const modalVisible = ref(false)
const currentRoute = ref(null)

function openRoute(r) {
  currentRoute.value = r
  modalVisible.value = true
}
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
    <div class="mb-8">
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800">精选路线</h2>
      <p class="text-gray-500 mt-2 text-sm md:text-base">多条路线供你选择，总有一条适合你</p>
    </div>

    <!-- 4列网格卡片 — 与热门体验尺寸一致 -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="r in routes"
        :key="r.title"
        class="route-card"
        :style="{ background: r.gradient }"
        @click="openRoute(r)"
      >
        <span class="route-tag">{{ r.tag }}</span>
        <div class="route-content">
          <h3 class="route-title">{{ r.title }}</h3>
          <p class="route-desc">{{ r.desc }}</p>
          <span class="route-steps-count">{{ r.steps.length }}个站点</span>
        </div>
      </div>
    </div>

    <!-- 路线详情弹窗 -->
    <CardRouteModal v-model="modalVisible" v-bind="currentRoute || {}" />
  </section>
</template>

<style scoped>
/* 卡片 — 280x220 与其他模块一致 */
.route-card {
  position: relative;
  width: 100%;
  height: 220px;
  border-radius: 16px;
  padding: 20px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow 0.35s ease;
}
.route-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.55) 100%);
  pointer-events: none;
}
.route-card:hover {
  box-shadow: 0 12px 32px rgba(0,0,0,0.2);
}

.route-tag {
  position: relative;
  z-index: 2;
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #0284c7, #0ea5e9);
}

.route-content {
  position: relative;
  z-index: 2;
  margin-top: auto;
}

.route-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 4px;
}

.route-desc {
  font-size: 12px;
  color: rgba(255,255,255,0.85);
  line-height: 1.5;
  margin-bottom: 8px;
}

.route-steps-count {
  font-size: 12px;
  font-weight: 600;
  color: #67e8f9;
}
</style>
