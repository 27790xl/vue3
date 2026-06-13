<script setup>
import { ref } from 'vue'

const props = defineProps({ visible: Boolean })
const emit = defineEmits(['close'])

const user = ref({
  name: '柳州旅行者小刘',
  bio: '热爱柳州的山山水水，喜欢嗦粉、登山、拍照，探索龙城的每一个角落。',
  avatar: null,
})

const editing = ref(false)
const form = ref({ name: '', bio: '' })

function startEdit() {
  form.value = { name: user.value.name, bio: user.value.bio }
  editing.value = true
}

function saveEdit() {
  user.value.name = form.value.name
  user.value.bio = form.value.bio
  editing.value = false
}

function cancelEdit() { editing.value = false }

// ===== 头像弹窗 =====
const avatarModal = ref(false)
const avatarTab = ref('local') // 'local' | 'cdn'
const avatarPreview = ref(null)
const cdnUrl = ref('')

function openAvatar() { avatarModal.value = true }
function closeAvatar() { avatarModal.value = false }

// 本地上传
function onFileChange(e) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => { avatarPreview.value = ev.target.result }
  reader.readAsDataURL(file)
}

// CDN 渲染
function applyCdn() {
  if (cdnUrl.value.trim()) {
    avatarPreview.value = cdnUrl.value.trim()
  }
}

// 确认更换
function confirmAvatar() {
  if (avatarPreview.value) {
    user.value.avatar = avatarPreview.value
  }
  closeAvatar()
}
</script>

<template>
  <Teleport to="body" v-if="visible">
    <!-- 抽屉遮罩 -->
    <transition name="fade">
      <div v-if="visible" class="drawer-mask" @click="emit('close')" />
    </transition>

    <!-- 抽屉面板 -->
    <transition name="slide-right">
      <div class="drawer-panel">
        <div class="drawer-header">
          <h3 class="drawer-title">个人中心</h3>
          <button class="drawer-close" @click="emit('close')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div class="drawer-body">
          <!-- 头像 -->
          <div class="avatar-section">
            <div class="avatar" @click="openAvatar">
              <svg v-if="!user.avatar" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="5"/><path d="M3 21v-2a7 7 0 0 1 14 0v2"/></svg>
              <img v-else :src="user.avatar" alt="" />
              <div class="avatar-edit">更换</div>
            </div>
          </div>

          <!-- 可编辑资料 -->
          <div class="profile-form">
            <template v-if="!editing">
              <div class="profile-row">
                <span class="label">用户名</span>
                <span class="value">{{ user.name }}</span>
              </div>
              <div class="profile-row">
                <span class="label">个性描述</span>
                <span class="value bio">{{ user.bio }}</span>
              </div>
              <button class="edit-btn" @click="startEdit">编辑资料</button>
            </template>

            <template v-else>
              <div class="form-group">
                <label class="label">用户名</label>
                <input v-model="form.name" class="form-input" maxlength="20" placeholder="输入用户名" />
              </div>
              <div class="form-group">
                <label class="label">个性描述</label>
                <textarea v-model="form.bio" class="form-textarea" rows="3" maxlength="80" placeholder="说说你的柳州故事..." />
                <span class="char-count">{{ form.bio.length }}/80</span>
              </div>
              <div class="form-actions">
                <button class="save-btn" @click="saveEdit">保存</button>
                <button class="cancel-btn" @click="cancelEdit">取消</button>
              </div>
            </template>
          </div>
        </div>
      </div>
    </transition>

    <!-- 头像弹窗 -->
    <transition name="fade">
      <div v-if="avatarModal" class="modal-overlay" @click.self="closeAvatar">
        <div class="avatar-modal">
          <h3 class="modal-title">更换头像</h3>

          <!-- Tab切换 -->
          <div class="tab-bar">
            <button class="tab" :class="{ active: avatarTab === 'local' }" @click="avatarTab = 'local'">本地上传</button>
            <button class="tab" :class="{ active: avatarTab === 'cdn' }" @click="avatarTab = 'cdn'">网络链接</button>
          </div>

          <!-- 本地 -->
          <div v-if="avatarTab === 'local'" class="tab-content">
            <label class="upload-area">
              <input type="file" accept="image/*" class="file-input" @change="onFileChange" />
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <p class="upload-text">点击选择图片</p>
            </label>
          </div>

          <!-- CDN -->
          <div v-else class="tab-content">
            <div class="cdn-row">
              <input v-model="cdnUrl" class="cdn-input" placeholder="https://example.com/avatar.jpg" @keyup.enter="applyCdn" />
              <button class="apply-btn" @click="applyCdn">渲染</button>
            </div>
          </div>

          <!-- 预览 -->
          <div v-if="avatarPreview" class="preview-section">
            <div class="preview-avatar">
              <img :src="avatarPreview" alt="" />
            </div>
          </div>

          <!-- 按钮 -->
          <div class="modal-actions">
            <button class="confirm-btn" @click="confirmAvatar">确认更换</button>
            <button class="cancel-modal-btn" @click="closeAvatar">取消</button>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
