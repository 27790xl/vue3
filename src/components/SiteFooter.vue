<script setup>
import logoImg from '@/assets/logo/mountain-river.png'
</script>

<template>
  <footer class="footer">
    <div class="footer-inner">
      <!-- 上方三栏 -->
      <div class="footer-top">
        <!-- 左侧：品牌介绍 -->
        <div class="footer-brand">
          <a href="#" class="brand">
            <img :src="logoImg" alt="山行" class="brand-logo" />
            <span class="brand-text">山行</span>
          </a>
          <p class="brand-desc">
            探索柳州的神奇魅力，壮丽的喀斯特山峰与蜿蜒的柳江相遇，每个角落都弥漫着螺蛳粉的香气。
          </p>
        </div>

        <!-- 中间：快速链接 -->
        <div class="footer-links">
          <h4 class="footer-title">快速导航</h4>
          <ul class="link-list">
            <li><a href="#landscapes">自然风光</a></li>
            <li><a href="#food">地道美食</a></li>
            <li><a href="#accommodation">特色住宿</a></li>
            <li><a href="#guide">旅行指南</a></li>
          </ul>
        </div>

        <!-- 右侧：联系方式 -->
        <div class="footer-contact">
          <h4 class="footer-title">联系我们</h4>
          <ul class="contact-list">
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>中国 · 广西 · 柳州</span>
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <span>邮箱：info@shanxing.com</span>
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>电话：+86 400 123 4567</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 底部版权 -->
      <div class="footer-bottom">
        <p class="copyright">© 2026 山行旅行. 保留所有权利.</p>
        <div class="legal-links">
          <a href="#privacy">隐私政策</a>
          <a href="#terms">服务条款</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
  color: #94a3b8;
  padding: 48px 0 0;
  border-top: 1px solid rgba(0, 191, 255, 0.1);
}

.footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

/* 上方三栏 */
.footer-top {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding-bottom: 40px;
}

@media (min-width: 768px) {
  .footer-top {
    grid-template-columns: 2fr 1fr 1.5fr;
    gap: 60px;
  }
}

/* 品牌区 */
.footer-brand {
  max-width: 320px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  margin-bottom: 16px;
}

.brand-logo {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  object-fit: cover;
  box-shadow: 0 2px 8px rgba(0, 191, 255, 0.2);
}

.brand-text {
  font-size: 22px;
  font-weight: 700;
  color: #00bfff;
  letter-spacing: 4px;
}

.brand-desc {
  font-size: 14px;
  line-height: 1.7;
  color: #64748b;
}

/* 标题 */
.footer-title {
  font-size: 15px;
  font-weight: 600;
  color: #e2e8f0;
  margin-bottom: 16px;
  letter-spacing: 1px;
}

/* 快速链接 */
.link-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.link-list li {
  margin-bottom: 10px;
}

.link-list a {
  color: #94a3b8;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.25s;
}

.link-list a:hover {
  color: #00bfff;
}

/* 联系方式 */
.contact-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.contact-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 14px;
  color: #94a3b8;
}

.contact-list svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: #00bfff;
}

/* 底部版权区 */
.footer-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 24px 0;
  border-top: 1px solid rgba(148, 163, 184, 0.1);
}

@media (min-width: 640px) {
  .footer-bottom {
    flex-direction: row;
    justify-content: space-between;
  }
}

.copyright {
  font-size: 13px;
  color: #64748b;
}

.legal-links {
  display: flex;
  gap: 24px;
}

.legal-links a {
  font-size: 13px;
  color: #94a3b8;
  text-decoration: none;
  transition: color 0.25s;
}

.legal-links a:hover {
  color: #00bfff;
}
</style>
