<script setup>
import { ref } from 'vue'
import CardModal from '@/components/CardModal.vue'

/* ===== 城市名片数据 ===== */
const cityCards = [
  {
    gradient: 'linear-gradient(135deg, #0c4a6e, #0284c7)',
    title: '紫荆花城',
    desc: '28万株紫荆花遍布全城，每年3-4月粉色花海如梦，柳州马拉松串联花城最美路线',
    icon: 'flower',
  },
  {
    gradient: 'linear-gradient(135deg, #075985, #06b6d4)',
    title: '山水龙城',
    desc: '喀斯特地貌与柳江交融，城中有山、山中有城，百里柳江串起5座公园',
    icon: 'mountain',
  },
  {
    gradient: 'linear-gradient(135deg, #0e7490, #67e8f9)',
    title: '工业重镇',
    desc: '广西工业龙头，五菱汽车、柳工机械名扬海内外，工业博物馆见证百年辉煌',
    icon: 'gear',
  },
  {
    gradient: 'linear-gradient(135deg, #0891b2, #67e8f9)',
    title: '宜居之都',
    desc: '连续多年入选中国宜居城市，慢节奏、低房价、满城烟火气',
    icon: 'home',
  },
]

/* ===== 四季数据 ===== */
const seasons = [
  {
    gradient: 'linear-gradient(135deg, #164e63, #06b6d4)',
    tag: '3-4月',
    title: '春·紫荆花季',
    desc: '全城粉白花海，最佳观赏点环江滨水大道',
    detail: '每年3月中旬至4月为柳州紫荆花盛花期。沿江两岸数万株洋紫荆齐放，形成20多公里的粉紫色花海长廊，花瓣随风飘落如雨，与碧绿柳江、青翠山峦交相辉映。最佳观赏路线从环江滨水大道至凤凰岭大桥，沿途设有多个观景平台。柳州每年举办紫荆花马拉松等主题活动，将花海与城市地标串联，吸引全国跑者前来体验。',
    rating: 4.9,
  },
  {
    gradient: 'linear-gradient(135deg, #2563eb, #60a5fa)',
    tag: '6-8月',
    title: '夏·避暑胜地',
    desc: '龙潭公园天然空调，融水贝江漂流清凉一夏',
    detail: '龙潭公园是柳州城中天然喀斯特园林，核心景区以龙潭为中心，碧水清澈见底，四周奇峰环抱如天然屏风。园内植被茂密，古树参天，夏季温度恒定在25℃左右。融水贝江漂流全程约2小时穿越原始森林峡谷，江水碧绿如翡翠，两岸原始森林覆盖率极高，盛夏气温比市区低5-8℃，沿途设有苗族旅游村寨，可体验苗家迎宾酒、芦笙舞等少数民族风情。',
    rating: 4.8,
  },
  {
    gradient: 'linear-gradient(135deg, #155e75, #0891b2)',
    tag: '10-11月',
    title: '秋·古镇秋色',
    desc: '窑埠古镇秋意浓，青砖黛瓦与红叶交织',
    detail: '窑埠古镇历史悠久，可追溯至西汉元鼎六年，是柳州现存最古老的商埠之一。古镇建筑采用明清及民国岭南民居风格，保留骑楼符号。秋日漫步石板街巷，青砖黛瓦在暖阳下散发古朴韵味，沿街分布着非遗文化展馆、侗族大歌表演、螺蛳粉非遗体验馆等。红叶点缀其间，与古建筑相得益彰。夜幕降临后红灯笼亮起，古镇瞬间化身为柳州最美夜景打卡地。',
    rating: 4.7,
  },
  {
    gradient: 'linear-gradient(135deg, #083344, #0ea5e9)',
    tag: '12-2月',
    title: '冬·温泉养生',
    desc: '象州温泉热气蒸腾，冬日里最温暖的享受',
    detail: '象州温泉距柳州市区约1小时车程，是广西著名的温泉疗养胜地。温泉水温常年保持在60℃左右，富含偏硅酸、氟、氡等多种对人体有益的矿物质和微量元素。冬日里热气蒸腾，在青山环抱中泡温泉，既可驱寒养生，又能欣赏云雾缭绕的山间美景。温泉度假区内建有各类特色汤池、水疗中心和休闲住宿设施，是冬季家庭出游的理想目的地。',
    rating: 4.6,
  },
]

