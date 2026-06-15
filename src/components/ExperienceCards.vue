<script setup>
import { ref } from 'vue'
import expNightCruise from '@/assets/images/exp-night-cruise.jpg'
import expMuseum from '@/assets/images/exp-museum.jpg'
import expLongtan from '@/assets/images/exp-longtan.jpg'
import expLuosifen from '@/assets/images/exp-luosifen-hot.jpg'
import CardModal from '@/components/CardModal.vue'

const experiences = [
  {
    image: expNightCruise,
    tag: '柳州夜景',
    title: '柳江夜游',
    desc: '乘船夜游百里柳江，两岸灯火璀璨，瀑布群流光溢彩',
    detail: '百里柳江是柳州的城市灵魂，核心江段全长8.7公里，拥有亚洲最大江面升降浮式音乐喷泉和世界最大人工瀑布群——蟠龙山瀑布群。乘坐游船从东堤码头出发，穿越12座跨江大桥，途经文庙、窑埠古镇、江滨公园等经典地标。夜色中，两岸霓虹在江面碎成星河，水上公交仅需3元船票便能领略这幅流动画卷。',
    rating: 4.8,
    link: 'https://surl.amap.com/bCpIXdQ1AaF2',
    gradient: 'linear-gradient(135deg, #1e1b4b, #312e81)',
  },
  {
    image: expMuseum,
    tag: '文化探索',
    title: '柳州博物馆',
    desc: '探寻柳州千年历史，从石器时代到工业重镇',
    detail: '柳州博物馆是国家二级博物馆，馆藏文物6万余件，全面展示了柳州从远古白莲洞石器时代到现代工业重镇的辉煌历程。馆内设"柳州历史文化""柳州少数民族""柳州工业"等多个常设展馆，其中古生物化石和青铜器展品尤为珍贵。近年来，博物馆还定期举办油纸伞非遗展览，五彩斑斓的手绘油纸伞悬于厅中，成为热门打卡点。',
    rating: 4.6,
    link: 'https://surl.amap.com/bDE35wq1eBw',
    gradient: 'linear-gradient(135deg, #3b0764, #581c87)',
  },
  {
    image: expLongtan,
    tag: '自然风光',
    title: '龙潭公园',
    desc: '喀斯特奇峰环绕碧潭，漫步林间感受自然之美',
    detail: '龙潭公园是柳州城市中的喀斯特天然山水园林，园区以龙潭为中心，四周奇峰耸立，碧水如镜，倒映着形态各异的石灰岩山峰。公园免费开放，是市民和游客最喜爱的自然休闲胜地。园内植被茂密，古树参天，沿湖栈道是散步和摄影的绝佳路线，尤其雨后初晴时，山峰云雾缭绕，如梦似幻。',
    rating: 4.9,
    link: 'https://surl.amap.com/rhULMC1l0aQ',
    gradient: 'linear-gradient(135deg, #052e16, #166534)',
  },
  {
    image: expLuosifen,
    tag: '地道美食',
    title: '螺蛳粉体验',
    desc: '嗦一碗正宗柳州螺蛳粉，酸辣鲜爽回味无穷',
    detail: '螺蛳粉是柳州第一美食名片，以螺蛳熬制的浓郁汤头为灵魂，配以酸笋、腐竹、花生、木耳等丰富配料，口感酸辣鲜爽兼具。柳州大街小巷遍布粉店，从百年老字号到网红新店各有千秋。2021年，柳州螺蛳粉制作技艺被列入国家级非物质文化遗产名录，一碗粉承载着柳州人的味觉记忆。推荐搭配冰镇豆奶，解辣又过瘾。',
    rating: 4.7,
    gradient: 'linear-gradient(135deg, #451a03, #92400e)',
  },
]

const modalVisible = ref(false)
const currentItem = ref(null)

function openModal(item, event) {
  currentItem.value = item
  modalVisible.value = true
}
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
    <div class="mb-8">
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800">热门体验</h2>
      <p class="text-gray-500 mt-2 text-sm md:text-base">在柳州，每一次遇见都是惊喜</p>
    </div>

    <!-- 4列网格 -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="exp in experiences"
        :key="exp.title"
        class="experience-card"
        :style="{ backgroundImage: `url(${exp.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
        @click="openModal(exp, $event)"
      >
        <span class="card-tag">{{ exp.tag }}</span>
        <div class="card-content">
          <h3 class="card-title">{{ exp.title }}</h3>
          <p class="card-desc">{{ exp.desc }}</p>
          <div class="card-rating">
            <span class="stars">★ {{ exp.rating }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 弹窗 -->
    <CardModal v-model="modalVisible" v-bind="currentItem || {}" />
  </section>
</template>

<style scoped>
.experience-card {
  position: relative;
  width: 100%;
  height: 220px;
  border-radius: 16px;
  padding: 20px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow 0.35s ease;
}
.experience-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.65) 100%);
  pointer-events: none;
}
.experience-card:hover {
  box-shadow: 0 12px 32px rgba(0,0,0,0.2);
}

.card-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
}

.card-content {
  position: relative;
  z-index: 2;
  margin-top: auto;
}

.card-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 4px;
}

.card-desc {
  font-size: 12px;
  color: rgba(255,255,255,0.85);
  line-height: 1.5;
  margin-bottom: 8px;
}

.card-rating {
  display: flex;
  align-items: center;
}
.stars {
  color: #fbbf24;
  font-size: 13px;
  font-weight: 700;
}
</style>
