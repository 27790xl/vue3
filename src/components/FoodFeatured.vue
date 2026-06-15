<script setup>
import expLuosifen from '@/assets/images/exp-luosifen.jpg'
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
    <div class="food-card">
      <!-- 左图 -->
      <div class="food-image">
        <img :src="expLuosifen" alt="柳州螺蛳粉" />
      </div>

      <!-- 右文 -->
      <div class="food-content">
        <span class="food-tag">美食名片</span>
        <h2 class="food-title">
          品尝传奇的 <span class="accent">螺蛳粉</span>
        </h2>
        <p class="food-desc">
          爱它或恨它，来到柳州都不能错过这道灵魂美食。一碗鲜辣酸爽的螺蛳汤底，承载着柳州人世代的味觉记忆，已俘获全国乃至世界的味蕾。
        </p>

        <ul class="food-features">
          <li>浓郁螺蛳汤底</li>
          <li>脆嫩酸笋提鲜</li>
          <li>香酥花生与腐竹</li>
        </ul>

        <button class="food-cta">探访柳州美食</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.food-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(234, 88, 12, 0.08);
}

@media (min-width: 768px) {
  .food-card { grid-template-columns: 1.2fr 1fr; }
}

.food-image {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}
.food-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.food-content {
  padding: 32px 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

@media (min-width: 768px) {
  .food-content { padding: 48px 40px; }
}

.food-tag {
  display: inline-block;
  align-self: flex-start;
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: #9a3412;
  background: rgba(234, 88, 12, 0.12);
  margin-bottom: 14px;
}

.food-title {
  font-size: 26px;
  font-weight: 800;
  color: #1e293b;
  line-height: 1.3;
  margin-bottom: 14px;
}
.food-title .accent { color: #ea580c; }

.food-desc {
  font-size: 14px;
  color: #64748b;
  line-height: 1.85;
  margin-bottom: 18px;
}

.food-features {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
}
.food-features li {
  position: relative;
  padding: 6px 0 6px 22px;
  font-size: 14px;
  color: #475569;
  font-weight: 500;
}
.food-features li::before {
  content: '';
  position: absolute;
  left: 4px;
  top: 13px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ea580c;
}

.food-cta {
  align-self: flex-start;
  padding: 12px 32px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ea580c, #f97316);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(234, 88, 12, 0.25);
}
.food-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(234, 88, 12, 0.35);
}
</style>
