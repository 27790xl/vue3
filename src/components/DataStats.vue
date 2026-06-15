<script setup>
import { ref, onMounted } from 'vue'

const stats = [
  {
    value: 12, suffix: '',
    label: '核心景观', sub: '自然与人文风光',
    icon: 'mountain',
    bg: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
  },
  {
    value: 26, suffix: '',
    label: '公园绿地', sub: '城市天然氧吧',
    icon: 'tree',
    bg: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
  },
  {
    value: 3, suffix: '',
    label: '柳江航线', sub: '百里柳江游览',
    icon: 'boat',
    bg: 'linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%)',
  },
  {
    value: 150, suffix: '万+',
    label: '年接待游客', sub: '持续增长中',
    icon: 'people',
    bg: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
  },
]

const animated = ref(stats.map(() => 0))

function animateNumber(index, target) {
  const duration = 1500
  const start = performance.now()
  function tick(now) {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    animated.value[index] = Math.floor(eased * target)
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
</script>

<template>
  <section class="stats-section">
    <div class="max-w-7xl mx-auto px-5 md:px-8">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">柳州的数字</h2>
        <p class="text-gray-500 mt-2 text-sm md:text-base">每一年，越来越多的人选择来到这座山水之城</p>
      </div>

      <div class="stats-grid">
        <div
          v-for="(s, i) in stats"
          :key="s.label"
          class="stat-card"
          :style="{ background: s.bg }"
        >
          <div class="stat-icon">
            <!-- 山峰 -->
            <svg v-if="s.icon === 'mountain'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="m8 3 4 8 5-5 5 15H2L8 3z"/>
            </svg>
            <!-- 树 -->
            <svg v-else-if="s.icon === 'tree'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2 6 9h3l-4 5h3l-3 4h14l-3-4h3l-4-5h3l-6-7z"/>
              <path d="M12 18v4"/>
            </svg>
            <!-- 船 -->
            <svg v-else-if="s.icon === 'boat'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 20h20"/>
              <path d="M4 18 8 8h8l4 10"/>
              <path d="M12 8V4"/>
              <path d="M9 4h6"/>
              <path d="M2 14c2 1 4 1 6 0s4-1 6 0 4 1 6 0"/>
            </svg>
            <!-- 人物 -->
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="7" r="3"/>
              <circle cx="17" cy="9" r="2"/>
              <path d="M3 21v-1a6 6 0 0 1 12 0v1"/>
              <path d="M15 21v-1a4 4 0 0 1 8 0v1"/>
            </svg>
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
  </section>
</template>

<style scoped>
.stats-section {
  background: linear-gradient(180deg, #f0f9ff 0%, #ffffff 100%);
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
  cursor: default;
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
.number {
  font-size: 40px;
  color: #1e293b;
}
.suffix {
  font-size: 18px;
  color: #00bfff;
  font-weight: 700;
}
@media (min-width: 768px) {
  .number { font-size: 48px; }
  .suffix { font-size: 20px; }
}

.stat-label {
  font-size: 14px;
  font-weight: 600;
  color: #334155;
  margin-bottom: 4px;
}
.stat-sub {
  font-size: 12px;
  color: #64748b;
}
</style>
