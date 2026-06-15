<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push('/landscapes')
}

function goBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/landscapes')
  }
}
</script>

<template>
  <div class="nf-page">
    <!-- 装饰圆 -->
    <div class="nf-circle nf-circle-1" />
    <div class="nf-circle nf-circle-2" />
    <div class="nf-circle nf-circle-3" />

    <div class="nf-content">
      <div class="nf-code">
        <span class="nf-code-digit">4</span>
        <div class="nf-code-mid">
          <div class="nf-ball nf-ball-1" />
          <div class="nf-ball nf-ball-2" />
        </div>
        <span class="nf-code-digit">4</span>
      </div>

      <h1 class="nf-title">页面去柳江漂流了</h1>
      <p class="nf-sub">很抱歉,您访问的页面不存在或已被搬走</p>

      <div class="nf-actions">
        <button class="nf-btn-primary" @click="goHome">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
          回到首页
        </button>
        <button class="nf-btn-secondary" @click="goBack">返回上页</button>
      </div>

      <div class="nf-tips">
        <p>您可以试试访问这些页面:</p>
        <div class="nf-links">
          <router-link to="/landscapes" class="nf-link">🏞️ 首页探索</router-link>
          <router-link to="/liujiang" class="nf-link">🌊 柳江画卷</router-link>
          <router-link to="/food" class="nf-link">🍜 美食天堂</router-link>
          <router-link to="/culture" class="nf-link">🎭 文化柳州</router-link>
          <router-link to="/city" class="nf-link">🌆 魅力城市</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nf-page {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 30%, #0891b2 60%, #059669 100%);
  overflow: hidden;
}

/* 装饰圆 */
.nf-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  pointer-events: none;
}
.nf-circle-1 {
  top: -100px;
  right: -80px;
  width: 360px;
  height: 360px;
}
.nf-circle-2 {
  bottom: -120px;
  left: -100px;
  width: 420px;
  height: 420px;
}
.nf-circle-3 {
  top: 1/3;
  left: 1/4;
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.05);
}

.nf-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #fff;
  max-width: 640px;
}

/* 数字 */
.nf-code {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 32px;
  font-size: 120px;
  font-weight: 900;
  line-height: 1;
  font-family: 'Inter', system-ui, sans-serif;
  letter-spacing: -4px;
}
@media (min-width: 768px) {
  .nf-code { font-size: 180px; gap: 18px; }
}

.nf-code-digit {
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 4px 24px rgba(254, 243, 199, 0.3);
}

.nf-code-mid {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  padding: 0 8px;
}

.nf-ball {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  animation: bounce 1.4s ease-in-out infinite;
}
@media (min-width: 768px) { .nf-ball { width: 48px; height: 48px; } }
.nf-ball-1 {
  background: linear-gradient(135deg, #f59e0b, #ea580c);
  animation-delay: 0s;
}
.nf-ball-2 {
  background: linear-gradient(135deg, #67e8f9, #06b6d4);
  animation-delay: 0.7s;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

/* 文案 */
.nf-title {
  font-size: 28px;
  font-weight: 800;
  margin-bottom: 12px;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
}
@media (min-width: 768px) { .nf-title { font-size: 36px; } }

.nf-sub {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 32px;
}

/* 按钮 */
.nf-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-bottom: 48px;
}

.nf-btn-primary,
.nf-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.nf-btn-primary {
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  color: #0c4a6e;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}
.nf-btn-primary:hover {
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
}

.nf-btn-secondary {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(4px);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
}
.nf-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-2px);
}

/* 推荐 */
.nf-tips {
  padding-top: 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
}

.nf-tips p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 16px;
}

.nf-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.nf-link {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(4px);
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.15);
  transition: all 0.2s;
}
.nf-link:hover {
  background: rgba(255, 255, 255, 0.22);
  transform: translateY(-2px);
  color: #fef3c7;
}
</style>
