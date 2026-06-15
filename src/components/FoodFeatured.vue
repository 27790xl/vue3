<script setup>
import { useRouter } from 'vue-router'
import expLuosifen from '@/assets/images/exp-luosifen-hot.jpg'

const router = useRouter()
function goFood() { router.push('/food') }
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-6">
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
          爱它或恨它，来到柳州都不能错过这道灵魂美食。一碗鲜辣酸爽的螺蛳汤底，承载着柳州人世代的味觉记忆。
        </p>

        <ul class="food-features">
          <li>浓郁螺蛳汤底</li>
          <li>脆嫩酸笋提鲜</li>
          <li>香酥花生与腐竹</li>
        </ul>

        <button class="food-cta" @click="goFood">探访柳州美食</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ===== 美食名片(浅蓝统一) ===== */
.food-card {
  display: grid;
  grid-template-columns: 1fr;
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #ecfeff 100%);
  backdrop-filter: blur(8px);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(14, 165, 233, 0.08);
  border: 1px solid rgba(186, 230, 253, 0.6);
}

@media (min-width: 768px) {
  .food-card { grid-template-columns: 380px 1fr; min-height: 320px; }
}

.food-image {
  aspect-ratio: 4 / 3;
  overflow: hidden;
}
.food-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
@media (min-width: 768px) {
  .food-image { aspect-ratio: auto; height: 100%; }
}

.food-content {
  padding: 24px 22px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-width: 0;
}

@media (min-width: 768px) {
  .food-content { padding: 32px 36px; }
}

.food-tag {
  display: inline-block;
  padding: 3px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  color: #075985;
  background: rgba(14, 165, 233, 0.12);
  margin-bottom: 10px;
}

.food-title {
  font-size: 20px;
  font-weight: 800;
  color: #0c4a6e;
  line-height: 1.3;
  margin-bottom: 10px;
}
@media (min-width: 768px) {
  .food-title { font-size: 24px; }
}
.food-title .accent { color: #0284c7; }

.food-desc {
  font-size: 13px;
  color: #475569;
  line-height: 1.7;
  margin-bottom: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  max-width: 100%;
}

.food-features {
  list-style: none;
  padding: 0;
  margin: 0 0 16px;
}
.food-features li {
  position: relative;
  padding: 4px 0 4px 20px;
  font-size: 13px;
  color: #334155;
  font-weight: 500;
}
.food-features li::before {
  content: '';
  position: absolute;
  left: 4px;
  top: 12px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #0ea5e9;
}

.food-cta {
  padding: 10px 24px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #0284c7, #0ea5e9);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 3px 10px rgba(14, 165, 233, 0.3);
}
.food-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 14px rgba(14, 165, 233, 0.4);
}
</style>
