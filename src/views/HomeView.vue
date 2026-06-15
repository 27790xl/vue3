<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

/* ===== 4 大主题入口(浅蓝统一) ===== */
const themes = [
  {
    title: '柳江画卷',
    desc: '百里柳江 · 山水城一体',
    gradient: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)',
    route: '/liujiang',
    icon: 'water',
  },
  {
    title: '美食天堂',
    desc: '螺蛳粉 · 酸嘢 · 油茶',
    gradient: 'linear-gradient(135deg, #075985 0%, #0284c7 50%, #38bdf8 100%)',
    route: '/food',
    icon: 'food',
  },
  {
    title: '文化柳州',
    desc: '多民族 · 千年非遗',
    gradient: 'linear-gradient(135deg, #155e75 0%, #0891b2 50%, #67e8f9 100%)',
    route: '/culture',
    icon: 'culture',
  },
  {
    title: '魅力城市',
    desc: '山水工业城 · 宜居之都',
    gradient: 'linear-gradient(135deg, #164e63 0%, #06b6d4 50%, #a5f3fc 100%)',
    route: '/city',
    icon: 'city',
  },
]

/* ===== 精选推荐(浅蓝深浅渐变) ===== */
const recommendations = [
  {
    gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    tag: '3-4月限定',
    title: '紫荆花季',
    desc: '28万株紫荆齐放，全城粉色花海',
    route: '/city',
  },
  {
    gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    tag: '夜景必玩',
    title: '柳江夜游',
    desc: '七彩瀑布群,夜游百里柳江',
    route: '/liujiang',
  },
  {
    gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    tag: '舌尖柳州',
    title: '一碗螺蛳粉',
    desc: '2021年第五批国家级非遗',
    route: '/food',
  },
  {
    gradient: 'linear-gradient(135deg, #155e75, #0891b2)',
    tag: '世界级非遗',
    title: '侗族大歌',
    desc: '2009年列入UNESCO代表作',
    route: '/culture',
  },
  {
    gradient: 'linear-gradient(135deg, #164e63, #22d3ee)',
    tag: '天然氧吧',
    title: '龙潭公园',
    desc: '544公顷喀斯特园林',
    route: '/liujiang',
  },
  {
    gradient: 'linear-gradient(135deg, #083344, #38bdf8)',
    tag: '古镇探秘',
    title: '窑埠古镇',
    desc: '西汉起源的岭南商埠',
    route: '/liujiang',
  },
]

/* ===== 速览数据(全部用浅蓝系) ===== */
const highlights = [
  { num: '3096.91', unit: '亿元', label: '2025 年 GDP', color: '#0e7490' },
  { num: '28', unit: '万株', label: '紫荆花', color: '#0ea5e9' },
  { num: '8.7', unit: '公里', label: '核心柳江段', color: '#06b6d4' },
  { num: '544', unit: '公顷', label: '龙潭公园', color: '#0891b2' },
]

/* ===== 相册墙(9 宫格统一浅蓝) ===== */
const gallery = [
  { gradient: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', label: '紫荆花海' },
  { gradient: 'linear-gradient(135deg, #075985, #38bdf8)', label: '柳江夜色' },
  { gradient: 'linear-gradient(135deg, #0e7490, #67e8f9)', label: '螺蛳飘香' },
  { gradient: 'linear-gradient(135deg, #155e75, #a5f3fc)', label: '鼓楼侗寨' },
  { gradient: 'linear-gradient(135deg, #164e63, #22d3ee)', label: '龙潭叠翠' },
  { gradient: 'linear-gradient(135deg, #0369a1, #bae6fd)', label: '窑埠古风' },
  { gradient: 'linear-gradient(135deg, #0891b2, #cffafe)', label: '工业记忆' },
  { gradient: 'linear-gradient(135deg, #0284c7, #e0f2fe)', label: '文庙春秋' },
  { gradient: 'linear-gradient(135deg, #06b6d4, #e0f7fa)', label: '芦笙苗舞' },
]

/* ===== 滚动出现动画 ===== */
const reveals = ref([])
let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})

function goTheme(route) {
  router.push(route)
}
</script>

