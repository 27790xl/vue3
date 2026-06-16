<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

import aboutBanner from '@/assets/images/about-banner.jpg'
import cityZiyanjing from '@/assets/images/city-ziyanjing.jpg'
import cityLongtan from '@/assets/images/city-longtan.jpg'
import cityYaopu from '@/assets/images/city-yaopu.jpg'
import cityMuseum from '@/assets/images/city-museum.jpg'
import cityNightview from '@/assets/images/city-nightview.jpg'

const router = useRouter()

/* ===== 网站包含的内容 ===== */
const sections = [
  {
    image: cityNightview,
    title: '柳江',
    path: '/liujiang',
    desc: '夜游、桥梁、江景，柳州的灵魂在柳江',
  },
  {
    image: cityZiyanjing,
    title: '美食',
    path: '/food',
    desc: '螺蛳粉只是开始，青云市场和五星街才是本地人的食堂',
  },
  {
    image: cityMuseum,
    title: '文化',
    path: '/culture',
    desc: '侗族大歌、苗族银饰、三月三，多民族文化在这交汇',
  },
  {
    image: cityLongtan,
    title: '魅力',
    path: '/city',
    desc: '四季怎么玩、怎么来、住哪里，实用攻略都在这',
  },
  {
    image: cityYaopu,
    title: '风光',
    path: '/landscapes',
    desc: '龙潭公园、马鞍山、窑埠古镇，柳州最好拍的地方',
  },
]

/* ===== 数据来源 ===== */
const sources = [
  { name: '柳州市政府门户网站', desc: 'GDP、人口等官方数据' },
  { name: '柳州文旅局', desc: '节庆活动、文化信息' },
  { name: '携程 / 马蜂窝', desc: '景点和行程参考' },
  { name: '本地人推荐', desc: '美食、街区、小众去处' },
]

/* ===== 反馈表单 ===== */
const name = ref('')
const email = ref('')
const message = ref('')
const submitting = ref(false)

function handleSubmit() {
  if (!name.value.trim() || !message.value.trim()) {
    ElMessage.warning('至少留个名字和内容吧')
    return
  }
  submitting.value = true
  setTimeout(() => {
    const records = JSON.parse(localStorage.getItem('feedback_records') || '[]')
    records.push({
      name: name.value,
      email: email.value,
      message: message.value,
      time: new Date().toISOString(),
    })
    localStorage.setItem('feedback_records', JSON.stringify(records))
    ElMessage.success('收到了，谢谢！')
    name.value = ''
    email.value = ''
    message.value = ''
    submitting.value = false
  }, 400)
}
</script>

