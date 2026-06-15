<script setup>
const reviews = [
  {
    quote: '啊啊啊啊我今天就住这个湖心里面，这个视角也太美了',
    name: 'Joyride阿浩',
    initial: 'J',
    color: '#6366f1',
    bg: 'linear-gradient(135deg, #eef2ff, #e0e7ff)',
    border: '#a5b4fc',
  },
  {
    quote: '人生就是一场出现又离开的告别',
    name: '云边有个小卖部',
    initial: '云',
    color: '#ec4899',
    bg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)',
    border: '#f9a8d4',
  },
  {
    quote: '柳州的自然景观实在太完美了，就像一个聚宝盆',
    name: '语文王老撕',
    initial: '语',
    color: '#f59e0b',
    bg: 'linear-gradient(135deg, #fffbeb, #fef3c7)',
    border: '#fcd34d',
  },
  {
    quote: '三线城市有这么美的夜景很厉害了',
    name: '宸镜拾光',
    initial: '宸',
    color: '#0891b2',
    bg: 'linear-gradient(135deg, #ecfeff, #cffafe)',
    border: '#67e8f9',
  },
  {
    quote: '昨天刚从柳州回来，蛋散好好吃，可惜我就买了一个',
    name: '小月音迹',
    initial: '小',
    color: '#dc2626',
    bg: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
    border: '#fca5a5',
  },
  {
    quote: '可惜今天去了龙潭公园，没得去看',
    name: '魚',
    initial: '魚',
    color: '#16a34a',
    bg: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
    border: '#86efac',
  },
]
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
    <div class="mb-8">
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800">精选评价</h2>
      <p class="text-gray-500 mt-2 text-sm md:text-base">来自抖音用户的心声</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="r in reviews"
        :key="r.name"
        class="review-card"
        :style="{ background: r.bg, borderColor: r.border }"
      >
        <!-- 头部：头像 + 用户名 -->
        <div class="review-header">
          <div class="avatar" :style="{ background: r.color }">
            {{ r.initial }}
          </div>
          <span class="review-name">{{ r.name }}</span>
        </div>

        <!-- 引号 -->
        <svg class="quote-icon" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" opacity="0.12">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z"/>
        </svg>

        <!-- 评价正文 -->
        <p class="review-text">"{{ r.quote }}"</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.review-card {
  border-radius: 16px;
  padding: 24px;
  border: 1.5px solid;
  transition: all 0.3s ease;
}
.review-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}

/* 头像 + 用户名 */
.review-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}
.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.review-name {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}

.quote-icon {
  margin-bottom: 10px;
  color: #6366f1;
}

.review-text {
  font-size: 14px;
  color: #4b5563;
  line-height: 1.8;
}
</style>
