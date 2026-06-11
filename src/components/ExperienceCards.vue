<script setup>
import expNightCruise from '@/assets/images/exp-night-cruise.jpg'
import expMuseum from '@/assets/images/exp-museum.jpg'
import expLongtan from '@/assets/images/exp-longtan.jpg'
import expLuosifen from '@/assets/images/exp-luosifen.jpg'

const experiences = [
  {
    image: expNightCruise,
    tag: '柳州夜景',
    tagColor: '#6366f1',
    title: '柳江夜游',
    desc: '乘船夜游百里柳江，两岸灯火璀璨，瀑布群流光溢彩',
    rating: 4.8,
    reviews: 128,
  },
  {
    image: expMuseum,
    tag: '文化探索',
    tagColor: '#a855f7',
    title: '柳州博物馆',
    desc: '探寻柳州千年历史，从石器时代到工业重镇的辉煌',
    rating: 4.6,
    reviews: 96,
  },
  {
    image: expLongtan,
    tag: '自然风光',
    tagColor: '#22c55e',
    title: '龙潭公园',
    desc: '喀斯特奇峰环绕碧潭，漫步林间感受大自然的鬼斧神工',
    rating: 4.9,
    reviews: 256,
  },
  {
    image: expLuosifen,
    tag: '地道美食',
    tagColor: '#f59e0b',
    title: '螺蛳粉体验',
    desc: '嗦一碗正宗柳州螺蛳粉，酸辣鲜爽回味无穷',
    rating: 4.7,
    reviews: 512,
  },
]

function getStars(rating) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  return { full, half, empty }
}
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16">
    <!-- 标题行 -->
    <div class="flex items-end justify-between mb-8">
      <div>
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">热门体验</h2>
        <p class="text-gray-500 mt-2 text-sm md:text-base">在柳州，每一次遇见都是惊喜</p>
      </div>
    </div>

    <!-- 卡片网格 -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <div
        v-for="exp in experiences"
        :key="exp.title"
        class="experience-card"
        :style="{ backgroundImage: `url(${exp.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
      >
        <!-- 分类标签 -->
        <span class="card-tag" :style="{ background: exp.tagColor }">
          {{ exp.tag }}
        </span>

        <!-- 文字内容 -->
        <div class="card-body">
          <h3 class="card-title">{{ exp.title }}</h3>
          <p class="card-desc">{{ exp.desc }}</p>
        </div>

        <!-- 评分 -->
        <div class="card-rating">
          <!-- 星星 -->
          <span class="stars">
            <template v-for="n in getStars(exp.rating).full" :key="'f'+n">★</template>
            <template v-if="getStars(exp.rating).half">☆</template>
          </span>
          <span class="rating-text">{{ exp.rating }}</span>
          <span class="review-count">（{{ exp.reviews }}条评价）</span>
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>
.experience-card {
  position: relative;
  border-radius: 16px;
  padding: 20px;
  min-height: 260px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.35s ease;
}

.experience-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.experience-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.55) 100%);
  pointer-events: none;
}

/* 分类标签 */
.card-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  letter-spacing: 1px;
  z-index: 2;
}

/* 文字区域 */
.card-body {
  position: relative;
  z-index: 2;
  margin-bottom: 12px;
}

.card-title {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 6px;
}

.card-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.7);
  line-height: 1.5;
}

/* 评分 */
.card-rating {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 6px;
}

.stars {
  color: #facc15;
  font-size: 14px;
  letter-spacing: 1px;
}

.rating-text {
  font-size: 14px;
  font-weight: 700;
  color: #fff;
}

.review-count {
  font-size: 12px;
  color: rgba(255,255,255,0.6);
}
</style>
