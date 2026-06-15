<script setup>
import { ref, onMounted } from 'vue'
import { Coin, ForkSpoon, User } from '@element-plus/icons-vue'
import CardModal from '@/components/CardModal.vue'

const stats = [
  {
    value: 3096, suffix: '亿元',
    label: '城市GDP', sub: '2025年经济增长6.2%',
    icon: 'chart',
    bg: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
    detail: '2025年柳州市GDP达3096.91亿元，同比增长6.2%，工业增加值增长8.5%。柳州是广西最大的工业城市，形成了汽车、钢铁、机械为龙头的现代化产业体系，五菱汽车、柳工机械闻名全国。第三产业中，全年接待国内游客超9055万人次，旅游总消费988.37亿元。',
    gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    tag: '经济数据',
    rating: 0,
  },
  {
    value: 200, suffix: '+',
    label: '美食种类', sub: '螺蛳粉领衔舌尖盛宴',
    icon: 'food',
    bg: 'linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%)',
    detail: '柳州拥有超过200种特色美食和小吃，以螺蛳粉为首的美食集群享誉全国。从街头巷尾的老字号粉店到五星级酒店的螺蛳宴，以酸笋、腐竹、花生为核心的螺蛳粉文化已成为柳州最亮眼的城市名片。此外，酸嘢、融安滤粉、三江油茶等非遗美食共同构成了柳州丰富多样的饮食文化版图。',
    gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    tag: '美食数据',
    rating: 0,
  },
  {
    value: 5, suffix: '连冠',
    label: '柳江水质', sub: '全国地表水排名第一',
    icon: 'water',
    bg: 'linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%)',
    detail: '柳州自2020年起连续5年获得全国地表水环境质量排名第一。百里柳江水质清澈，常年保持在Ⅱ类以上标准，是柳州这座工业城市绿色转型的最佳证明。柳江流域水环境质量持续领跑全国，成为"工业城市中山水最美，山水城市中工业最强"的典范。',
    gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    tag: '环保数据',
    rating: 0,
  },
  {
    value: 15.8, suffix: '万人次',
    label: '假日客流峰值', sub: '单日最高接待游客',
    icon: 'people',
    bg: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)',
    detail: '2025年"五一"假期期间，柳州大龙潭公园单日最高接待游客量突破15.8万人次，创下节假日客流新纪录。柳州春节假期累计接待游客超过603万人次，旅游总消费突破43亿元。每逢节假日，百里柳江夜游、窑埠古镇、螺蛳粉美食街成为全国游客争相打卡的热门目的地。',
    gradient: 'linear-gradient(135deg, #155e75, #0891b2)',
    tag: '旅游数据',
    rating: 0,
  },
]

const animated = ref([0, 0, 0, 0])

function animateNumber(index, target) {
  const duration = 1500
  const start = performance.now()
  function tick(now) {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    animated.value[index] = target === 15.8 ? +(eased * target).toFixed(1) : Math.floor(eased * target)
    if (progress < 1) requestAnimationFrame(tick)
    else animated.value[index] = target
  }
  requestAnimationFrame(tick)
}

let observer = null
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          stats.forEach((_, i) => animateNumber(i, stats[i].value))
          observer.disconnect()
        }
      })
    },
    { threshold: 0.3 }
  )
  const el = document.querySelector('.stats-section')
  if (el) observer.observe(el)
})

const modalVisible = ref(false)
const currentItem = ref(null)
function openModal(item) { currentItem.value = item; modalVisible.value = true }
</script>

<template>
  <section class="stats-section">
    <div class="max-w-7xl mx-auto px-5 md:px-8">
      <div class="mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">柳州的数字</h2>
        <p class="text-gray-500 mt-2 text-sm md:text-base">每一年，越来越多的人选择来到这座山水之城</p>
      </div>

      <div class="stats-grid">
        <div
          v-for="(s, i) in stats"
          :key="s.label"
          class="stat-card"
          :style="{ background: s.bg }"
          @click="openModal(s)"
        >
          <div class="stat-icon">
            <el-icon v-if="s.icon === 'chart'" :size="24"><Coin /></el-icon>
            <el-icon v-else-if="s.icon === 'food'" :size="24"><ForkSpoon /></el-icon>
            <svg v-else-if="s.icon === 'water'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="24" height="24">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
            </svg>
            <el-icon v-else :size="24"><User /></el-icon>
          </div>

          <div class="stat-number">
            <span class="number">{{ animated[i] }}</span>
            <span v-if="s.suffix" class="suffix">{{ s.suffix }}</span>
          </div>

          <div class="stat-label">{{ s.label }}</div>
          <div class="stat-sub">{{ s.sub }}</div>
        </div>
      </div>
    </div>

    <CardModal v-model="modalVisible" v-bind="currentItem || {}" />
  </section>
</template>

<style scoped>
.stats-section {
  background: linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 50%, #ffffff 100%);
  padding: 56px 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

@media (min-width: 768px) {
  .stats-grid { grid-template-columns: repeat(4, 1fr); gap: 20px; }
}

.stat-card {
  position: relative;
  padding: 28px 20px;
  border-radius: 20px;
  text-align: center;
  background-clip: padding-box;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  cursor: pointer;
}
.stat-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.08);
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin: 0 auto 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.7);
  color: #00bfff;
}
.stat-icon svg { width: 26px; height: 26px; }

.stat-number {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 2px;
  font-variant-numeric: tabular-nums;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 12px;
}
.number { font-size: 38px; color: #1e293b; }
.suffix { font-size: 16px; color: #00bfff; font-weight: 700; }
@media (min-width: 768px) {
  .number { font-size: 44px; }
  .suffix { font-size: 18px; }
}

.stat-label { font-size: 14px; font-weight: 600; color: #334155; margin-bottom: 4px; }
.stat-sub { font-size: 12px; color: #64748b; }
</style>
