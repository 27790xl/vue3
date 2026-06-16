<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const name = ref('')
const email = ref('')
const message = ref('')

const submitting = ref(false)

/* ===== 项目时间线 ===== */
const timeline = [
  {
    time: '2024 Q3',
    title: '项目立项',
    desc: '确定以"遇见柳州"为品牌,聚焦柳州城市探索主题',
    color: '#0891b2',
  },
  {
    time: '2024 Q4',
    title: '首页 V1 上线',
    desc: '完成首页拼装:轮播、搜索、美食、体验、路线、评价八大模块',
    color: '#7c3aed',
  },
  {
    time: '2025 Q1',
    title: '五大主题页',
    desc: '并行建设柳江、美食、文化、城市、关于页面,导航三栏布局',
    color: '#ea580c',
  },
  {
    time: '2025 Q2',
    title: '组件化重构',
    desc: '数据统计、轮播图等模块拆分为独立组件,样式风格统一',
    color: '#059669',
  },
  {
    time: '2025 Q3',
    title: '搜索功能',
    desc: '集成 Fuse.js 模糊搜索,支持拼音匹配,接入全站内容数据',
    color: '#db2777',
  },
  {
    time: '2025 Q4',
    title: '打磨与发布',
    desc: '全站 CTA、滚动出现、404 页、回到顶部等收尾优化',
    color: '#0ea5e9',
  },
]

/* ===== 资料源 ===== */
const sources = [
  { name: '柳州市政府门户网站', desc: '官方权威数据 · GDP、人口、产业', icon: '🏛️' },
  { name: '百度百科', desc: '景点基础信息', icon: '📖' },
  { name: '携程攻略', desc: '实用行程参考', icon: '✈️' },
  { name: '柳州文旅局', desc: '节庆、活动、文化', icon: '🎭' },
  { name: '程阳八寨官网', desc: '侗族文化深度资料', icon: '🏯' },
  { name: '本地人推荐', desc: '美食、街区、体验', icon: '🍜' },
]

function handleSubmit() {
  if (!name.value.trim() || !message.value.trim()) {
    ElMessage.warning('请填写姓名和留言内容')
    return
  }

  submitting.value = true
  // 模拟提交,实际可对接后端 / 腾讯问卷 / 邮件
  setTimeout(() => {
    const records = JSON.parse(localStorage.getItem('feedback_records') || '[]')
    records.push({
      name: name.value,
      email: email.value,
      message: message.value,
      time: new Date().toISOString(),
    })
    localStorage.setItem('feedback_records', JSON.stringify(records))

    ElMessage.success('已收到您的反馈,谢谢!')
    name.value = ''
    email.value = ''
    message.value = ''
    submitting.value = false
  }, 600)
}

