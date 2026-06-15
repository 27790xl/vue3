<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
</script>

<template>
  <div class="min-h-screen">
    <!-- 顶部 Banner -->
    <section class="bg-gradient-to-br from-slate-800 via-blue-900 to-slate-900 text-white">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">关于遇见柳州</h1>
        <p class="text-lg md:text-xl text-blue-200 mb-8">探索柳州，从这里开始</p>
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
          遇见柳州是一个专注于柳州城市探索的旅行平台，致力于发现和分享柳州的山水之美、人文之韵、美食之魂。从百里柳江到龙潭公园，从紫荆花海到螺蛳粉香，我们用脚步丈量龙城的每一个角落。
        </p>
      </div>
    </section>

    <!-- 技术栈区 -->
    <section class="bg-gray-50">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- 前端框架 -->
          <div class="h-[180px] rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
            <p class="text-white text-xl font-bold tracking-wide">前端框架 Vue 3 + Vite</p>
          </div>
          <!-- UI 风格 -->
          <div class="h-[180px] rounded-2xl bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
            <p class="text-white text-xl font-bold tracking-wide">UI 风格 Tailwind CSS + Element Plus</p>
          </div>
          <!-- 构建工具 -->
          <div class="h-[180px] rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
            <p class="text-white text-xl font-bold tracking-wide">构建工具 pnpm + Vite + GitHub</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 数据来源区 -->
    <section class="bg-white">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div class="max-w-3xl mx-auto bg-blue-50 border border-blue-100 rounded-2xl px-8 py-10">
          <h3 class="text-xl font-bold text-gray-800 mb-4">数据来源</h3>
          <p class="text-gray-600 leading-relaxed">
            所有景点信息和美食数据来源于百度百科、携程攻略、柳州旅游官方及本地人推荐，力求真实可信。
          </p>
        </div>
      </div>
    </section>

    <!-- 联系反馈区 -->
    <section class="bg-gray-50">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div class="max-w-xl mx-auto">
          <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">联系反馈</h2>
          <form class="space-y-5" @submit.prevent>
            <div>
              <input
                v-model="name"
                type="text"
                placeholder="请输入您的姓名"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-shadow text-gray-700 placeholder-gray-400"
              />
            </div>
            <div>
              <input
                v-model="email"
                type="email"
                placeholder="请输入您的邮箱"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-shadow text-gray-700 placeholder-gray-400"
              />
            </div>
            <div>
              <textarea
                v-model="message"
                rows="4"
                placeholder="请输入您的留言"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-shadow text-gray-700 placeholder-gray-400 resize-none"
              ></textarea>
            </div>
            <div>
              <button
                type="submit"
                class="w-full py-3 bg-sky-400 hover:bg-sky-500 text-white font-semibold rounded-xl transition-colors shadow-md hover:shadow-lg"
              >
                提交反馈
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>

    <!-- 底部 CTA -->
    <section class="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-20 text-center">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">一起来探索柳州吧！</h2>
        <p class="text-blue-200 text-lg">遇见柳州与你同行，发现龙城之美</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 无需额外样式，全部使用 Tailwind CSS 类 */
</style>
