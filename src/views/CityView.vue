<script setup>
import { ref } from 'vue'
import CardModal from '@/components/CardModal.vue'

import cityZiyanjing from '@/assets/images/city-ziyanjing.jpg'
import cityLongtan from '@/assets/images/city-longtan.jpg'
import cityMuseum from '@/assets/images/city-museum.jpg'
import cityYaopu from '@/assets/images/city-yaopu.jpg'
import cityWaterbus from '@/assets/images/city-waterbus.jpg'
import cityWenhuiqiao from '@/assets/images/city-wenhuiqiao.jpg'
import cityNightview from '@/assets/images/city-nightview.jpg'
import cityNightcruise from '@/assets/images/city-nightcruise.jpg'
import cityZijingfest from '@/assets/images/city-zijingfest.jpg'
import citySansan from '@/assets/images/city-sansan.jpg'
import cityMiaonian from '@/assets/images/city-miaonian.jpg'
import cityLongtan2 from '@/assets/images/city-longtan2.jpg'

/* ===== 城市速写 ===== */
const cityFacts = [
  { label: '常住人口', value: '415万', note: '广西第二大城市' },
  { label: '市域面积', value: '1.86万', note: 'km²' },
  { label: '紫荆花', value: '28万株', note: '全城种植' },
  { label: '柳江水质', value: '全国第1', note: '连续多年' },
]

/* ===== 四季玩法 ===== */
const seasons = [
  {
    image: cityZijingfest,
    tag: '3-4月',
    title: '春天看花',
    tips: ['环江滨水大道拍紫荆花', '凤凰岭大桥俯拍花海', '柳州马拉松沿花道跑'],
    wear: '薄外套+长裤，早晚凉',
    eat: '酸嘢、五色糯米饭',
    detail: '每年3月中旬到4月是紫荆花盛花期，全城28万株洋紫荆一起开，沿江两岸20多公里全是粉白色花海。环江滨水大道是最佳赏花路线，从壶东大桥一路骑到凤凰岭大桥，沿途有好几个观景平台。柳州每年还办紫荆花马拉松，沿着花道跑一圈特别爽。',
    rating: 4.9,
    temp: '15-25℃',
  },
  {
    image: cityLongtan2,
    tag: '6-8月',
    title: '夏天避暑',
    tips: ['龙潭公园散步天然空调', '融水贝江漂流2小时', '夜游柳江看瀑布灯光'],
    wear: '短袖短裤+防晒，带伞',
    eat: '冰镇玉米糖水、绿豆沙',
    detail: '龙潭公园是柳州城里的天然喀斯特园林，544公顷全是树和山，夏天进去温度直接降5度。融水贝江漂流全程2小时穿原始森林峡谷，水是碧绿色的，两岸全是树，比市区凉快一大截。晚上一定要坐船夜游柳江，两岸瀑布灯光秀免费看。',
    rating: 4.8,
    temp: '25-32℃',
  },
  {
    image: cityYaopu,
    tag: '10-11月',
    title: '秋天逛古镇',
    tips: ['窑埠古镇穿汉服拍照', '柳侯公园看银杏落叶', '青云市场扫街吃小吃'],
    wear: '薄卫衣+外套，早晚温差大',
    eat: '蛋散、云片糕、牛杂',
    detail: '窑埠古镇从西汉就有了，现在修的是明清岭南骑楼风格。秋天去最舒服，不冷不热，穿汉服拍照特别出片。晚上灯笼亮起来更有感觉。柳侯公园的银杏秋天变黄也好看，逛完去青云市场吃一圈，蛋散和牛杂是本地人必买的。',
    rating: 4.7,
    temp: '18-26℃',
  },
  {
    image: cityMiaonian,
    tag: '12-2月',
    title: '冬天泡温泉',
    tips: ['象州温泉泡汤驱寒', '融水苗年节看芦笙踩堂', '螺蛳粉加辣暖身子'],
    wear: '毛衣+羽绒服，湿冷注意保暖',
    eat: '螺蛳粉、油茶、牛瘪汤',
    detail: '柳州冬天湿冷，本地人最爱的过冬方式就是去象州泡温泉，水温60度左右，富含矿物质，离市区1小时车程。赶上年节还能碰上融水苗年节，看芦笙踩堂和斗马，特别热闹。实在不想出门就在街边嗦碗加辣螺蛳粉，吃完浑身暖和。',
    rating: 4.6,
    temp: '8-15℃',
  },
]

