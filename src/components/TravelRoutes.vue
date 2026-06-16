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

    <div class="flex flex-col gap-6">
      <div
        v-for="r in routes"
        :key="r.title"
        class="route-row"
        @click="openRoute(r)"
      >
        <!-- 左侧：路线头部 -->
        <div class="route-header" :style="{ background: r.gradient }">
          <span class="route-tag">{{ r.tag }}</span>
          <h3 class="route-title">{{ r.title }}</h3>
          <p class="route-desc">{{ r.desc }}</p>
          <span class="route-steps-count">{{ r.steps.length }}个站点</span>
        </div>

        <!-- 右侧：横向时间线 -->
        <div class="route-timeline">
          <div
            v-for="(s, i) in r.steps"
            :key="i"
            class="tl-step"
          >
            <span class="tl-time">{{ s.time }}</span>
            <div class="tl-dot-wrap">
              <span class="tl-dot" :style="{ background: i === 0 ? '#0369a1' : '#94a3b8' }" />
              <span v-if="i < r.steps.length - 1" class="tl-line" />
            </div>
            <span class="tl-text">{{ s.text }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 路线详情弹窗 -->
    <CardRouteModal v-model="modalVisible" v-bind="currentRoute || {}" />
  </section>
</template>

<style scoped>
/* 路线行 */
.route-row {
  display: flex;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  transition: box-shadow 0.3s, transform 0.3s;
}
.route-row:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

/* 左侧头部 */
.route-header {
  flex: 0 0 200px;
  padding: 24px 20px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
}
@media (max-width: 639px) {
  .route-row {
    flex-direction: column;
  }
  .route-header {
    flex: none;
    padding: 18px 16px;
  }
}

.route-tag {
  display: inline-block;
  align-self: flex-start;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(4px);
  margin-bottom: 10px;
}

.route-title {
  font-size: 18px;
  font-weight: 800;
  margin-bottom: 4px;
}

.route-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.5;
  margin-bottom: 8px;
}

.route-steps-count {
  font-size: 12px;
  font-weight: 600;
  color: #67e8f9;
}

/* 右侧时间线 */
.route-timeline {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0;
  padding: 20px 24px;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 transparent;
}
.route-timeline::-webkit-scrollbar { height: 4px; }
.route-timeline::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }

.tl-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  min-width: 110px;
  text-align: center;
  position: relative;
}

.tl-time {
  font-size: 11px;
  font-weight: 700;
  color: #0369a1;
  white-space: nowrap;
}

.tl-dot-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.tl-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  position: relative;
  z-index: 2;
  box-shadow: 0 0 0 3px rgba(3, 105, 161, 0.12);
}

.tl-line {
  position: absolute;
  left: calc(50% + 8px);
  width: calc(100% - 4px);
  height: 2px;
  background: #e2e8f0;
  z-index: 1;
}

.tl-text {
  font-size: 12px;
  color: #475569;
  font-weight: 500;
  line-height: 1.4;
  max-width: 100px;
}
</style>