<template>
  <div class="min-h-[calc(100vh-56px)] md:min-h-[calc(100vh-64px)]">
    <!-- ===== 1. Hero 区 ===== -->
    <section
      class="relative h-[calc(100vh-56px)] md:h-[calc(100vh-64px)]
             flex flex-col items-center justify-center text-center
             px-5 md:px-6 overflow-hidden"
      style="background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 30%, #0891b2 60%, #06b6d4 100%);"
    >
      <!-- 装饰圆 -->
      <div class="absolute top-[-100px] right-[-80px] w-96 h-96 rounded-full bg-white/8" />
      <div class="absolute bottom-[-60px] left-[-60px] w-72 h-72 rounded-full bg-white/6" />
      <div class="absolute top-1/3 left-1/4 w-32 h-32 rounded-full bg-white/8" />

      <!-- 装饰线条 -->
      <div class="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div class="absolute left-0 right-0 bottom-1/3 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div class="relative z-10 max-w-3xl">
        <span class="inline-block px-5 py-1.5 rounded-full text-sm font-medium
                     bg-white/15 text-cyan-50 backdrop-blur-sm border border-white/20 mb-6">
          龙城 · 柳州 · 山水中游
        </span>
        <h1 class="text-[40px] md:text-6xl lg:text-7xl font-extrabold text-white
                   tracking-tight leading-tight mb-4 md:mb-6 drop-shadow-lg">
          遇见<span class="text-cyan-300">柳州</span>
        </h1>
        <p class="text-base md:text-xl lg:text-2xl text-cyan-50/90
                  max-w-[340px] md:max-w-xl mx-auto leading-relaxed mb-8 md:mb-10">
          山水工业城,宜居宜业宜游
        </p>
        <div class="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          <button
            @click="router.push('/landscapes')"
            class="px-8 py-3 md:px-10 md:py-4 rounded-full text-base md:text-lg font-bold
                   text-sky-700 shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
            style="background: linear-gradient(135deg, #fef3c7, #fde68a);"
          >
            开始探索
            <svg class="inline-block w-5 h-5 ml-1 -mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          <button
            @click="document.getElementById('themes').scrollIntoView({ behavior: 'smooth' })"
            class="px-8 py-3 md:px-10 md:py-4 rounded-full text-base md:text-lg font-bold
                   text-white border-2 border-white/30 hover:bg-white/10 transition-all"
          >
            4 大主题
          </button>
        </div>
      </div>

      <!-- 底部指示条 -->
      <div class="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div class="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
          <div class="w-1.5 h-3 bg-white/70 rounded-full animate-bounce" />
        </div>
      </div>
    </section>

    <!-- ===== 2. 四大主题入口 ===== -->
    <section id="themes" class="reveal max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">
      <div class="text-center mb-10 md:mb-14">
        <h2 class="text-2xl md:text-4xl font-bold text-slate-800 mb-3">四大主题</h2>
        <p class="text-slate-500 text-sm md:text-base">从山水到人文,从美食到城市,一键直达</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="theme in themes"
          :key="theme.title"
          class="theme-card group cursor-pointer"
          :style="{ background: theme.gradient }"
          @click="goTheme(theme.route)"
        >
          <div class="theme-overlay" />
          <div class="theme-icon">
            <!-- 水 -->
            <svg v-if="theme.icon === 'water'" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
            </svg>
            <!-- 食物 -->
            <svg v-else-if="theme.icon === 'food'" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 11h18M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/>
              <path d="M7 17v3M11 17v3M15 17v3M17 17v3"/>
            </svg>
            <!-- 文化 -->
            <svg v-else-if="theme.icon === 'culture'" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
            </svg>
            <!-- 城市 -->
            <svg v-else width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"/>
              <path d="M9 9h.01M9 12h.01M9 15h.01M9 18h.01"/>
            </svg>
          </div>
          <div class="theme-content">
            <h3 class="theme-title">{{ theme.title }}</h3>
            <p class="theme-desc">{{ theme.desc }}</p>
          </div>
          <div class="theme-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 3. 精选推荐(横向滚动) ===== -->
    <section class="reveal bg-slate-50 py-16 md:py-20">
      <div class="max-w-7xl mx-auto px-5 md:px-8">
        <div class="flex items-end justify-between mb-8 md:mb-10">
          <div>
            <h2 class="text-2xl md:text-4xl font-bold text-slate-800 mb-2">精选推荐</h2>
            <p class="text-slate-500 text-sm md:text-base">当季热门 · 不容错过</p>
          </div>
          <span class="text-cyan-600 text-sm font-medium hidden md:inline-block">→</span>
        </div>

        <div class="rec-scroll">
          <div
            v-for="rec in recommendations"
            :key="rec.title"
            class="rec-card"
            :style="{ background: rec.gradient }"
            @click="router.push(rec.route)"
          >
            <div class="rec-overlay" />
            <span class="rec-tag">{{ rec.tag }}</span>
            <div class="rec-content">
              <h3 class="rec-title">{{ rec.title }}</h3>
              <p class="rec-desc">{{ rec.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 4. 数据速览 ===== -->
    <section class="reveal max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">
      <div class="text-center mb-10 md:mb-14">
        <h2 class="text-2xl md:text-4xl font-bold text-slate-800 mb-3">数字柳州</h2>
        <p class="text-slate-500 text-sm md:text-base">用数据感知这座城市</p>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div
          v-for="h in highlights"
          :key="h.label"
          class="highlight-card"
        >
          <div class="hl-bar" :style="{ background: h.color }" />
          <div class="hl-body">
            <div class="hl-num-wrap">
              <span class="hl-num" :style="{ color: h.color }">{{ h.num }}</span>
              <span class="hl-unit">{{ h.unit }}</span>
            </div>
            <p class="hl-label">{{ h.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 5. 城市相册墙 ===== -->
    <section class="reveal bg-gradient-to-b from-white to-slate-50 py-16 md:py-20">
      <div class="max-w-7xl mx-auto px-5 md:px-8">
        <div class="text-center mb-10 md:mb-14">
          <h2 class="text-2xl md:text-4xl font-bold text-slate-800 mb-3">城市相册</h2>
          <p class="text-slate-500 text-sm md:text-base">九宫格里藏龙城</p>
        </div>

        <div class="grid grid-cols-3 gap-3 md:gap-4">
          <div
            v-for="(g, i) in gallery"
            :key="g.label"
            class="gallery-tile"
            :class="i === 0 ? 'col-span-2 row-span-2' : ''"
            :style="{ background: g.gradient }"
          >
            <div class="gallery-overlay" />
            <span class="gallery-label" :class="i === 0 ? 'gallery-label-lg' : ''">{{ g.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 6. CTA ===== -->
    <section class="reveal max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <div
        class="rounded-3xl p-10 md:p-20 text-center"
        style="background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 40%, #0ea5e9 100%);"
      >
        <h2 class="text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6">
          现在就出发
        </h2>
        <p class="text-cyan-50/90 text-base md:text-xl max-w-xl mx-auto mb-8 md:mb-10">
          探索柳州,就从点击这里开始
        </p>
        <button
          @click="router.push('/landscapes')"
          class="px-10 py-4 md:px-12 md:py-5 rounded-full text-lg font-bold
                 text-sky-700 shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
          style="background: linear-gradient(135deg, #fef3c7, #fde68a);"
        >
          进入柳州 →
        </button>
      </div>
    </section>

    <!-- 底部留白 -->
    <div class="pb-12"></div>

    <!-- 回到顶部 -->
    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* ===== 滚动出现 ===== */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}
.reveal.revealed {
  opacity: 1;
  transform: translateY(0);
}

/* ===== 主题入口卡片 ===== */
.theme-card {
  position: relative;
  height: 240px;
  border-radius: 18px;
  padding: 28px 24px 24px;
  color: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}
.theme-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22);
}

.theme-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0.35) 100%);
  pointer-events: none;
}

