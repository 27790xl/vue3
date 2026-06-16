<script setup>
import { ref } from 'vue'
import CardModal from '@/components/CardModal.vue'

const showModal = ref(false)
const currentFood = ref({
  gradient: '',
  title: '',
  desc: '',
  detail: '',
  tag: '',
  rating: 0,
})

const categories = [
  {
    gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    title: '螺蛳粉',
    desc: '酸辣鲜爽的灵魂美食，柳州第一张美食名片，国家级非遗',
    icon: 'luosifen',
  },
  {
    gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    title: '特色小吃',
    desc: '酸嘢、滤粉、三江油茶、融安滤粉等舌尖上的柳州',
    icon: 'snack',
  },
  {
    gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    title: '名店老字号',
    desc: '聚宝螺蛳粉、秋菊螺蛳粉、西环肥仔，几十年经典传承',
    icon: 'shop',
  },
  {
    gradient: 'linear-gradient(135deg, #0369a1, #06b6d4)',
    title: '美食街区',
    desc: '五星街、青云市场、窑埠古镇夜市，从早吃到晚',
    icon: 'street',
  },
]

const foods = [
  {
    gradient: 'linear-gradient(135deg, #155e75, #0891b2)',
    title: '柳州螺蛳粉',
    desc: '螺蛳汤底配酸笋腐竹花生，浓香四溢',
    detail: '柳州螺蛳粉是柳州最具代表性的美食，以螺蛳熬制的浓郁汤底为灵魂，搭配酸笋、腐竹、花生、木耳、黄花菜等多种配料。汤色红亮，鲜辣酸爽，米粉Q弹爽滑。2021年，柳州螺蛳粉制作技艺被列入国家级非物质文化遗产名录，成为柳州走向世界的文化名片。一碗螺蛳粉，承载着柳州人世代相传的味觉记忆。',
    tag: '非遗美食',
    rating: 5.0,
  },
  {
    gradient: 'linear-gradient(135deg, #164e63, #22d3ee)',
    title: '融安滤粉',
    desc: '米浆现做细滑柔韧，配肉末酱汁口感极佳',
    detail: '融安滤粉是柳州融安县的特色传统美食，用上等大米磨成米浆，通过特制滤器现做现煮。粉条细滑柔韧有嚼劲，配上秘制肉末酱汁、花生碎和葱花，口感层次丰富。汤汁鲜美浓郁，每一口都是米香与肉香的完美融合。融安滤粉讲究现做现吃，是体验柳州地道风味的绝佳选择。',
    tag: '特色小吃',
    rating: 4.8,
  },
  {
    gradient: 'linear-gradient(135deg, #083344, #67e8f9)',
    title: '酸嘢',
    desc: '柳州特色酸品，芒果酸、萝卜酸脆爽开胃',
    detail: '酸嘢是柳州乃至广西地区极具特色的传统酸品美食。选用新鲜水果蔬菜，如芒果、萝卜、木瓜、黄瓜等，经过特制酸水腌制而成。口感脆爽酸甜，开胃解腻，是柳州人日常生活中不可或缺的小吃。无论是街头巷尾的酸嘢摊，还是高档餐厅的开胃前菜，酸嘢都以它独特的魅力征服着每一位食客的味蕾。',
    tag: '开胃小食',
    rating: 4.6,
  },
  {
    gradient: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)',
    title: '三江油茶',
    desc: '侗族传统饮品，茶叶炒制冲泡配米花花生',
    detail: '三江油茶是柳州三江侗族自治县的传统饮品，已有数百年历史。选用当地优质茶叶，经炒制后用特制木槌捶打，再以沸水冲泡，加入米花、花生、葱花等配料。茶汤浓郁醇厚，香气四溢，既是待客的最高礼节，也是侗家人日常生活中不可或缺的一部分。一碗油茶下肚，暖胃暖心，是体验侗族文化的最佳方式。',
    tag: '民族风味',
    rating: 4.7,
  },
]

function openDetail(food) {
  currentFood.value = food
  showModal.value = true
}