/* ===== 怎么来柳州 ===== */
const transports = [
  {
    title: '高铁',
    desc: '柳州站直达北京、上海、广州、深圳、成都、重庆，到广州最快3小时',
    icon: 'train',
    accent: '#0891b2',
  },
  {
    title: '水上公交',
    desc: '3块钱坐船沿柳江逛一圈，经过文惠桥、蟠龙山瀑布，比打车值',
    icon: 'ship',
    accent: '#06b6d4',
  },
  {
    title: '自驾',
    desc: '泉南、汕昆、三北高速都经过柳州，周边城市开过来很方便',
    icon: 'car',
    accent: '#0284c7',
  },
]

/* ===== 城市相册 ===== */
const gallery = [
  { image: cityNightview, label: '柳江夜景' },
  { image: cityZiyanjing, label: '紫荆花海' },
  { image: cityLongtan, label: '龙潭公园' },
  { image: cityYaopu, label: '窑埠古镇' },
  { image: cityWenhuiqiao, label: '文慧桥' },
  { image: cityWaterbus, label: '水上公交' },
  { image: cityMuseum, label: '工业博物馆' },
  { image: cityNightcruise, label: '柳江夜游' },
  { image: citySansan, label: '三月三歌圩' },
]

/* ===== Modal 控制 ===== */
const modalVisible = ref(false)
const currentSeason = ref(null)

function openModal(item) {
  currentSeason.value = item
  modalVisible.value = true
}
</script>