.theme-icon {
  position: relative;
  z-index: 2;
  width: 60px;
  height: 60px;
  border-radius: 14px;
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: auto;
}

.theme-content {
  position: relative;
  z-index: 2;
  margin-top: 24px;
}
.theme-title {
  font-size: 22px;
  font-weight: 800;
  margin-bottom: 4px;
}
.theme-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.85);
}

.theme-arrow {
  position: absolute;
  right: 20px;
  bottom: 20px;
  z-index: 2;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}
.theme-card:hover .theme-arrow {
  background: rgba(255,255,255,0.32);
  transform: translateX(4px);
}

/* ===== 推荐横向滚动 ===== */
.rec-scroll {
  display: flex;
  gap: 18px;
  overflow-x: auto;
  padding: 4px 4px 16px;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 transparent;
  scroll-snap-type: x mandatory;
}
.rec-scroll::-webkit-scrollbar { height: 6px; }
.rec-scroll::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 6px; }

.rec-card {
  position: relative;
  flex: 0 0 260px;
  height: 180px;
  border-radius: 16px;
  padding: 20px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  scroll-snap-align: start;
}
.rec-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0,0,0,0.2);
}
@media (min-width: 768px) { .rec-card { flex: 0 0 300px; height: 200px; } }

.rec-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.55) 0%, transparent 60%);
  pointer-events: none;
}

.rec-tag {
  position: relative;
  z-index: 2;
  align-self: flex-start;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  background: rgba(255,255,255,0.22);
  backdrop-filter: blur(4px);
}

.rec-content { position: relative; z-index: 2; }
.rec-title { font-size: 19px; font-weight: 800; margin-bottom: 4px; }
.rec-desc { font-size: 13px; color: rgba(255,255,255,0.85); line-height: 1.5; }

/* ===== 数据速览 ===== */
.highlight-card {
  background: #fff;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
}
.highlight-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(0,0,0,0.08);
}

.hl-bar { height: 4px; }

.hl-body { padding: 22px 18px; }

.hl-num-wrap {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-bottom: 6px;
}
.hl-num {
  font-size: 32px;
  font-weight: 800;
  font-family: 'Inter', system-ui, sans-serif;
  letter-spacing: -0.5px;
}
@media (min-width: 768px) { .hl-num { font-size: 38px; } }
.hl-unit { font-size: 14px; color: #64748b; font-weight: 600; }

.hl-label { font-size: 13px; color: #64748b; }

/* ===== 相册墙 ===== */
.gallery-tile {
  position: relative;
  aspect-ratio: 1;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s;
}
.gallery-tile:hover { transform: scale(1.02); }

.gallery-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 50%);
}

.gallery-label {
  position: absolute;
  left: 12px;
  bottom: 10px;
  z-index: 2;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  background: rgba(255,255,255,0.22);
  backdrop-filter: blur(4px);
}
.gallery-label-lg {
  left: 18px;
  bottom: 16px;
  font-size: 15px;
  padding: 6px 16px;
}

@media (max-width: 639px) {
  .theme-card { height: 200px; padding: 22px 18px 18px; }
  .theme-icon { width: 52px; height: 52px; }
  .theme-title { font-size: 19px; }
}
</style>