/* ===== 底部 CTA: 美食路线卡片 ===== */
const foodRouteCards = [
  {
    emoji: '🍜', title: '嗦粉之旅', desc: '从螺蛳粉开始，解锁柳州味道',
    tag: '必吃', gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    target: 'food-main',
    steps: ['五星街老字号螺蛳粉', '聚宝/秋菊经典打卡', '西环肥仔深夜排队', '配冰镇豆奶解辣', '打包酸嘢继续战斗'],
  },
  {
    emoji: '🥢', title: '小吃巡礼', desc: '街头巷尾，每一口都是惊喜',
    tag: '地道', gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    target: 'food-main',
    steps: ['青云市场早餐巡礼', '融安滤粉现做现吃', '酸嘢摊芒果萝卜双拼', '三江油茶配米花', '窑埠古镇夜市扫街'],
  },
  {
    emoji: '🌙', title: '宵夜江湖', desc: '入夜后的柳州，烟火气最浓',
    tag: '夜生活', gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    target: 'food-main',
    steps: ['鸭脚煲配螺蛳汤', '烤鱼摊江湖菜', '五星街夜市大排档', '冰花甜品收官', '窑埠古镇酒吧街'],
  },
]

function goToSection(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="food-page pt-14 md:pt-16">
    <!-- ===== 顶部 Banner ===== -->
    <section
      class="relative flex items-center justify-center overflow-hidden"
      style="background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 25%, #0ea5e9 55%, #0891b2 85%, #083344 100%); min-height: 420px;"
    >
      <!-- 装饰圆 -->
      <div class="absolute top-[-80px] right-[-60px] w-72 h-72 rounded-full bg-white/20" />
      <div class="absolute bottom-[-40px] left-[-40px] w-48 h-48 rounded-full bg-white/15" />
      <div class="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-white/10" />

      <div class="relative z-10 text-center px-5">
        <h1 class="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-wide mb-4">
          品味<span class="text-sky-600">柳州</span>
        </h1>
        <p class="text-base md:text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
          一碗粉一座城，从螺蛳粉开始读懂柳州
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-2">
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/60 text-sky-700 backdrop-blur-sm">非遗螺蛳粉</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/60 text-sky-700 backdrop-blur-sm">特色小吃</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/60 text-sky-700 backdrop-blur-sm">名店打卡</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/60 text-sky-700 backdrop-blur-sm">美食街区</span>
        </div>
      </div>
    </section>

    <!-- ===== 美食分类区 ===== -->
    <section id="food-main" class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">四大美食分类</h2>
        <p class="text-slate-500">从街头小吃到名店招牌，全方位品味柳州味道</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div
          v-for="cat in categories"
          :key="cat.title"
          class="category-card"
          :style="{ background: cat.gradient }"
        >
          <div class="category-overlay" />
          <!-- 图标 -->
          <div class="category-icon">
            <!-- 螺蛳粉图标 -->
            <svg v-if="cat.icon === 'luosifen'" class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M12 17.25h8.25" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v14.25M7.5 9.75a4.5 4.5 0 0 1 9 0" />
              <circle cx="12" cy="12" r="9" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <!-- 特色小吃图标 -->
            <svg v-else-if="cat.icon === 'snack'" class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
            </svg>
            <!-- 名店老字号图标 -->
            <svg v-else-if="cat.icon === 'shop'" class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
            </svg>
            <!-- 美食街区图标 -->
            <svg v-else-if="cat.icon === 'street'" class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
          </div>
          <div class="category-content">
            <h3 class="category-title">{{ cat.title }}</h3>
            <p class="category-desc">{{ cat.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 推荐美食列表 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">推荐美食</h2>
        <p class="text-slate-500">柳州必尝的四道经典风味，每一口都是惊喜</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="food in foods"
          :key="food.title"
          class="food-item-card group cursor-pointer"
          @click="openDetail(food)"
        >
          <div class="food-item-bg" :style="{ background: food.gradient }" />
          <div class="food-item-overlay" />
          <span class="food-item-tag">{{ food.tag }}</span>
          <div class="food-item-content">
            <h3 class="food-item-title">{{ food.title }}</h3>
            <p class="food-item-desc">{{ food.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 美食地图概念 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="food-map-card">
        <!-- 中间图标 -->
        <div class="food-map-icon-wrapper">
          <svg class="w-12 h-12 text-sky-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
          </svg>
        </div>
        <h3 class="food-map-title">柳州美食地图</h3>
        <p class="food-map-desc">
          从城中区的五星街到鱼峰区的窑埠古镇，从柳南区的青云市场到各县城的地道风味，柳州的美食版图星罗棋布。螺蛳粉已遍布全城大街小巷，酸嘢摊隐匿于每个菜市角落，滤粉和油茶则在融安、三江等县域保留着最传统的味道。无论你身处柳州何处，总有一道地道美食在转角处等你发现。带上这份美食地图，开启你的柳州寻味之旅吧！
        </p>
        <div class="food-map-tags">
          <span>五星街商圈</span>
          <span>青云市场</span>
          <span>窑埠古镇夜市</span>
          <span>谷埠街美食</span>
          <span>融安滤粉</span>
          <span>三江油茶</span>
        </div>
      </div>
    </section>

    <!-- ===== 底部 CTA: 美食路线动画演示 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
      <div class="rounded-3xl p-8 md:p-14 bg-gradient-to-br from-sky-50 via-white to-blue-50 border border-sky-100 shadow-lg shadow-sky-100/50">

        <div class="text-center mb-10">
          <h2 class="text-2xl md:text-4xl font-extrabold text-slate-800 mb-3">
            准备好你的味蕾了吗？柳州美食等着你
          </h2>
          <p class="text-slate-500 max-w-lg mx-auto text-base">
            一碗粉一座城，从舌尖开始，读懂这座山水之城
          </p>
        </div>

        <!-- SVG 美食路线动画 -->
        <div class="flex justify-center mb-12 overflow-hidden">
          <svg class="river-svg" viewBox="0 0 720 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- 路径 -->
            <path class="river-path"
              d="M10 50 C80 10, 150 90, 230 50 C310 10, 370 90, 450 50 C530 10, 590 90, 710 50"
              stroke="#7dd3fc" stroke-width="3" fill="none" stroke-linecap="round" />
            <path class="river-glow"
              d="M10 50 C80 10, 150 90, 230 50 C310 10, 370 90, 450 50 C530 10, 590 90, 710 50"
              stroke="#0ea5e9" stroke-width="2" fill="none" stroke-linecap="round" />
            <circle class="boat-dot boat-1" cx="0" cy="50" r="6" fill="#0ea5e9" opacity="0.8" />
            <circle class="boat-dot boat-2" cx="0" cy="50" r="5" fill="#38bdf8" opacity="0.6" />
            <circle class="boat-dot boat-3" cx="0" cy="50" r="4" fill="#7dd3fc" opacity="0.5" />

            <!-- 地标 -->
            <circle cx="130" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="130" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">螺蛳粉</text>
            <circle cx="330" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="330" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">酸嘢小吃</text>
            <circle cx="530" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="530" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">油茶</text>
          </svg>
        </div>

        <!-- 3列美食路线卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(card, ci) in foodRouteCards"
            :key="card.title"
            class="animate__animated animate__fadeInUp route-card-new"
            :style="{ animationDelay: ci * 0.2 + 's' }"
            @click="goToSection(card.target)"
          >
            <div class="route-num" :style="{ background: card.gradient }">{{ card.emoji }}</div>
            <div class="route-header">
              <span class="route-badge">{{ card.tag }}</span>
              <h4 class="route-name">{{ card.title }}</h4>
              <p class="route-sub">{{ card.desc }}</p>
            </div>
            <div class="route-steps-preview">
              <div v-for="(s, si) in card.steps" :key="si" class="step-dot-row">
                <div class="step-dot-mini" />
                <span class="step-text-mini">{{ s }}</span>
              </div>
            </div>
            <div class="route-action">开始探索 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
          </div>
        </div>

      </div>
    </section>

    <!-- ===== CardModal ===== -->
    <CardModal
      v-model="showModal"
      :gradient="currentFood.gradient"
      :title="currentFood.title"
      :desc="currentFood.desc"
      :detail="currentFood.detail"
      :tag="currentFood.tag"
      :rating="currentFood.rating"
    />

    <!-- 回到顶部 -->
    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* ===== 美食分类卡片 ===== */
.category-card {
  position: relative;
  height: 220px;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
}

.category-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.15) 0%,
    rgba(0, 0, 0, 0.35) 100%
  );
  pointer-events: none;
}

.category-icon {
  position: relative;
  z-index: 2;
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-content {
  position: relative;
  z-index: 2;
  min-width: 0;
}

.category-title {
  font-size: 20px;
  font-weight: 800;
  color: #fff;
  margin-bottom: 6px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.category-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.5;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
}

/* ===== 推荐美食卡片 ===== */
.food-item-card {
  position: relative;
  height: 220px;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.food-item-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
}

.food-item-bg {
  position: absolute;
  inset: 0;
}

.food-item-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.65) 0%,
    rgba(0, 0, 0, 0.2) 45%,
    rgba(0, 0, 0, 0.05) 100%
  );
  pointer-events: none;
}