/* ===== 交通数据 ===== */
const transports = [
  {
    title: '高铁出行',
    desc: '柳州站是西南地区重要铁路枢纽，高铁直达北京、上海、广州、深圳、成都、重庆等全国各大城市，最快3小时可达广州。',
    icon: 'train',
  },
  {
    title: '水上公交',
    desc: '柳州独有的水上公交系统，仅需3元即可沿柳江游览城市风光，途经文惠桥、蟠龙山瀑布群等多个地标景点。',
    icon: 'ship',
  },
  {
    title: '自驾畅行',
    desc: '泉南高速、汕昆高速、三北高速等多条高速交汇，高速公路网四通八达，从周边城市自驾前往柳州极为便捷。',
    icon: 'car',
  },
]

/* ===== 风光墙数据 ===== */
const sceneries = [
  { gradient: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', label: '柳江全景' },
  { gradient: 'linear-gradient(135deg, #075985, #0284c7)', label: '文慧桥' },
  { gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)', label: '龙潭公园' },
  { gradient: 'linear-gradient(135deg, #155e75, #0891b2)', label: '工业博物馆' },
]

/* ===== Modal 控制 ===== */
const modalVisible = ref(false)
const currentSeason = ref(null)

function openModal(item) {
  currentSeason.value = item
  modalVisible.value = true
}

/* ===== 底部 CTA: 城市探索卡片 ===== */
const cityRouteCards = [
  {
    emoji: '🌸', title: '紫荆花季', desc: '28万株紫荆齐放，全城粉色花海',
    tag: '3-4月限定', gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    link: null, steps: ['环江滨水大道赏花', '凤凰岭大桥打卡', '紫荆花马拉松', '窑埠古镇花海', '马鞍山俯瞰粉色龙城'],
  },
  {
    emoji: '🏭', title: '工业记忆', desc: '百年工业重镇，见证柳州制造',
    tag: '历史', gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    link: null, steps: ['柳州工业博物馆', '五菱汽车参观', '柳工机械展示', '百年工业历程展', '文创区工业艺术'],
  },
  {
    emoji: '🏞️', title: '山水龙城', desc: '城中有山、山中有城',
    tag: '必游', gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    link: '/landscapes', steps: ['龙潭公园漫步', '马鞍山登顶', '百里柳江夜游', '蟠龙山瀑布群', '窑埠古镇夜景'],
  },
]

function scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }
</script>

