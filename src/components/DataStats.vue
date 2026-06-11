<script setup>
import { ref, onMounted } from 'vue'

const stats = [
  { icon: '🏔️', value: 12, suffix: '', label: '核心景观', sub: '自然与人文风光' },
  { icon: '🌳', value: 26, suffix: '', label: '公园绿地', sub: '城市天然氧吧' },
  { icon: '🚢', value: 3, suffix: '', label: '柳江航线', sub: '百里柳江游览' },
  { icon: '👥', value: 150, suffix: '万+', label: '年接待游客', sub: '持续增长中' },
]

const animated = ref(stats.map(() => 0))

function animateNumber(index, target) {
  const duration = 1200
  const start = performance.now()
  function tick(now) {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    animated.value[index] = Math.floor(progress * target)
    if (progress < 1) requestAnimationFrame(tick)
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
  <section class="stats-section bg-gradient-to-br from-sky-50 to-white py-14">
    <div class="max-w-7xl mx-auto px-5 md:px-8">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">柳州的数字</h2>
        <p class="text-gray-500 mt-2 text-sm md:text-base">每一年，越来越多的人选择来到这座山水之城</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div
          v-for="(s, i) in stats"
          :key="s.label"
          class="stat-item text-center"
        >
          <span class="text-3xl md:text-4xl">{{ s.icon }}</span>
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
.stat-item {
  padding: 20px 12px;
}
.stat-number {
  font-size: 36px;
  font-weight: 800;
  color: #00bfff;
  margin: 8px 0 4px;
  font-variant-numeric: tabular-nums;
}
.suffix {
  font-size: 20px;
}
.stat-label {
  font-size: 15px;
  font-weight: 700;
  color: #374151;
}
.stat-sub {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 2px;
}
@media (min-width: 768px) {
  .stat-number { font-size: 44px; }
}
</style>