/* ===== 抽屉 ===== */
.drawer-mask { position: fixed; inset: 0; z-index: 10000; background: rgba(0,0,0,0.4); backdrop-filter: blur(2px); }
.drawer-panel { position: fixed; top: 0; right: 0; bottom: 0; z-index: 10001; width: 360px; max-width: 90vw; background: #fff; box-shadow: -8px 0 32px rgba(0,0,0,0.1); display: flex; flex-direction: column; }
.drawer-header { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; border-bottom: 1px solid #f1f5f9; }
.drawer-title { font-size: 18px; font-weight: 700; color: #1e293b; }
.drawer-close { width: 36px; height: 36px; border-radius: 50%; border: none; background: #f1f5f9; color: #64748b; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
.drawer-close:hover { background: #e2e8f0; color: #334155; }
.drawer-body { flex: 1; overflow-y: auto; }
.avatar-section { display: flex; justify-content: center; padding: 28px 24px 20px; }
.avatar { position: relative; width: 80px; height: 80px; border-radius: 50%; background: #e0f2fe; color: #00bfff; display: flex; align-items: center; justify-content: center; cursor: pointer; overflow: hidden; }
.avatar img { width: 100%; height: 100%; object-fit: cover; }
.avatar-edit { position: absolute; inset: 0; background: rgba(0,0,0,0.4); color: #fff; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s; border-radius: 50%; }
.avatar:hover .avatar-edit { opacity: 1; }
.profile-form { padding: 0 24px 24px; }
.profile-row { display: flex; justify-content: space-between; align-items: flex-start; padding: 14px 0; border-bottom: 1px solid #f1f5f9; }
.profile-row .label { font-size: 13px; color: #94a3b8; flex-shrink: 0; }
.profile-row .value { font-size: 14px; color: #334155; font-weight: 500; text-align: right; max-width: 60%; }
.profile-row .bio { font-size: 13px; font-weight: 400; line-height: 1.6; }
.edit-btn { width: 100%; margin-top: 20px; padding: 12px; border-radius: 12px; border: 1px solid #e2e8f0; background: #fff; font-size: 14px; font-weight: 500; color: #475569; cursor: pointer; transition: all 0.2s; }
.edit-btn:hover { border-color: #00bfff; color: #00bfff; background: #f0f9ff; }
.form-group { margin-bottom: 16px; }
.form-group .label { display: block; font-size: 13px; color: #64748b; margin-bottom: 6px; }
.form-input, .form-textarea { width: 100%; padding: 10px 14px; border: 1px solid #e2e8f0; border-radius: 10px; font-size: 14px; color: #334155; outline: none; transition: border 0.2s; font-family: inherit; resize: vertical; }
.form-input:focus, .form-textarea:focus { border-color: #00bfff; }
.char-count { display: block; text-align: right; font-size: 11px; color: #cbd5e1; margin-top: 4px; }
.form-actions { display: flex; gap: 10px; margin-top: 20px; }
.save-btn { flex: 1; padding: 12px; border-radius: 12px; border: none; background: #00bfff; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.save-btn:hover { background: #0ea5e9; }
.cancel-btn { flex: 1; padding: 12px; border-radius: 12px; border: 1px solid #e2e8f0; background: #fff; font-size: 14px; font-weight: 500; color: #64748b; cursor: pointer; transition: all 0.2s; }
.cancel-btn:hover { background: #f1f5f9; }

/* ===== 头像弹窗 ===== */
.modal-overlay { position: fixed; inset: 0; z-index: 20000; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; padding: 20px; }
.avatar-modal { background: #fff; border-radius: 20px; padding: 28px 24px; width: 100%; max-width: 400px; box-shadow: 0 24px 64px rgba(0,0,0,0.25); animation: popIn 0.35s cubic-bezier(0.22,1,0.36,1); }
@keyframes popIn { 0% { transform: scale(0.85); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
.modal-title { font-size: 18px; font-weight: 700; color: #1e293b; margin-bottom: 20px; text-align: center; }

.tab-bar { display: flex; gap: 4px; background: #f1f5f9; border-radius: 12px; padding: 4px; margin-bottom: 18px; }
.tab { flex: 1; padding: 10px; border-radius: 10px; border: none; background: transparent; font-size: 13px; font-weight: 500; color: #64748b; cursor: pointer; transition: all 0.2s; }
.tab.active { background: #fff; color: #00bfff; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }

.tab-content { padding: 8px 0 16px; }

.upload-area { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 32px; border: 2px dashed #e2e8f0; border-radius: 14px; cursor: pointer; transition: all 0.2s; }
.upload-area:hover { border-color: #00bfff; background: #f0f9ff; }
.file-input { display: none; }
.upload-text { font-size: 13px; color: #94a3b8; }

.cdn-row { display: flex; gap: 8px; }
.cdn-input { flex: 1; padding: 10px 14px; border: 1px solid #e2e8f0; border-radius: 10px; font-size: 13px; color: #334155; outline: none; }
.cdn-input:focus { border-color: #00bfff; }
.apply-btn { padding: 10px 18px; border-radius: 10px; border: none; background: #00bfff; color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.apply-btn:hover { background: #0ea5e9; }

.preview-section { display: flex; justify-content: center; margin: 16px 0 20px; }
.preview-avatar { width: 80px; height: 80px; border-radius: 50%; overflow: hidden; border: 3px solid #00bfff; }
.preview-avatar img { width: 100%; height: 100%; object-fit: cover; }

.modal-actions { display: flex; gap: 10px; }
.confirm-btn { flex: 1; padding: 12px; border-radius: 12px; border: none; background: #00bfff; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.confirm-btn:hover { background: #0ea5e9; }
.cancel-modal-btn { flex: 1; padding: 12px; border-radius: 12px; border: 1px solid #e2e8f0; background: #fff; font-size: 14px; font-weight: 500; color: #64748b; cursor: pointer; transition: all 0.2s; }
.cancel-modal-btn:hover { background: #f1f5f9; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.slide-right-enter-active, .slide-right-leave-active { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1); }
.slide-right-enter-from { transform: translateX(100%); }
.slide-right-leave-to { transform: translateX(100%); }
</style>
