<script setup>
const routes = [
  {
    title: '柳江一日游',
    desc: '经典路线，一日看尽柳州精华',
    steps: [
      { time: '08:00', text: '马鞍山公园登顶观日出' },
      { time: '10:00', text: '柳州博物馆探索历史' },
      { time: '12:30', text: '五星街品尝地道螺蛳粉' },
      { time: '15:00', text: '龙潭公园漫步山水间' },
      { time: '19:00', text: '夜游百里柳江赏瀑布灯光' },
    ],
    gradient: 'linear-gradient(135deg, #6366f1, #a5b4fc)',
  },
  {
    title: '龙城两日深度游',
    desc: '沉浸式体验，吃喝玩乐全覆盖',
    steps: [
      { time: 'Day1-8:00', text: '马鞍山公园 + 柳侯公园' },
      { time: 'Day1-12:00', text: '青云市场地道小吃巡礼' },
      { time: 'Day1-15:00', text: '窑埠古镇 + 紫荆花大道' },
      { time: 'Day1-19:00', text: '文慧桥夜景观柳江灯火' },
      { time: 'Day2-9:00', text: '融水贝江苗族风情体验' },
    ],
    gradient: 'linear-gradient(135deg, #f59e0b, #fcd34d)',
  },
]
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
    <div class="mb-8">
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800">精选路线</h2>
      <p class="text-gray-500 mt-2 text-sm md:text-base">多条路线供你选择，总有一条适合你</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div
        v-for="r in routes"
        :key="r.title"
        class="route-card"
        :style="{ background: r.gradient }"
      >
        <div class="route-header">
          <div>
            <h3 class="route-title">{{ r.title }}</h3>
            <p class="route-desc">{{ r.desc }}</p>
          </div>
        </div>
        <ul class="route-timeline">
          <li v-for="s in r.steps" :key="s.time" class="timeline-item">
            <span class="timeline-time">{{ s.time }}</span>
            <span class="timeline-dot"></span>
            <span class="timeline-text">{{ s.text }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.route-card {
  border-radius: 20px;
  padding: 28px 24px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
}
.route-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.15);
}
.route-header {
  margin-bottom: 20px;
}
.route-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 4px;
}
.route-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.75);
}
.route-timeline {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
}
.timeline-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  font-size: 13px;
  color: rgba(255,255,255,0.9);
}
.timeline-time {
  font-size: 11px;
  font-weight: 600;
  color: rgba(255,255,255,0.65);
  white-space: nowrap;
  min-width: 85px;
}
.timeline-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.6);
  flex-shrink: 0;
}
.timeline-text {
  line-height: 1.4;
}
</style>
