<script setup>
import { ref } from 'vue'
import CardModal from '@/components/CardModal.vue'

/* ===== 图片导入 ===== */
import imgHero from '@/assets/images/food-hero.jpg'
import imgLuosifen from '@/assets/images/food-luosifen.jpg'
import imgNiuza from '@/assets/images/food-niuza.jpg'
import imgMushu from '@/assets/images/food-mushu.jpg'
import imgCake from '@/assets/images/food-cake.jpg'
import imgMashu from '@/assets/images/food-mashu.jpg'
import imgDouhua from '@/assets/images/food-douhua.jpg'
import imgFenjiao from '@/assets/images/food-fenjiao.jpg'
import imgDoujiang from '@/assets/images/food-doujiang.jpg'
import imgKaoya from '@/assets/images/food-kaoya.jpg'
import imgQingmang from '@/assets/images/food-qingmang.jpg'
import imgMapWuxing from '@/assets/images/food-map-wuxing.png'
import imgMapQingyun from '@/assets/images/food-map-qingyun.png'

/* ===== 弹窗 ===== */
const showModal = ref(false)
const currentFood = ref({})

/* ===== 图片预览 ===== */
const previewImage = ref('')
const showPreview = ref(false)
function openPreview(img) { previewImage.value = img; showPreview.value = true }
function closePreview() { showPreview.value = false }

/* ===== 必吃榜单 ===== */
const mustEat = [
  {
    image: imgLuosifen, title: '新月螺蛳粉', desc: '柳州螺蛳粉标杆，酸辣鲜爽',
    tag: '非遗美食', gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)', rating: 4.9,
    detail: '新月螺蛳粉是柳州本地人公认的螺蛳粉标杆品牌。汤底以新鲜螺蛳和猪骨慢火熬制4小时以上，汤色红亮浓郁，酸笋脆嫩，腐竹吸满汤汁，米粉Q弹爽滑。一碗粉配一碟鸭脚、一份空心菜，是柳州人最熟悉的早餐组合。2021年，柳州螺蛳粉制作技艺被列入国家级非遗名录。',
  },
  {
    image: imgNiuza, title: '铛牛佬牛杂', desc: '秘制牛杂,香浓入味',
    tag: '宵夜之王', gradient: 'linear-gradient(135deg, #075985, #0284c7)', rating: 4.8,
    detail: '铛牛佬牛杂是柳州宵夜江湖中的传奇。选用新鲜牛肚、牛肠、牛百叶等部位，以秘制卤汁文火慢炖数小时，入口软烂入味而不失嚼劲。搭配秘制辣椒蘸碟，一口下去满嘴浓香。每到深夜，店门口排队的人群就是最好的活招牌。',
  },
  {
    image: imgMushu, title: '木薯羹 & 干捞粉', desc: '清甜木薯羹 + 大华干捞粉',
    tag: '经典搭配', gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)', rating: 4.7,
    detail: '韋韋木薯羹以新鲜木薯文火慢煮，清甜软糯、口感滑嫩，是柳州人最爱的消暑甜品。大华干捞粉则是柳州另一非遗美食——米粉烫熟后拌入秘制酱汁、花生碎、葱花，干香四溢。一甜一咸的搭配，是柳州街头最经典的下午茶组合。',
  },
]

/* ===== 甜品小吃 ===== */
const snacks = [
  { image: imgCake, name: '古早味巧克力蛋糕', desc: '松软绵密，浓郁可可' },
  { image: imgMashu, name: '潮苑记麻薯冰', desc: 'Q弹冰爽，夏日必备' },
  { image: imgDouhua, name: '玉米仙草豆花', desc: '清甜滑嫩，消暑良品' },
  { image: imgFenjiao, name: '粉角 + 香草泡芙', desc: '一咸一甜，老柳州味道' },
  { image: imgDoujiang, name: '豆浆油条', desc: '经典早餐，温暖每一天' },
  { image: imgKaoya, name: '烤鸭腿', desc: '外焦里嫩，香气扑鼻' },
]

