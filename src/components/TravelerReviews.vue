<script setup>
const reviews = [
  {
    quote: '柳江夜游是我见过最惊艳的城市夜景，两岸灯光与瀑布交相辉映，完全不输国际一线城市。',
    name: '旅行摄影师 · 小林',
    gradient: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
    border: '#93c5fd',
  },
  {
    quote: '为了螺蛳粉专门飞了一趟柳州，值了！酸辣鲜爽的汤头配上脆嫩的酸笋，是灵魂所在。',
    name: '美食博主 · 小糖',
    gradient: 'linear-gradient(135deg, #fff7ed, #fed7aa)',
    border: '#fdba74',
  },
  {
    quote: '龙潭公园出乎意料的美，喀斯特山峰围着一汪碧水，走一圈像在画里，完全免费，良心景点。',
    name: '自由行者 · 阿杰',
    gradient: 'linear-gradient(135deg, #f0fdf4, #bbf7d0)',
    border: '#86efac',
  },
]
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
    <div class="mb-8">
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800">旅人印象</h2>
      <p class="text-gray-500 mt-2 text-sm md:text-base">听听他们眼中的柳州</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div
        v-for="r in reviews"
        :key="r.name"
        class="review-card"
        :style="{ background: r.gradient, borderColor: r.border }"
      >
        <svg class="quote-icon" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" opacity="0.15">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z"/>
        </svg>
        <p class="review-text">"{{ r.quote }}"</p>
        <div class="review-author">— {{ r.name }}</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.review-card {
  position: relative;
  border-radius: 16px;
  padding: 28px 24px;
  border: 1.5px solid;
  transition: all 0.3s ease;
  cursor: default;
}
.review-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}
.quote-icon {
  margin-bottom: 12px;
  color: #6366f1;
}
.review-text {
  font-size: 14px;
  color: #4b5563;
  line-height: 1.8;
  margin-bottom: 16px;
}
.review-author {
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
}
</style>