.food-item-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #0284c7, #0ea5e9);
}

.food-item-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 2;
  padding: 16px;
}

.food-item-title {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
}

.food-item-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.4;
}

/* ===== 美食地图卡片 ===== */
.food-map-card {
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #ecfeff 100%);
  border: 1px solid rgba(14, 165, 233, 0.25);
  border-radius: 20px;
  padding: 40px 32px;
  text-align: center;
}

.food-map-icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  margin-bottom: 20px;
}

.food-map-title {
  font-size: 22px;
  font-weight: 800;
  color: #7c2d12;
  margin-bottom: 14px;
}

.food-map-desc {
  font-size: 15px;
  color: #78350f;
  line-height: 1.85;
  max-width: 700px;
  margin: 0 auto 20px;
}

.food-map-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.food-map-tags span {
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  color: #075985;
  background: rgba(14, 165, 233, 0.15);
  border: 1px solid rgba(14, 165, 233, 0.3);
}

/* ===== SVG 动画(共享) ===== */
.river-svg { width: 100%; max-width: 680px; height: auto; }
.river-path { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: drawRiver 3s ease-in-out forwards; }
.river-glow { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: drawRiver 3s ease-in-out 0.3s forwards; filter: blur(1px); }
@keyframes drawRiver { to { stroke-dashoffset: 0; } }
.boat-dot { animation: boatFloat 5s ease-in-out infinite; }
.boat-1 { animation-delay: 0s; } .boat-2 { animation-delay: 1.5s; } .boat-3 { animation-delay: 3s; }
@keyframes boatFloat {
  0% { transform: translate(0px, 0px); opacity: 0.3; }
  25% { transform: translate(180px, -20px); opacity: 1; }
  50% { transform: translate(360px, 5px); opacity: 1; }
  75% { transform: translate(540px, -15px); opacity: 0.8; }
  100% { transform: translate(720px, 0px); opacity: 0.2; }
}