/* ===== CTA 路线卡片 ===== */
const foodRouteCards = [
  { emoji: '🍜', title: '嗦粉之旅', desc: '从螺蛳粉开始，解锁柳州味道', tag: '必吃', gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)', target: 'food-main',
    steps: ['五星街老字号螺蛳粉', '聚宝/秋菊经典打卡', '西环肥仔深夜排队', '配冰镇豆奶解辣', '打包酸嘢继续战斗'] },
  { emoji: '🥢', title: '小吃巡礼', desc: '街头巷尾，每一口都是惊喜', tag: '地道', gradient: 'linear-gradient(135deg, #075985, #0284c7)', target: 'food-main',
    steps: ['青云市场早餐巡礼', '融安滤粉现做现吃', '酸嘢摊芒果萝卜双拼', '三江油茶配米花', '窑埠古镇夜市扫街'] },
  { emoji: '🌙', title: '宵夜江湖', desc: '入夜后的柳州，烟火气最浓', tag: '夜生活', gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)', target: 'food-main',
    steps: ['鸭脚煲配螺蛳汤', '烤鱼摊江湖菜', '五星街夜市大排档', '冰花甜品收官', '窑埠古镇酒吧街'] },
]

/* ===== 美食时间线数据 ===== */
const foodTimeline = [
  { name: '螺蛳粉', cat: '非遗美食' },
  { name: '酸嘢', cat: '街头小吃' },
  { name: '滤粉', cat: '融安特色' },
  { name: '油茶', cat: '三江风味' },
  { name: '牛杂', cat: '宵夜之王' },
  { name: '豆花', cat: '甜蜜收官' },
]

function openDetail(food) { currentFood.value = food; showModal.value = true }
function goToSection(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }) }
</script>

