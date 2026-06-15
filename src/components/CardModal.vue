<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  image: { type: String, default: '' },
  gradient: { type: String, default: '' },
  title: { type: String, default: '' },
  desc: { type: String, default: '' },
  detail: { type: String, default: '' },
  tag: { type: String, default: '' },
  rating: { type: Number, default: 0 },
  link: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue'])

const visible = ref(false)
const animating = ref(false)

watch(() => props.modelValue, async (val) => {
  if (val) {
    visible.value = true
    await nextTick()
    animating.value = true
  } else {
    animating.value = false
    setTimeout(() => { visible.value = false }, 300)
  }
})

function close() {
  animating.value = false
  setTimeout(() => { emit('update:modelValue', false) }, 300)
}
</script>

<template>
  <Teleport to="body">
    <transition name="overlay">
      <div v-if="visible" class="modal-overlay" :class="{ show: animating }" @click.self="close">
        <transition name="card-pop">
          <div v-if="animating" class="modal-card" :class="{ show: animating }">
            <!-- 顶部大图 -->
            <div
              class="modal-hero"
              :style="image
                ? { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
                : { background: gradient || 'linear-gradient(135deg, #1e3a5f, #0f172a)' }"
            >
              <button class="close-btn" @click="close" aria-label="关闭">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
              <span class="hero-tag">{{ tag }}</span>
            </div>

            <!-- 正文 -->
            <div class="modal-body">
              <h2 class="modal-title">{{ title }}</h2>
              <p class="modal-sub">{{ desc }}</p>
              <div v-if="rating" class="modal-rating">
                <span class="stars">★ {{ rating }}</span>
                <span class="sep">|</span>
                <span class="location">柳州 · 广西</span>
                <a v-if="link" :href="link" target="_blank" rel="noopener" class="detail-link">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="8 12 12 8 16 12"/><line x1="12" y1="16" x2="12" y2="8"/></svg>
                  高德
                </a>
              </div>
              <p class="modal-detail">{{ detail }}</p>
            </div>
          </div>
        </transition>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
/* ===== 背景遮罩 ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0);
  transition: background 0.35s ease;
}
.modal-overlay.show {
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
}

/* 遮罩过渡 */
.overlay-enter-active { transition: background 0.35s ease; }
.overlay-leave-active { transition: background 0.3s ease; }

/* ===== 卡片容器 ===== */
.modal-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 24px 64px rgba(0,0,0,0.3);
}

/* 弹出动画 — FLIP 风格 */
.card-pop-enter-active {
  animation: popIn 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
.card-pop-leave-active {
  animation: popIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) reverse;
}

@keyframes popIn {
  0% {
    transform: scale(0.3);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

/* ===== 大图区 ===== */
.modal-hero {
  position: relative;
  height: 240px;
}
.modal-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.55) 0%, transparent 50%);
}

.close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 3;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(0,0,0,0.35);
  backdrop-filter: blur(4px);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}
.close-btn:hover { background: rgba(0,0,0,0.55); }

.hero-tag {
  position: absolute;
  bottom: 16px;
  left: 16px;
  z-index: 2;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #0284c7, #0ea5e9);
}

/* ===== 正文 ===== */
.modal-body {
  padding: 24px 24px 32px;
}

.modal-title {
  font-size: 24px;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 6px;
}

.modal-sub {
  font-size: 14px;
  color: #64748b;
  margin-bottom: 14px;
}

.modal-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
}
.stars {
  color: #f59e0b;
  font-size: 15px;
  font-weight: 700;
}
.sep {
  color: #cbd5e1;
  font-size: 14px;
}
.location {
  font-size: 13px;
  color: #94a3b8;
  flex: 1;
}
.detail-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: #00bfff;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.2s;
}
.detail-link:hover { color: #0ea5e9; }

.modal-detail {
  font-size: 15px;
  color: #475569;
  line-height: 1.85;
}
</style>