<template>
  <div class="pt-14 md:pt-16">
    <!-- ===== Hero ===== -->
    <section class="relative h-[50vh] md:h-[60vh] overflow-hidden">
      <img :src="cityNightview" alt="柳州夜景" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div class="relative z-10 h-full flex flex-col justify-end max-w-7xl mx-auto px-5 md:px-8 pb-12 md:pb-16">
        <h1 class="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-3">柳州</h1>
        <p class="text-base md:text-lg text-white/80 mb-6">广西第二大城市 · 415万人的家</p>
        <div class="flex flex-wrap gap-6 md:gap-10">
          <div v-for="f in cityFacts" :key="f.label" class="text-white">
            <span class="text-xl md:text-2xl font-extrabold">{{ f.value }}</span>
            <span class="text-xs text-white/60 ml-1">{{ f.note }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 四季玩法 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
      <div class="mb-10">
        <h2 class="text-2xl md:text-4xl font-bold text-slate-800 mb-2">四季玩法</h2>
        <p class="text-slate-500 text-sm md:text-base">什么时候来，就玩什么</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="s in seasons"
          :key="s.title"
          class="season-row"
          @click="openModal(s)"
        >
          <div class="season-img-wrap">
            <img :src="s.image" :alt="s.title" class="season-img" />
            <span class="season-tag">{{ s.tag }}</span>
          </div>
          <div class="season-info">
            <h3 class="season-title">{{ s.title }}</h3>
            <p class="season-temp">{{ s.temp }}</p>
            <ul class="season-tips">
              <li v-for="tip in s.tips" :key="tip">{{ tip }}</li>
            </ul>
            <div class="season-meta-row">
              <span class="season-wear">穿：{{ s.wear }}</span>
              <span class="season-eat">吃：{{ s.eat }}</span>
            </div>
          </div>
        </div>
      </div>

      <CardModal v-model="modalVisible" v-bind="currentSeason || {}" />
    </section>

    <!-- ===== 怎么来柳州 ===== -->
    <section class="bg-slate-50 py-14 md:py-20">
      <div class="max-w-7xl mx-auto px-5 md:px-8">
        <div class="mb-10">
          <h2 class="text-2xl md:text-4xl font-bold text-slate-800 mb-2">怎么来柳州</h2>
          <p class="text-slate-500 text-sm md:text-base">交通其实很方便</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div v-for="t in transports" :key="t.title" class="transport-card">
            <div class="transport-icon" :style="{ background: t.accent }">
              <svg v-if="t.icon === 'train'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16"/><circle cx="8" cy="15" r="1.5"/><circle cx="16" cy="15" r="1.5"/><path d="M10 22l-2-6M14 22l2-6"/>
              </svg>
              <svg v-else-if="t.icon === 'ship'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 21c.6.5 1.2 1 2.5 1 2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 1.9-.5 2.5-1"/><path d="M5 18 3 8l4-3h10l4 3-2 10"/><path d="M3 8h18"/>
              </svg>
              <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="2"/><path d="M16 8l-4 4 4 4"/><path d="M8 8l4 4-4 4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
              </svg>
            </div>
            <h3 class="transport-title">{{ t.title }}</h3>
            <p class="transport-desc">{{ t.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 城市相册 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
      <div class="mb-10">
        <h2 class="text-2xl md:text-4xl font-bold text-slate-800 mb-2">城市相册</h2>
        <p class="text-slate-500 text-sm md:text-base">随手一拍就是壁纸</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        <div
          v-for="(g, i) in gallery"
          :key="g.label"
          class="gallery-item"
          :class="i === 0 ? 'col-span-2 row-span-2' : ''"
        >
          <img :src="g.image" :alt="g.label" class="gallery-img" />
          <div class="gallery-overlay" />
          <span class="gallery-label" :class="i === 0 ? 'gallery-label-lg' : ''">{{ g.label }}</span>
        </div>
      </div>
    </section>

    <!-- 回到顶部 -->
    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* ===== 四季玩法 ===== */
.season-row {
  display: flex;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  transition: box-shadow 0.3s, transform 0.3s;
}
.season-row:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.season-img-wrap {
  position: relative;
  flex: 0 0 180px;
  min-height: 200px;
  overflow: hidden;
}
.season-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}
.season-row:hover .season-img {
  transform: scale(1.05);
}
.season-tag {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(4px);
}

.season-info {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
}
.season-title {
  font-size: 20px;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 2px;
}
.season-temp {
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 12px;
}
.season-tips {
  list-style: none;
  padding: 0;
  margin: 0 0 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}
.season-tips li {
  font-size: 13px;
  color: #475569;
  padding-left: 16px;
  position: relative;
  line-height: 1.5;
}
.season-tips li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #0ea5e9;
}
.season-meta-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  padding-top: 10px;
  border-top: 1px solid #f1f5f9;
}
.season-wear, .season-eat {
  font-size: 12px;
  color: #64748b;
}

@media (max-width: 639px) {
  .season-row {
    flex-direction: column;
  }
  .season-img-wrap {
    flex: none;
    min-height: 160px;
  }
}

/* ===== 交通 ===== */
.transport-card {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  border: 1px solid #e2e8f0;
  transition: box-shadow 0.3s, transform 0.3s;
}
.transport-card:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}
.transport-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}
.transport-title {
  font-size: 17px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 6px;
}
.transport-desc {
  font-size: 13px;
  color: #64748b;
  line-height: 1.7;
}

/* ===== 相册 ===== */
.gallery-item {
  position: relative;
  aspect-ratio: 1;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}
.gallery-item:first-child {
  aspect-ratio: auto;
}
.gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}
.gallery-item:hover .gallery-img {
  transform: scale(1.05);
}
.gallery-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 50%);
  pointer-events: none;
}
.gallery-label {
  position: absolute;
  left: 10px;
  bottom: 10px;
  z-index: 2;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
}
.gallery-label-lg {
  left: 14px;
  bottom: 14px;
  font-size: 14px;
  padding: 5px 14px;
}
</style>