<template>
  <div class="pt-14 md:pt-16">
    <!-- ===== Hero ===== -->
    <section class="relative h-[40vh] md:h-[50vh] overflow-hidden">
      <img :src="aboutBanner" alt="柳州" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div class="relative z-10 h-full flex flex-col justify-end max-w-7xl mx-auto px-5 md:px-8 pb-12 md:pb-16">
        <h1 class="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-3">关于本站</h1>
        <p class="text-base md:text-lg text-white/80 max-w-xl">
          一个柳州旅行信息整理站，不是官方，不是旅行社，就是帮你少踩坑。
        </p>
      </div>
    </section>

    <!-- ===== 这站是干嘛的 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
      <div class="max-w-3xl">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-6">这站是干嘛的</h2>
        <div class="space-y-4 text-slate-600 leading-relaxed text-[15px]">
          <p>
            去柳州玩之前搜攻略，发现信息特别散——小红书上是碎片化的打卡帖，携程上全是模板化的景点介绍，本地人知道的那些小店和冷门去处根本搜不到。
          </p>
          <p>
            所以就做了这个站，把柳州的吃喝玩乐信息整理到一起。每个板块都是按"来了之后怎么玩"的思路组织的，不是百科词条，是攻略。
          </p>
          <p>
            网站内容来自官方数据、旅行平台和本地人推荐，尽量做到准确，但难免有疏漏。发现错误或者有想补充的，页面底部有反馈入口。
          </p>
        </div>
      </div>
    </section>

    <!-- ===== 网站内容 ===== -->
    <section class="bg-slate-50 py-14 md:py-20">
      <div class="max-w-7xl mx-auto px-5 md:px-8">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-8">站内都有什么</h2>

        <div class="flex flex-col divide-y divide-slate-200">
          <div
            v-for="s in sections"
            :key="s.title"
            class="section-row"
            @click="router.push(s.path)"
          >
            <div class="section-img-wrap">
              <img :src="s.image" :alt="s.title" class="section-img" />
            </div>
            <div class="section-info">
              <h3 class="section-title">{{ s.title }}</h3>
              <p class="section-desc">{{ s.desc }}</p>
            </div>
            <svg class="section-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 数据来源 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
      <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">数据来源</h2>
      <p class="text-slate-500 text-sm mb-8">不是瞎编的，都有出处</p>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="s in sources" :key="s.name" class="source-card">
          <h4 class="source-name">{{ s.name }}</h4>
          <p class="source-desc">{{ s.desc }}</p>
        </div>
      </div>
    </section>

    <!-- ===== 反馈 ===== -->
    <section class="bg-slate-50 py-14 md:py-20">
      <div class="max-w-7xl mx-auto px-5 md:px-8">
        <div class="max-w-xl mx-auto">
          <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-2">反馈</h2>
          <p class="text-slate-500 text-sm mb-8">信息有误、想补充内容、或者就是想吐槽，都行</p>
          <form class="space-y-5" @submit.prevent="handleSubmit">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1.5">名字 <span class="text-red-500">*</span></label>
              <input
                v-model="name"
                type="text"
                placeholder="怎么称呼你"
                class="form-input"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1.5">邮箱（选填）</label>
              <input
                v-model="email"
                type="email"
                placeholder="想回复你的话留个邮箱"
                class="form-input"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1.5">内容 <span class="text-red-500">*</span></label>
              <textarea
                v-model="message"
                rows="5"
                placeholder="想说什么都行"
                class="form-input resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              :disabled="submitting"
              class="w-full py-3 bg-sky-500 hover:bg-sky-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors"
            >
              {{ submitting ? '发送中...' : '提交' }}
            </button>
          </form>
        </div>
      </div>
    </section>

    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* ===== 站内内容列表 ===== */
.section-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  cursor: pointer;
  transition: background 0.2s;
}
.section-row:hover {
  background: rgba(14, 165, 233, 0.04);
}
.section-row:first-child {
  padding-top: 0;
}

.section-img-wrap {
  flex: 0 0 64px;
  height: 64px;
  border-radius: 12px;
  overflow: hidden;
}
.section-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}
.section-row:hover .section-img {
  transform: scale(1.08);
}

.section-info {
  flex: 1;
  min-width: 0;
}
.section-title {
  font-size: 16px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 2px;
}
.section-desc {
  font-size: 13px;
  color: #64748b;
  line-height: 1.5;
}

.section-arrow {
  flex-shrink: 0;
  color: #cbd5e1;
  transition: color 0.2s, transform 0.2s;
}
.section-row:hover .section-arrow {
  color: #0ea5e9;
  transform: translateX(3px);
}

/* ===== 数据来源 ===== */
.source-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px 16px;
  transition: box-shadow 0.3s, transform 0.3s;
}
.source-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  transform: translateY(-2px);
}
.source-name {
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 4px;
}
.source-desc {
  font-size: 12px;
  color: #64748b;
  line-height: 1.5;
}

/* ===== 表单 ===== */
.form-input {
  width: 100%;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1.5px solid #e2e8f0;
  font-size: 14px;
  color: #1e293b;
  background: #fff;
  transition: border-color 0.2s, box-shadow 0.2s;
  outline: none;
}
.form-input::placeholder {
  color: #94a3b8;
}
.form-input:focus {
  border-color: #0ea5e9;
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.12);
}
</style>
