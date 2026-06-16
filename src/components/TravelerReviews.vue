<script setup>
const reviews = [
  {
    content: '螺蛳粉真的上头 第一天嫌臭第三天主动找店嗦',
    name: '奶茶半糖',
    initial: '奶',
    color: '#0284c7',
    likes: 2341,
    source: '抖音',
  },
  {
    content: '夜游柳江那个瀑布灯光绝了 拍了100张照片根本停不下来',
    name: '阿伟今天不上班',
    initial: '阿',
    color: '#0891b2',
    likes: 1876,
    source: '抖音',
  },
  {
    content: '龙潭公园免费的？？544公顷免费？？我震惊了',
    name: '小陈在路上',
    initial: '陈',
    color: '#075985',
    likes: 3102,
    source: '抖音',
  },
  {
    content: '窑埠古镇晚上去 灯一开直接穿越 建议穿汉服去拍',
    name: '摄影师老周',
    initial: '周',
    color: '#0e7490',
    likes: 954,
    source: '抖音',
  },
  {
    content: '三月去的 紫荆花全城都是粉的 连桥上都是 随手拍都是壁纸',
    name: '一只小鹿呀',
    initial: '鹿',
    color: '#0c4a6e',
    likes: 4210,
    source: '抖音',
  },
  {
    content: '从广州坐高铁过来才3个多小时 周末直接说走就走 太方便了',
    name: '大雄爱旅行',
    initial: '雄',
    color: '#06b6d4',
    likes: 1203,
    source: '抖音',
  },
]
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
    <div class="mb-8">
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800">精选评价</h2>
      <p class="text-gray-500 mt-2 text-sm md:text-base">来自游客的真实评论</p>
    </div>

    <div class="flex flex-col divide-y divide-gray-100">
      <div
        v-for="r in reviews"
        :key="r.name"
        class="review-item"
      >
        <!-- 头部：头像 + 用户名 + 来源 -->
        <div class="review-header">
          <div class="avatar" :style="{ background: r.color }">
            {{ r.initial }}
          </div>
          <div class="review-meta">
            <span class="review-name">{{ r.name }}</span>
            <span class="review-source">{{ r.source }}用户</span>
          </div>
        </div>

        <!-- 评论正文 -->
        <p class="review-text">{{ r.content }}</p>

        <!-- 底部：点赞 -->
        <div class="review-footer">
          <span class="like-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            {{ r.likes >= 1000 ? (r.likes / 1000).toFixed(1) + 'k' : r.likes }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* 评论区列表 */
.review-item {
  padding: 16px 0;
}
.review-item:first-child {
  padding-top: 0;
}

/* 头像 + 用户名 */
.review-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}
.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.review-meta {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.review-name {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
}
.review-source {
  font-size: 11px;
  color: #9ca3af;
}

.review-text {
  font-size: 14px;
  color: #1f2937;
  line-height: 1.7;
  margin-bottom: 8px;
  padding-left: 42px;
}

.review-footer {
  padding-left: 42px;
}
.like-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #9ca3af;
  cursor: pointer;
  transition: color 0.2s;
}
.like-btn:hover {
  color: #f87171;
}
</style>