<template>
  <div class="food-page pt-14 md:pt-16">

    <!-- ===== Hero Banner(实景图) ===== -->
    <section class="relative flex items-center justify-center overflow-hidden" style="min-height:450px">
      <img :src="imgHero" alt="柳州美食" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/70" />
      <div class="relative z-10 text-center px-5">
        <span class="inline-block px-5 py-1.5 rounded-full text-sm font-medium bg-white/15 text-sky-100 backdrop-blur-sm border border-white/10 mb-6">
          值得为吃二刷的城市
        </span>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
          柳州<span class="text-sky-300">美食</span>
        </h1>
        <p class="text-base md:text-lg text-sky-50/80 max-w-xl mx-auto leading-relaxed mb-8">
          一碗粉一座城，从舌尖开始读懂柳州
        </p>
        <div class="flex justify-center gap-2 flex-wrap">
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/12 text-sky-100 backdrop-blur-sm border border-white/8">非遗螺蛳粉</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/12 text-sky-100 backdrop-blur-sm border border-white/8">街头小吃</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/12 text-sky-100 backdrop-blur-sm border border-white/8">宵夜江湖</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/12 text-sky-100 backdrop-blur-sm border border-white/8">美食街区</span>
        </div>
      </div>
      <!-- 底部波浪 -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" class="w-full h-8 md:h-12">
          <path d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z" fill="#f8fafc" />
        </svg>
      </div>
    </section>

    <!-- ===== 必吃榜单 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-2">必吃榜单</h2>
        <p class="text-slate-500">柳州人用舌头投票的三大经典</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="item in mustEat"
          :key="item.title"
          class="must-card cursor-pointer"
          :style="{ backgroundImage: `url(${item.image})`, backgroundSize:'cover', backgroundPosition:'center' }"
          @click="openDetail(item)"
        >
          <div class="must-overlay" />
          <span class="must-tag">{{ item.tag }}</span>
          <div class="must-content">
            <h3 class="must-title">{{ item.title }}</h3>
            <p class="must-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 甜品小吃 ===== -->
    <section id="food-main" class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-2">甜品 &amp; 小吃</h2>
        <p class="text-slate-500">街头巷尾，甜蜜与咸香交织</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div
          v-for="s in snacks"
          :key="s.name"
          class="snack-card group cursor-pointer"
        >
          <div class="snack-img">
            <img :src="s.image" :alt="s.name" class="w-full h-full object-cover" />
          </div>
          <div class="snack-info">
            <h4 class="snack-name">{{ s.name }}</h4>
            <p class="snack-desc">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 饮品推荐 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8">
        <div class="w-full md:w-1/3 shrink-0">
          <div class="aspect-square rounded-2xl overflow-hidden shadow-lg">
            <img :src="imgQingmang" alt="鲜青芒冰茶" class="w-full h-full object-cover" />
          </div>
        </div>
        <div class="flex-1">
          <span class="inline-block px-3 py-1 rounded-full text-xs font-bold text-sky-600 bg-sky-100 mb-3">饮品推荐</span>
          <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">鲜青芒冰茶</h2>
          <p class="text-slate-600 leading-relaxed mb-4">
            新鲜青芒搭配冰镇茶底，酸甜清爽，是柳州炎炎夏日里最解暑的饮品。每一口都是热带水果与茶的完美碰撞，搭配螺蛳粉或宵夜，解辣又解腻。
          </p>
          <div class="flex gap-2 flex-wrap">
            <span class="px-3 py-1 rounded-full text-xs font-medium bg-white border border-sky-200 text-sky-600">解暑神器</span>
            <span class="px-3 py-1 rounded-full text-xs font-medium bg-white border border-sky-200 text-sky-600">配粉首选</span>
            <span class="px-3 py-1 rounded-full text-xs font-medium bg-white border border-sky-200 text-sky-600">夏日限定</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 美食街区地图 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-2">美食街区指南</h2>
        <p class="text-slate-500">跟着地图走，一口都不错过</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="map-card">
          <div class="map-img cursor-pointer" @click="openPreview(imgMapQingyun)">
            <img :src="imgMapQingyun" alt="青云民生市场" class="w-full h-full object-contain bg-white" />
          </div>
          <div class="map-body">
            <h3 class="map-title">青云民生市场</h3>
            <p class="map-desc">柳州最local的早市美食聚集地，从清晨到午后，米粉、豆浆油条、酸嘢摊位林立，是体验柳州烟火气的第一站。</p>
          </div>
        </div>
        <div class="map-card">
          <div class="map-img cursor-pointer" @click="openPreview(imgMapWuxing)">
            <img :src="imgMapWuxing" alt="五星美食街" class="w-full h-full object-contain bg-white" />
          </div>
          <div class="map-body">
            <h3 class="map-title">五星美食街</h3>
            <p class="map-desc">柳州市中心的美食心脏，螺蛳粉老字号、夜市大排档、网红甜品店汇聚一街，从白天吃到深夜。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 底部 CTA: 一碗柳州三味人生 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
      <div class="rounded-3xl p-8 md:p-14 bg-gradient-to-br from-amber-50 via-white to-orange-50 border border-amber-100 shadow-lg shadow-amber-100/60">

        <div class="text-center mb-8">
          <h2 class="text-2xl md:text-4xl font-extrabold text-slate-800 mb-3">准备好你的味蕾了吗？</h2>
          <p class="text-slate-500 max-w-lg mx-auto text-base">一碗粉一座城，从舌尖开始读懂这座山水之城</p>
        </div>

        <!-- SVG 大碗蒸汽动画 -->
        <div class="flex justify-center mb-12">
          <svg class="steam-bowl-svg" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- 蒸汽 -->
            <path class="steam steam-1" d="M170 80 C165 60, 175 40, 170 20" stroke="#d97706" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0" />
            <path class="steam steam-2" d="M200 75 C205 55, 195 35, 200 15" stroke="#f59e0b" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0" />
            <path class="steam steam-3" d="M230 80 C225 60, 235 40, 230 20" stroke="#fbbf24" stroke-width="2" fill="none" stroke-linecap="round" opacity="0" />
            <!-- 碗身 -->
            <ellipse cx="200" cy="120" rx="110" ry="14" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" />
            <path d="M90 120 Q200 185 310 120" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round" />
            <!-- 碗内螺蛳粉 -->
            <ellipse cx="200" cy="120" rx="100" ry="10" fill="#fff7ed" />
            <!-- 配料点 -->
            <circle cx="170" cy="118" r="3" fill="#dc2626" opacity="0.7" />
            <circle cx="185" cy="115" r="2.5" fill="#16a34a" opacity="0.7" />
            <circle cx="200" cy="119" r="2" fill="#d97706" opacity="0.7" />
            <circle cx="215" cy="116" r="3" fill="#dc2626" opacity="0.6" />
            <circle cx="230" cy="118" r="2.5" fill="#16a34a" opacity="0.7" />
            <!-- 筷子 -->
            <line x1="260" y1="90" x2="180" y2="110" stroke="#78350f" stroke-width="3" stroke-linecap="round" />
            <line x1="270" y1="100" x2="190" y2="120" stroke="#78350f" stroke-width="3" stroke-linecap="round" />
            <!-- 文字 -->
            <text x="200" y="152" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">柳州·一碗粉</text>
          </svg>
        </div>

        <!-- 美食时间线：上行食物名，下行圆点+箭头 -->
        <div class="food-timeline-wrapper">
          <div class="food-timeline-box">
            <!-- 上行：食物名称 -->
            <div class="tl-names-row">
              <div v-for="item in foodTimeline" :key="item.name" class="tl-name-col">
                <span class="tl-food-text">{{ item.name }}</span>
                <span class="tl-food-cat">{{ item.cat }}</span>
              </div>
            </div>
            <!-- 下行：连线 + 圆点 + 箭头，列宽与上行对齐 -->
            <div class="tl-track-row">
              <div class="tl-line-bg" />
              <div class="tl-dots-row">
                <div v-for="(item, i) in foodTimeline" :key="'dot-' + item.name" class="tl-dot-col">
                  <div class="tl-dot" />
                  <div v-if="i < foodTimeline.length - 1" class="tl-arrow-seg">
                    <div class="tl-arrow-line" />
                    <div class="tl-arrow-head" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <CardModal v-model="showModal" :gradient="currentFood.gradient" :title="currentFood.title" :desc="currentFood.desc" :detail="currentFood.detail" :tag="currentFood.tag" :rating="currentFood.rating" />
    <el-backtop :right="24" :bottom="40" />

    <!-- ===== 图片预览弹窗 ===== -->
    <Teleport to="body">
      <transition name="fade">
        <div v-if="showPreview" class="img-preview-overlay" @click.self="closePreview">
          <button class="img-preview-close" @click="closePreview" aria-label="关闭">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <img :src="previewImage" alt="预览" class="img-preview-content" />
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<style scoped>
/* ===== 必吃榜单卡片 ===== */
.must-card {
  position: relative; height: 300px; border-radius: 20px; overflow: hidden;
  transition: transform 0.35s, box-shadow 0.35s;
}
.must-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,0.25); }
.must-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.7) 0%, transparent 50%);
  pointer-events: none;
}
.must-tag {
  position: absolute; top: 16px; left: 16px; z-index: 2;
  padding: 4px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; color: #fff;
  background: linear-gradient(135deg, #0284c7, #0ea5e9);
}
.must-content {
  position: absolute; bottom: 0; left: 0; right: 0; z-index: 2; padding: 24px;
}
.must-title { font-size: 22px; font-weight: 800; color: #fff; margin-bottom: 4px; }
.must-desc { font-size: 14px; color: rgba(255,255,255,0.85); }

/* ===== 甜品小吃卡片 ===== */
.snack-card {
  background: #fff; border-radius: 16px; overflow: hidden;
  border: 1px solid #e2e8f0; transition: all 0.3s;
}
.snack-card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); border-color: #7dd3fc; }
.snack-img { aspect-ratio: 1; overflow: hidden; }
.snack-img img { transition: transform 0.4s; }
.snack-card:hover .snack-img img { transform: scale(1.05); }
.snack-info { padding: 14px 16px; }
.snack-name { font-size: 15px; font-weight: 700; color: #1e293b; margin-bottom: 2px; }
.snack-desc { font-size: 12px; color: #64748b; }

/* ===== 地图卡片 ===== */
.map-card { background: #fff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; transition: all 0.3s; }
.map-card:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.06); }
.map-img { height: 280px; background: #f8fafc; display: flex; align-items: center; justify-content: center; padding: 16px; }
.map-img img { max-height: 100%; max-width: 100%; }
.map-body { padding: 16px 20px 20px; }
.map-title { font-size: 18px; font-weight: 700; color: #0c4a6e; margin-bottom: 6px; }
.map-desc { font-size: 13px; color: #64748b; line-height: 1.6; }

/* ===== 图片预览弹窗 ===== */
.img-preview-overlay {
  position: fixed; inset: 0; z-index: 99999;
  background: rgba(0,0,0,0.85); backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center;
  padding: 40px;
}
.img-preview-close {
  position: absolute; top: 20px; right: 20px; z-index: 2;
  width: 44px; height: 44px; border-radius: 50%; border: none;
  background: rgba(255,255,255,0.12); backdrop-filter: blur(4px);
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  transition: background 0.2s;
}
.img-preview-close:hover { background: rgba(255,255,255,0.22); }
.img-preview-content {
  max-width: 90vw; max-height: 85vh; border-radius: 12px;
  box-shadow: 0 24px 64px rgba(0,0,0,0.4); object-fit: contain;
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* ===== 大碗蒸汽动画 ===== */
.steam-bowl-svg { width: 100%; max-width: 360px; height: auto; }

/* 蒸汽上升+消散 */
.steam { animation: steamRise 2.8s ease-out infinite; }
.steam-1 { animation-delay: 0s; }
.steam-2 { animation-delay: 0.9s; }
.steam-3 { animation-delay: 1.8s; }
@keyframes steamRise {
  0%   { opacity: 0; stroke-dashoffset: 50; stroke-dasharray: 50; }
  30%  { opacity: 0.5; }
  60%  { opacity: 0.3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dashoffset: 0; }
}

/* ===== 美食时间线(单行) ===== */
.food-timeline-wrapper {
  overflow-x: auto; padding-bottom: 8px;
  scrollbar-width: thin; scrollbar-color: #fde68a transparent;
}
.food-timeline-wrapper::-webkit-scrollbar { height: 4px; }
.food-timeline-wrapper::-webkit-scrollbar-thumb { background: #fde68a; border-radius: 4px; }

.food-timeline-box {
  min-width: max-content; padding: 20px 24px 30px;
  display: flex; flex-direction: column; align-items: center; gap: 18px;
}

/* 上行：食物名称 */
.tl-names-row {
  display: flex; align-items: flex-end; gap: 60px;
}
.tl-name-col {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  width: 90px; text-align: center;
}

.tl-food-text {
  font-size: 16px; font-weight: 800; color: #78350f; white-space: nowrap;
}
.tl-food-cat {
  font-size: 11px; color: #b45309; background: #fef3c7;
  padding: 2px 10px; border-radius: 12px; font-weight: 600; white-space: nowrap;
}

/* 下行：连线 + 圆点 + 箭头，列宽与上行对齐 */
.tl-track-row {
  position: relative; width: 100%;
}
.tl-line-bg {
  position: absolute; top: 50%; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, #fde68a, #fbbf24, #f59e0b, #fbbf24, #fde68a);
  border-radius: 2px; transform: translateY(-50%);
}

.tl-dots-row {
  display: flex; align-items: center; justify-content: center;
  gap: 60px; position: relative; z-index: 1;
}

.tl-dot-col {
  width: 90px; display: flex; align-items: center; justify-content: center;
  position: relative;
}

.tl-dot {
  width: 16px; height: 16px; border-radius: 50%; flex-shrink: 0;
  background: #f59e0b; border: 3px solid #fef3c7;
  box-shadow: 0 0 0 4px rgba(245,158,11,0.2), 0 2px 8px rgba(245,158,11,0.3);
  transition: transform 0.3s, box-shadow 0.3s;
}
.tl-dot:hover {
  transform: scale(1.4);
  box-shadow: 0 0 0 6px rgba(245,158,11,0.3), 0 4px 16px rgba(245,158,11,0.4);
}

.tl-arrow-seg {
  position: absolute; left: calc(100% + 4px); top: 50%; transform: translateY(-50%);
  width: 52px; display: flex; align-items: center;
}
.tl-arrow-line {
  flex: 1; height: 2px; background: #fbbf24;
}
.tl-arrow-head {
  width: 0; height: 0;
  border-top: 7px solid transparent;
  border-bottom: 7px solid transparent;
  border-left: 10px solid #f59e0b;
}
</style>