function scrollToForm() {
  const el = document.querySelector('form')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

import { useRouter } from 'vue-router'
const router = useRouter()

/* ===== 底部 CTA: 社区互动卡片 ===== */
const aboutRouteCards = [
  {
    emoji: '💡', title: '贡献内容', desc: '推荐你心中的柳州好去处',
    tag: '共创', gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    action: scrollToForm,
    steps: ['推荐隐秘美食小店', '补充景点实用信息', '上传打卡照片', '分享节庆活动', '成为内容贡献者'],
  },
  {
    emoji: '💬', title: '反馈建议', desc: '发现错误或有不合理之处?',
    tag: '互动', gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    action: scrollToForm,
    steps: ['信息纠错反馈', '链接失效报告', '体验优化建议', '功能需求提交', '1-3日内回复'],
  },
  {
    emoji: '🚀', title: '立即探索', desc: '开启你的柳州发现之旅',
    tag: '出发', gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    action: () => router.push('/landscapes'),
    steps: ['打开首页探索', '浏览柳江画卷', '品味柳州美食', '体验千年文化', '感受魅力柳州'],
  },
]
</script>

<template>
  <div class="min-h-screen pt-14 md:pt-16">
    <!-- 顶部 Banner -->
    <section class="bg-gradient-to-br from-slate-800 via-blue-900 to-slate-900 text-white">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">关于遇见柳州</h1>
        <p class="text-lg md:text-xl text-blue-200 mb-8">探索柳州,这里开始</p>
        <div class="flex flex-wrap gap-3">
          <span class="px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/10 hover:bg-white/20 transition-colors cursor-pointer">旅行</span>
          <span class="px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/10 hover:bg-white/20 transition-colors cursor-pointer">文化</span>
          <span class="px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/10 hover:bg-white/20 transition-colors cursor-pointer">美食</span>
          <span class="px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/10 hover:bg-white/20 transition-colors cursor-pointer">自然</span>
        </div>
      </div>
    </section>

    <!-- 项目介绍区 -->
    <section class="bg-white">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">关于我们</h2>
        <p class="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
          遇见柳州是一个专注于柳州城市探索的旅行平台,致力于发现和分享柳州的山水之美、人文之韵、美食之魂。从百里柳江到龙潭公园,从紫荆花海到螺蛳粉香,我们用脚步丈量龙城的每一个角落。
        </p>
      </div>
    </section>

    <!-- 技术栈区 -->
    <section class="bg-gray-50">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div class="text-center mb-10">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-3">技术栈</h2>
          <p class="text-gray-500">现代化前端工程实践</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="h-[180px] rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
            <p class="text-white text-xl font-bold tracking-wide">前端框架 Vue 3 + Vite</p>
          </div>
          <div class="h-[180px] rounded-2xl bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
            <p class="text-white text-xl font-bold tracking-wide">UI 风格 Tailwind + Element Plus</p>
          </div>
          <div class="h-[180px] rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
            <p class="text-white text-xl font-bold tracking-wide">构建工具 pnpm + Git</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 项目时间线 -->
    <section class="bg-white">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-3">项目时间线</h2>
          <p class="text-gray-500">遇见柳州 · 持续迭代中</p>
        </div>

        <div class="relative max-w-3xl mx-auto">
          <!-- 中线 -->
          <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-200 via-purple-200 to-pink-200" />

          <div
            v-for="(item, i) in timeline"
            :key="item.time"
            class="tl-item"
            :class="i % 2 === 0 ? 'md:pr-[calc(50%+24px)] md:text-right' : 'md:pl-[calc(50%+24px)]'"
          >
            <!-- 圆点 -->
            <div
              class="tl-dot absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-white shadow-md"
              :style="{ background: item.color }"
            />

            <div class="tl-card ml-12 md:ml-0">
              <span
                class="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-2"
                :style="{ background: item.color }"
              >{{ item.time }}</span>
              <h3 class="text-lg font-bold text-gray-800 mb-1">{{ item.title }}</h3>
              <p class="text-sm text-gray-500 leading-relaxed">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 贡献指南 -->
    <section class="bg-gray-50">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white rounded-2xl p-8 border border-gray-100">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">贡献内容</h3>
            <p class="text-gray-600 leading-relaxed mb-4">
              欢迎推荐你心中的柳州好去处 —— 一处隐秘的螺蛳粉店、一条老街巷、一段非遗故事。
            </p>
            <ul class="space-y-2 text-sm text-gray-600">
              <li class="flex gap-2"><span class="text-cyan-500">✓</span> 景点信息补充</li>
              <li class="flex gap-2"><span class="text-cyan-500">✓</span> 美食探店推荐</li>
              <li class="flex gap-2"><span class="text-cyan-500">✓</span> 节庆活动信息</li>
            </ul>
          </div>

          <div class="bg-white rounded-2xl p-8 border border-gray-100">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">报告问题</h3>
            <p class="text-gray-600 leading-relaxed mb-4">
              发现错误或不合理之处?请通过下方表单告诉我们,通常 1-3 个工作日内会回复。
            </p>
            <ul class="space-y-2 text-sm text-gray-600">
              <li class="flex gap-2"><span class="text-purple-500">✓</span> 信息错误</li>
              <li class="flex gap-2"><span class="text-purple-500">✓</span> 链接失效</li>
              <li class="flex gap-2"><span class="text-purple-500">✓</span> 体验问题</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 数据来源 -->
    <section class="bg-white">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div class="text-center mb-10">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-3">数据来源</h2>
          <p class="text-gray-500">所有景点和美食信息来源于以下渠道</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div
            v-for="s in sources"
            :key="s.name"
            class="source-card"
          >
            <span class="source-icon">{{ s.icon }}</span>
            <h4 class="source-name">{{ s.name }}</h4>
            <p class="source-desc">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 联系反馈 -->
    <section class="bg-gray-50">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div class="max-w-xl mx-auto">
          <h2 class="text-3xl font-bold text-gray-900 mb-3 text-center">联系反馈</h2>
          <p class="text-gray-500 text-center mb-8 text-sm">您的每一条建议,我们都会认真阅读</p>
          <form class="space-y-5" @submit.prevent="handleSubmit">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">姓名 <span class="text-red-500">*</span></label>
              <input
                v-model="name"
                type="text"
                placeholder="请输入您的姓名"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-shadow text-gray-700 placeholder-gray-400"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">邮箱(选填)</label>
              <input
                v-model="email"
                type="email"
                placeholder="请输入您的邮箱"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-shadow text-gray-700 placeholder-gray-400"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">留言 <span class="text-red-500">*</span></label>
              <textarea
                v-model="message"
                rows="5"
                placeholder="请输入您的留言"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-shadow text-gray-700 placeholder-gray-400 resize-none"
              ></textarea>
            </div>
            <div>
              <button
                type="submit"
                :disabled="submitting"
                class="w-full py-3 bg-sky-400 hover:bg-sky-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors shadow-md hover:shadow-lg"
              >
                {{ submitting ? '提交中...' : '提交反馈' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>

    <!-- 底部 CTA: 社区互动动画 -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
      <div class="rounded-3xl p-8 md:p-14 bg-gradient-to-br from-sky-50 via-white to-blue-50 border border-sky-100 shadow-lg shadow-sky-100/50">

        <div class="text-center mb-10">
          <h2 class="text-2xl md:text-4xl font-extrabold text-slate-800 mb-3">
            一起来探索柳州吧!
          </h2>
          <p class="text-slate-500 max-w-lg mx-auto text-base">
            遇见柳州与你同行,发现龙城之美
          </p>
        </div>

        <!-- SVG 连接动画 -->
        <div class="flex justify-center mb-12 overflow-hidden">
          <svg class="river-svg" viewBox="0 0 720 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path class="river-path" d="M10 50 C80 10, 150 90, 230 50 C310 10, 370 90, 450 50 C530 10, 590 90, 710 50" stroke="#7dd3fc" stroke-width="3" fill="none" stroke-linecap="round" />
            <path class="river-glow" d="M10 50 C80 10, 150 90, 230 50 C310 10, 370 90, 450 50 C530 10, 590 90, 710 50" stroke="#0ea5e9" stroke-width="2" fill="none" stroke-linecap="round" />
            <circle class="boat-dot boat-1" cx="0" cy="50" r="6" fill="#0ea5e9" opacity="0.8" />
            <circle class="boat-dot boat-2" cx="0" cy="50" r="5" fill="#38bdf8" opacity="0.6" />
            <circle class="boat-dot boat-3" cx="0" cy="50" r="4" fill="#7dd3fc" opacity="0.5" />
            <circle cx="150" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="150" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">贡献</text>
            <circle cx="360" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="360" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">反馈</text>
            <circle cx="570" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="570" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">分享</text>
          </svg>
        </div>

        <!-- 3列社区卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(card, ci) in aboutRouteCards"
            :key="card.title"
            class="animate__animated animate__fadeInUp route-card-new"
            :style="{ animationDelay: ci * 0.2 + 's' }"
            @click="card.action()"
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
            <div class="route-action">前往 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
          </div>
        </div>

      </div>
    </section>

    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* ===== 时间线 ===== */
.tl-item {
  position: relative;
  padding: 16px 0;
}

.tl-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 20px;
  transition: transform 0.3s, box-shadow 0.3s;
}
.tl-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

/* ===== 数据来源卡 ===== */
.source-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 18px 12px;
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
}
.source-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.06);
  border-color: #cbd5e1;
}

.source-icon {
  display: block;
  font-size: 32px;
  margin-bottom: 8px;
}

.source-name {
  font-size: 13px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 2px;
}

.source-desc {
  font-size: 11px;
  color: #64748b;
  line-height: 1.4;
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
