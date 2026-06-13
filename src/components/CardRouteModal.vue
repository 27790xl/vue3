<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  desc: { type: String, default: '' },
  tag: { type: String, default: '' },
  gradient: { type: String, default: 'linear-gradient(135deg, #6366f1, #a5b4fc)' },
  steps: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue'])

const visible = ref(false)
const animating = ref(false)

watch(() => props.modelValue, async (val) => {
  if (val) { visible.value = true; await nextTick(); animating.value = true }
  else { animating.value = false; setTimeout(() => { visible.value = false }, 300) }
})

function close() { animating.value = false; setTimeout(() => emit('update:modelValue', false), 300) }
</script>

<template>
  <Teleport to="body">
    <transition name="overlay">
      <div v-if="visible" class="modal-overlay" :class="{ show: animating }" @click.self="close">
        <div v-if="animating" class="modal-card">
          <!-- 顶部色块 -->
          <div class="modal-hero" :style="{ background: gradient }">
            <button class="close-btn" @click="close" aria-label="关闭">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div class="hero-info">
              <span class="hero-tag">{{ tag }}</span>
              <h2 class="hero-title">{{ title }}</h2>
              <p class="hero-desc">{{ desc }}</p>
            </div>
          </div>

          <!-- 横向时间线 -->
          <div class="modal-body">
            <h3 class="timeline-heading">行程安排</h3>
            <div class="timeline-horizontal">
              <div
                v-for="(s, i) in steps"
                :key="i"
                class="timeline-step"
              >
                <span class="step-time">{{ s.time }}</span>
                <span class="step-dot"></span>
                <span class="step-text">{{ s.text }}</span>
                <span v-if="i < steps.length - 1" class="step-line"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
/* 遮罩 */
.modal-overlay {
  position: fixed; inset: 0; z-index: 9999;
  display: flex; align-items: center; justify-content: center;
  padding: 20px;
  background: rgba(0,0,0,0);
  transition: background 0.35s ease;
}
.modal-overlay.show {
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(4px);
}

/* 卡片 */
.modal-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  width: 100%;
  max-width: 640px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 24px 64px rgba(0,0,0,0.3);
  animation: popIn 0.4s cubic-bezier(0.22,1,0.36,1);
}
@keyframes popIn {
  0% { transform: scale(0.3); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

/* 顶部 */
.modal-hero {
  position: relative;
  padding: 40px 24px 32px;
  color: #fff;
}
.close-btn {
  position: absolute; top: 12px; right: 12px; z-index: 3;
  width: 36px; height: 36px; border-radius: 50%;
  border: none; background: rgba(0,0,0,0.35);
  backdrop-filter: blur(4px); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background 0.2s;
}
.close-btn:hover { background: rgba(0,0,0,0.55); }

.hero-info { position: relative; z-index: 1; }
.hero-tag {
  display: inline-block;
  padding: 4px 12px; border-radius: 20px;
  font-size: 12px; font-weight: 600;
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
  margin-bottom: 12px;
}
.hero-title { font-size: 26px; font-weight: 800; margin-bottom: 6px; }
.hero-desc { font-size: 14px; opacity: 0.85; }

/* 正文 */
.modal-body { padding: 24px; }
.timeline-heading { font-size: 16px; font-weight: 700; color: #374151; margin-bottom: 20px; }

/* 横向时间线 */
.timeline-horizontal {
  display: flex;
  gap: 0;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: thin;
  scrollbar-color: #d1d5db transparent;
}
.timeline-horizontal::-webkit-scrollbar { height: 4px; }
.timeline-horizontal::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 4px; }

.timeline-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  min-width: 120px;
  text-align: center;
  position: relative;
  padding: 0 8px;
}
.timeline-step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 20px;
  left: calc(50% + 20px);
  width: calc(100% - 16px);
  height: 2px;
  background: #e5e7eb;
}

.step-time {
  font-size: 11px;
  font-weight: 700;
  color: #6366f1;
  white-space: nowrap;
}

.step-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #6366f1;
  box-shadow: 0 0 0 4px rgba(99,102,241,0.15);
  flex-shrink: 0;
  position: relative;
  z-index: 2;
}

.step-text {
  font-size: 13px;
  color: #4b5563;
  font-weight: 500;
  line-height: 1.4;
  max-width: 110px;
}

.step-line {
  display: none;
}
</style>
