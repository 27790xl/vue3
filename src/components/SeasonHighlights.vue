<script setup>
const seasons = [
  {
    title: '紫荆花季',
    desc: '每年四月，28万株紫荆花盛开全城，粉白花海如云似霞',
    tag: '4月最佳',
    gradient: 'linear-gradient(135deg, #db2777, #f472b6)',
  },
  {
    title: '夏季漂流',
    desc: '融水贝江漂流，穿越原始森林峡谷，畅享清凉一夏',
    tag: '6-8月',
    gradient: 'linear-gradient(135deg, #2563eb, #60a5fa)',
  },
  {
    title: '龙潭避暑',
    desc: '喀斯特峰林间的天然空调，碧潭戏水、林荫漫步',
    tag: '7-9月',
    gradient: 'linear-gradient(135deg, #059669, #34d399)',
  },
]
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
    <div class="mb-8">
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800">当季精选</h2>
      <p class="text-gray-500 mt-2 text-sm md:text-base">每个季节，柳州都有不一样的惊喜</p>
    </div>

    <div class="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible">
      <div
        v-for="s in seasons"
        :key="s.title"
        class="season-card shrink-0 w-[280px] md:w-auto snap-center"
        :style="{ background: s.gradient }"
      >
        <span class="season-tag">{{ s.tag }}</span>
        <h3 class="season-title">{{ s.title }}</h3>
        <p class="season-desc">{{ s.desc }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.season-card {
  position: relative;
  border-radius: 20px;
  padding: 28px 24px;
  min-height: 200px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
}
.season-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.3) 0%, transparent 60%);
  pointer-events: none;
}
.season-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.15);
}
.season-tag {
  position: relative;
  z-index: 2;
  margin-bottom: auto;
  display: inline-block;
  align-self: flex-start;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  background: rgba(255,255,255,0.25);
  backdrop-filter: blur(4px);
}
.season-title {
  position: relative;
  z-index: 2;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 6px;
}
.season-desc {
  position: relative;
  z-index: 2;
  font-size: 13px;
  color: rgba(255,255,255,0.85);
  line-height: 1.5;
}
</style>