<template>
  <div class="pt-14 md:pt-16">
    <!-- ==================== 顶部 Banner ==================== -->
    <section class="relative overflow-hidden bg-gradient-to-br from-cyan-400 via-sky-400 to-blue-500">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20 text-center text-white">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">魅力柳州</h1>
        <p class="text-lg md:text-xl text-cyan-50/90 max-w-xl mx-auto">山水工业城，宜居宜业宜游</p>
      </div>
      <!-- 装饰波浪 -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" class="w-full h-10 md:h-14">
          <path d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z" fill="#f8fafc" />
        </svg>
      </div>
    </section>

    <!-- ==================== 城市名片区 ==================== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">城市名片</h2>
        <p class="text-gray-500 mt-2 text-sm md:text-base">一座来了就不想走的城市</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="card in cityCards"
          :key="card.title"
          class="city-card"
          :style="{ background: card.gradient }"
        >
          <div class="card-icon">
            <!-- 花 icon -->
            <svg v-if="card.icon === 'flower'" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
            <!-- 山 icon -->
            <svg v-else-if="card.icon === 'mountain'" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m8 17 4-10 4 10"/>
              <path d="M3 21h18l-4-8H7l-4 8Z"/>
            </svg>
            <!-- 齿轮 icon -->
            <svg v-else-if="card.icon === 'gear'" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            <!-- 房子 icon -->
            <svg v-else-if="card.icon === 'home'" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9,22 9,12 15,12 15,22"/>
            </svg>
          </div>
          <div class="card-content">
            <h3 class="card-title">{{ card.title }}</h3>
            <p class="card-desc">{{ card.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 四季柳州区 ==================== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">四季柳州</h2>
        <p class="text-gray-500 mt-2 text-sm md:text-base">一城四季，各有千秋</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div
          v-for="s in seasons"
          :key="s.title"
          class="season-card"
          :style="{ background: s.gradient }"
          @click="openModal(s)"
        >
          <span class="season-tag">{{ s.tag }}</span>
          <div class="season-body">
            <h3 class="season-title">{{ s.title }}</h3>
            <p class="season-desc">{{ s.desc }}</p>
          </div>
          <a href="#" class="season-more" @click.prevent>
            了解更多
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg>
          </a>
        </div>
      </div>

      <CardModal v-model="modalVisible" v-bind="currentSeason || {}" />
    </section>

    <!-- ==================== 交通指南区 ==================== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">交通指南</h2>
        <p class="text-gray-500 mt-2 text-sm md:text-base">四通八达，畅行柳州</p>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div v-for="t in transports" :key="t.title" class="flex gap-4 items-start">
            <div class="transport-icon shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-50 text-cyan-500">
              <!-- 高铁 -->
              <svg v-if="t.icon === 'train'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="4" y="3" width="16" height="16" rx="2"/>
                <path d="M4 11h16M8 5v2M16 5v2M10 22l-2-6M14 22l2-6"/>
                <circle cx="8" cy="15" r="1.5"/><circle cx="16" cy="15" r="1.5"/>
              </svg>
              <!-- 船 -->
              <svg v-else-if="t.icon === 'ship'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 21c.6.5 1.2 1 2.5 1 2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 1.9-.5 2.5-1"/>
                <path d="M5 18 3 8l4-3h10l4 3-2 10"/>
                <path d="M3 8h18"/>
              </svg>
              <!-- 汽车 -->
              <svg v-else-if="t.icon === 'car'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10,9 9,9 8,9"/>
              </svg>
            </div>
            <div>
              <h3 class="font-bold text-gray-800 text-lg mb-1">{{ t.title }}</h3>
              <p class="text-gray-500 text-sm leading-relaxed">{{ t.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 城市风光墙 ==================== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">城市风光</h2>
        <p class="text-gray-500 mt-2 text-sm md:text-base">百里柳江，百里画廊</p>
      </div>

      <div class="grid grid-cols-2 gap-4 md:gap-5">
        <div
          v-for="sc in sceneries"
          :key="sc.label"
          class="scenery-block"
          :style="{ background: sc.gradient }"
        >
          <span class="scenery-label">{{ sc.label }}</span>
        </div>
      </div>
    </section>

    <!-- ==================== 底部 CTA: 城市探索动画 ==================== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
      <div class="rounded-3xl p-8 md:p-14 bg-gradient-to-br from-sky-50 via-white to-blue-50 border border-sky-100 shadow-lg shadow-sky-100/50">

        <div class="text-center mb-10">
          <h2 class="text-2xl md:text-4xl font-extrabold text-slate-800 mb-3">
            欢迎来到柳州
          </h2>
          <p class="text-slate-500 max-w-lg mx-auto text-base">
            山水与工业共生,宜居与宜游并存
          </p>
        </div>

        <!-- SVG 城市路线动画 -->
        <div class="flex justify-center mb-12 overflow-hidden">
          <svg class="river-svg" viewBox="0 0 720 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path class="river-path" d="M10 50 C80 10, 150 90, 230 50 C310 10, 370 90, 450 50 C530 10, 590 90, 710 50" stroke="#7dd3fc" stroke-width="3" fill="none" stroke-linecap="round" />
            <path class="river-glow" d="M10 50 C80 10, 150 90, 230 50 C310 10, 370 90, 450 50 C530 10, 590 90, 710 50" stroke="#0ea5e9" stroke-width="2" fill="none" stroke-linecap="round" />
            <circle class="boat-dot boat-1" cx="0" cy="50" r="6" fill="#0ea5e9" opacity="0.8" />
            <circle class="boat-dot boat-2" cx="0" cy="50" r="5" fill="#38bdf8" opacity="0.6" />
            <circle class="boat-dot boat-3" cx="0" cy="50" r="4" fill="#7dd3fc" opacity="0.5" />
            <circle cx="130" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="130" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">紫荆花城</text>
            <circle cx="330" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="330" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">工业博物馆</text>
            <circle cx="530" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="530" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">龙潭公园</text>
          </svg>
        </div>

        <!-- 3列城市探索卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(card, ci) in cityRouteCards"
            :key="card.title"
            class="animate__animated animate__fadeInUp route-card-new"
            :style="{ animationDelay: ci * 0.2 + 's' }"
            @click="card.link ? $router.push(card.link) : scrollTop()"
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
            <div class="route-action">前往探索 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
          </div>
        </div>

      </div>
    </section>

    <!-- 回到顶部 -->
    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* ===== 城市名片卡片 ===== */
.city-card {
  position: relative;
  height: 220px;
  border-radius: 16px;
  padding: 24px 20px 20px;
  color: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: box-shadow 0.35s ease, transform 0.3s ease;
}
.city-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 40%, rgba(0,0,0,0.05) 100%);
  pointer-events: none;
}
.city-card:hover {
  box-shadow: 0 12px 32px rgba(0,0,0,0.18);
  transform: translateY(-4px);
}
.card-icon {
  position: relative;
  z-index: 2;
  opacity: 0.8;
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
  color: rgba(255,255,255,0.82);
  line-height: 1.55;
}

/* ===== 四季卡片 ===== */
.season-card {
  position: relative;
  height: 220px;
  border-radius: 16px;
  padding: 24px 20px 20px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow 0.35s ease, transform 0.3s ease;
}
.season-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 50%, rgba(0,0,0,0.1) 100%);
  pointer-events: none;
}
.season-card:hover {
  box-shadow: 0 12px 32px rgba(0,0,0,0.2);
  transform: translateY(-3px);
}
.season-tag {
  position: relative;
  z-index: 2;
  align-self: flex-start;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #0284c7, #0ea5e9);
}
.season-body {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.season-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 4px;
}
.season-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.85);
  line-height: 1.55;
}
.season-more {
  position: relative;
  z-index: 2;
  align-self: flex-end;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: rgba(255,255,255,0.75);
  text-decoration: none;
  transition: all 0.25s;
}
.season-more:hover {
  color: #fff;
  gap: 8px;
}
.season-more:hover svg {
  transform: translateX(2px);
}

