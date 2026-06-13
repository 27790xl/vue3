<script setup>
import { ref } from 'vue'

const props = defineProps({ visible: Boolean })
const emit = defineEmits(['close'])

const notifications = ref([
  { id: 1, title: '紫荆花季即将来临', time: '2小时前', desc: '今年洋紫荆始花期预计3月15日，最佳观赏期为3月下旬至4月上旬。', unread: true },
])

function markRead(id) { const n = notifications.value.find(x => x.id === id); if (n) n.unread = false }

function markAllRead() { notifications.value.forEach(n => n.unread = false) }

function clearAll() { notifications.value = [] }
</script>

<template>
  <Teleport to="body">
    <transition name="fade">
      <div v-if="visible" class="drawer-mask" @click="emit('close')" />
    </transition>

    <transition name="slide-right">
      <div v-if="visible" class="drawer-panel">
        <div class="drawer-header">
          <h3 class="drawer-title">通知中心</h3>
          <button class="drawer-close" @click="emit('close')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <!-- 操作栏 -->
        <div v-if="notifications.length" class="toolbar">
          <button class="tool-btn" @click="markAllRead">全部已读</button>
          <button class="tool-btn danger" @click="clearAll">清空全部</button>
        </div>

        <!-- 列表 -->
        <div class="drawer-body">
          <div
            v-for="n in notifications"
            :key="n.id"
            class="noti-item"
            :class="{ unread: n.unread }"
          >
            <span v-if="n.unread" class="noti-dot"></span>
            <div class="noti-content">
              <div class="noti-top">
                <h4 class="noti-title">{{ n.title }}</h4>
                <span class="noti-time">{{ n.time }}</span>
              </div>
              <p class="noti-desc">{{ n.desc }}</p>
              <button v-if="n.unread" class="mark-read-btn" @click="markRead(n.id)">标记已读</button>
            </div>
          </div>

          <div v-if="!notifications.length" class="empty-state">
            <p>暂无通知</p>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.drawer-mask { position: fixed; inset: 0; z-index: 10000; background: rgba(0,0,0,0.4); backdrop-filter: blur(2px); }
.drawer-panel { position: fixed; top: 0; right: 0; bottom: 0; z-index: 10001; width: 400px; max-width: 90vw; background: #fff; box-shadow: -8px 0 32px rgba(0,0,0,0.1); display: flex; flex-direction: column; }
.drawer-header { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; border-bottom: 1px solid #f1f5f9; }
.drawer-title { font-size: 18px; font-weight: 700; color: #1e293b; }
.drawer-close { width: 36px; height: 36px; border-radius: 50%; border: none; background: #f1f5f9; color: #64748b; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
.drawer-close:hover { background: #e2e8f0; color: #334155; }

/* 操作栏 */
.toolbar { display: flex; gap: 8px; padding: 12px 24px; border-bottom: 1px solid #f1f5f9; }
.tool-btn { padding: 6px 14px; border-radius: 8px; border: none; font-size: 12px; font-weight: 500; cursor: pointer; background: #f1f5f9; color: #475569; transition: all 0.15s; }
.tool-btn:hover { background: #e2e8f0; }
.tool-btn.danger { background: #fef2f2; color: #ef4444; }
.tool-btn.danger:hover { background: #fee2e2; }

.drawer-body { flex: 1; overflow-y: auto; padding: 8px 0; }

.noti-item { display: flex; gap: 12px; padding: 16px 24px; border-bottom: 1px solid #f8fafc; transition: background 0.15s; }
.noti-item.unread { background: #f0f9ff; }
.noti-item:hover { background: #f8fafc; }
.noti-dot { width: 8px; height: 8px; border-radius: 50%; background: #00bfff; flex-shrink: 0; margin-top: 6px; }
.noti-content { flex: 1; min-width: 0; }
.noti-top { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px; }
.noti-title { font-size: 14px; font-weight: 600; color: #334155; }
.noti-time { font-size: 11px; color: #94a3b8; white-space: nowrap; margin-left: 8px; }
.noti-desc { font-size: 13px; color: #64748b; line-height: 1.6; margin-bottom: 6px; }

.mark-read-btn { padding: 3px 10px; border-radius: 6px; border: none; font-size: 11px; font-weight: 500; cursor: pointer; background: #e0f2fe; color: #0284c7; transition: all 0.15s; }
.mark-read-btn:hover { background: #bae6fd; }

.empty-state { text-align: center; padding: 60px 20px; color: #94a3b8; font-size: 14px; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.slide-right-enter-active, .slide-right-leave-active { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1); }
.slide-right-enter-from { transform: translateX(100%); }
.slide-right-leave-to { transform: translateX(100%); }
</style>