/* ===== CTA 路线卡片(共享) ===== */
.route-card-new {
  background: #fff; border: 1px solid #e0f2fe; border-radius: 20px;
  padding: 28px 24px 24px; cursor: pointer; transition: all 0.35s ease;
  box-shadow: 0 2px 12px rgba(14,165,233,0.06); display: flex; flex-direction: column; min-height: 320px;
}
.route-card-new:hover { transform: translateY(-6px); box-shadow: 0 12px 32px rgba(14,165,233,0.15); border-color: #7dd3fc; }
.route-num { width: 44px; height: 44px; border-radius: 14px; color: #fff; font-size: 22px; font-weight: 800; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
.route-header { margin-bottom: 18px; }
.route-badge { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; color: #0284c7; background: #e0f2fe; margin-bottom: 8px; }
.route-name { font-size: 19px; font-weight: 800; color: #0c4a6e; margin-bottom: 4px; }
.route-sub { font-size: 13px; color: #64748b; line-height: 1.5; }
.route-steps-preview { flex: 1; display: flex; flex-direction: column; gap: 10px; margin-bottom: 18px; }
.step-dot-row { display: flex; align-items: center; gap: 10px; }
.step-dot-mini { width: 8px; height: 8px; border-radius: 50%; background: #7dd3fc; flex-shrink: 0; }
.step-text-mini { font-size: 12px; color: #64748b; line-height: 1.3; }
.route-action { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; color: #0ea5e9; padding-top: 14px; border-top: 1px solid #e0f2fe; transition: gap 0.3s; }
.route-card-new:hover .route-action { gap: 10px; color: #0284c7; }
</style>