/* ===== 交通图标容器 ===== */
.transport-icon svg {
  flex-shrink: 0;
}

/* ===== 风光墙 ===== */
.scenery-block {
  position: relative;
  height: 180px;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}
.scenery-block::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.45) 0%, transparent 50%);
  pointer-events: none;
}
.scenery-block:hover {
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  transform: scale(1.02);
}
.scenery-label {
  position: absolute;
  left: 16px;
  bottom: 14px;
  z-index: 2;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  color: #fff;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(4px);
}

@media (max-width: 639px) {
  .city-card { height: 200px; }
  .season-card { height: 200px; }
  .scenery-block { height: 150px; }
}

/* ===== SVG 动画 + CTA 卡片 ===== */
.river-svg { width: 100%; max-width: 680px; height: auto; }
.river-path { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: drawRiver 3s ease-in-out forwards; }
.river-glow { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: drawRiver 3s ease-in-out 0.3s forwards; filter: blur(1px); }
@keyframes drawRiver { to { stroke-dashoffset: 0; } }
.boat-dot { animation: boatFloat 5s ease-in-out infinite; } .boat-1 { animation-delay: 0s; } .boat-2 { animation-delay: 1.5s; } .boat-3 { animation-delay: 3s; }
@keyframes boatFloat {
  0% { transform: translate(0px,0px); opacity:.3; } 25% { transform: translate(180px,-20px); opacity:1; }
  50% { transform: translate(360px,5px); opacity:1; } 75% { transform: translate(540px,-15px); opacity:.8; }
  100% { transform: translate(720px,0px); opacity:.2; }
}
.route-card-new { background:#fff; border:1px solid #e0f2fe; border-radius:20px; padding:28px 24px 24px; cursor:pointer; transition:all .35s; box-shadow:0 2px 12px rgba(14,165,233,.06); display:flex; flex-direction:column; min-height:320px; }
.route-card-new:hover { transform:translateY(-6px); box-shadow:0 12px 32px rgba(14,165,233,.15); border-color:#7dd3fc; }
.route-num { width:44px; height:44px; border-radius:14px; color:#fff; font-size:22px; font-weight:800; display:flex; align-items:center; justify-content:center; margin-bottom:16px; }
.route-header { margin-bottom:18px; } .route-badge { display:inline-block; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:700; color:#0284c7; background:#e0f2fe; margin-bottom:8px; }
.route-name { font-size:19px; font-weight:800; color:#0c4a6e; margin-bottom:4px; } .route-sub { font-size:13px; color:#64748b; line-height:1.5; }
.route-steps-preview { flex:1; display:flex; flex-direction:column; gap:10px; margin-bottom:18px; }
.step-dot-row { display:flex; align-items:center; gap:10px; } .step-dot-mini { width:8px; height:8px; border-radius:50%; background:#7dd3fc; flex-shrink:0; }
.step-text-mini { font-size:12px; color:#64748b; line-height:1.3; }
.route-action { display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:700; color:#0ea5e9; padding-top:14px; border-top:1px solid #e0f2fe; transition:gap .3s; }
.route-card-new:hover .route-action { gap:10px; color:#0284c7; }
</style>
