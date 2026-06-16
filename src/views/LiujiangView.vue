<script setup>
import { ref } from 'vue'
import CardModal from '@/components/CardModal.vue'

const showModal = ref(false)
const currentSpot = ref({
  gradient: '',
  title: '',
  desc: '',
  detail: '',
  tag: '',
  rating: 0,
})

const spots = [
  {
    gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    title: '蟠龙山瀑布群',
    desc: '世界最大人工瀑布群，高约30米宽约200米',
    detail: '世界最大人工瀑布群，高约30米、宽约200米，气势磅礴。夜幕降临后，七彩灯光映照水幕，瀑布如银河坠落人间，是柳江夜景最震撼的视觉盛宴。漫步江边，水雾扑面，涛声如雷，令人心旷神怡。',
    tag: '自然奇观',
    rating: 4.9,
  },
  {
    gradient: 'linear-gradient(135deg, #083344, #0891b2)',
    title: '柳州文庙',
    desc: '始建于唐贞观年间，祭祀孔子的圣殿',
    detail: '始建于唐贞观年间，背靠蟠龙山，面临柳江，是祭祀万世师表孔子的神圣殿堂。红墙黄瓦、飞檐斗拱，尽显中国古典建筑之美。每年春秋两季的祭孔大典庄严肃穆，吸引了无数文化爱好者前来观礼。',
    tag: '历史人文',
    rating: 4.7,
  },
  {
    gradient: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)',
    title: '窑埠古镇',
    desc: '西汉起源的古老商埠，岭南建筑风格',
    detail: '起源于西汉时期，曾是柳江沿岸繁华的商埠码头。青石板路、骑楼建筑、岭南风格的马头墙，处处透着历史的沧桑。如今古镇焕发新生，酒吧、茶馆、手作店铺林立，成为年轻人最爱的夜游打卡地。',
    tag: '古镇街区',
    rating: 4.8,
  },
  {
    gradient: 'linear-gradient(135deg, #1e3a5f, #0ea5e9)',
    title: '文慧桥',
    desc: '柳江上最美跨江大桥，夜景打卡地',
    detail: '横跨柳江的现代化大桥，流线型拱形结构优美灵动。每当华灯初上，桥身被金色灯光勾勒出迷人轮廓，倒影在江面摇曳生姿，是摄影师最爱的夜景取景点，被誉为柳江上最美的跨江大桥。',
    tag: '城市地标',
    rating: 4.6,
  },
  {
    gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    title: '白沙大桥',
    desc: '现代钢桁架桥，夜晚灯光秀绚丽夺目',
    detail: '现代钢桁架结构的过江通道，简洁有力却又不失优雅。入夜后，桥体上演精彩的灯光秀，色彩变幻如同流动的彩虹，与江面倒影交相辉映，成为柳江夜景的又一亮点，令人流连忘返。',
    tag: '城市地标',
    rating: 4.5,
  },
  {
    gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    title: '柳江水上公交',
    desc: '3元船票体验"平民邮轮"，水上视角看柳州',
    detail: '只需3元船票就能体验"平民邮轮"的独特乐趣。从水上视角饱览柳江两岸风光，蟠龙山、文庙、古镇、大桥尽收眼底。微风拂面，江水波光粼粼，是感受柳州城市魅力最惬意的方式。',
    tag: '特色体验',
    rating: 4.9,
  },
  {
    gradient: 'linear-gradient(135deg, #155e75, #22d3ee)',
    title: '凤凰岭大桥',
    desc: '侗族鼓楼造型，紫荆花季最美的桥',
    detail: '凤凰岭大桥是柳州最年轻也最具民族特色的大桥，主塔采用侗族鼓楼造型，五个桥塔高低错落，寓意"五谷丰登"。每年3-4月紫荆花季，大桥两侧粉白花海与鼓楼造型交相辉映，成为柳州最热门的拍照打卡地。夜间桥塔亮起暖黄灯光，倒映江面，宛如侗乡鼓楼在水中的倒影。',
    tag: '城市地标',
    rating: 4.7,
  },
  {
    gradient: 'linear-gradient(135deg, #164e63, #38bdf8)',
    title: '广雅大桥',
    desc: '夜景灯光秀，与文慧桥遥相呼应',
    detail: '广雅大桥是连接柳州市中心与柳南片区的关键过江通道，斜拉索结构简洁有力。夜幕降临后，桥体上演多彩灯光秀，色彩随音乐节奏变换，与江面粼粼波光相映成趣。从文慧桥远眺广雅大桥，两座大桥的灯光秀遥相呼应，共同构成柳江夜景的双子地标。',
    tag: '城市地标',
    rating: 4.6,
  },
]

function openDetail(spot) {
  currentSpot.value = spot
  showModal.value = true
}

/* ===== 水上公交/夜游时刻表 ===== */
const schedule = [
  { type: '日间班', time: '09:00 / 11:00 / 14:00 / 16:00', price: '¥3 / 人', duration: '约 40 分钟', color: 'linear-gradient(135deg, #0ea5e9, #06b6d4)' },
  { type: '傍晚班', time: '18:00', price: '¥5 / 人', duration: '约 50 分钟', color: 'linear-gradient(135deg, #f59e0b, #ea580c)' },
  { type: '夜游班', time: '20:00', price: '¥60 / 人', duration: '约 60 分钟', color: 'linear-gradient(135deg, #7c3aed, #a855f7)' },
]
</script>

<template>
  <div class="liujiang-page pt-14 md:pt-16">
    <!-- ===== 顶部 Banner ===== -->
    <section
      class="relative flex items-center justify-center overflow-hidden"
      style="background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 30%, #7dd3fc 70%, #38bdf8 100%); min-height: 420px;"
    >
      <!-- 装饰圆 -->
      <div class="absolute top-[-80px] right-[-60px] w-72 h-72 rounded-full bg-white/20" />
      <div class="absolute bottom-[-40px] left-[-40px] w-48 h-48 rounded-full bg-white/15" />
      <div class="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-white/10" />

      <div class="relative z-10 text-center px-5">
        <h1 class="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-wide mb-4">
          柳江<span class="text-sky-600">·</span>百里画卷
        </h1>
        <p class="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          百里柳江是柳州的城市灵魂，核心江段全长8.7公里，串联城市最美的风景线
        </p>
        <div class="mt-8 flex justify-center gap-2">
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/60 text-sky-700 backdrop-blur-sm">船游柳江</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/60 text-sky-700 backdrop-blur-sm">夜景璀璨</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/60 text-sky-700 backdrop-blur-sm">百里画卷</span>
        </div>
      </div>
    </section>

    <!-- ===== 柳江简介区 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="flex flex-col md:flex-row items-center gap-10">
        <!-- 左侧占位图 -->
        <div class="w-full md:w-1/2 shrink-0">
          <div
            class="w-full aspect-[4/3] rounded-2xl"
            style="background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 40%, #0ea5e9 100%);"
          >
            <div class="w-full h-full flex items-center justify-center">
              <div class="text-center text-white/70">
                <svg class="w-16 h-16 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
                <p class="text-sm">柳江风光</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧文字 -->
        <div class="w-full md:w-1/2">
          <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-5">
            百里柳江，城在江中
          </h2>
          <div class="space-y-4 text-slate-600 leading-relaxed">
            <p>
              柳江发源于贵州省独山县，蜿蜒千里流经柳州城区。核心江段全长8.7公里，呈"U"形环抱城市中心，形成了"城在江中、江在城中"的独特城市格局。
            </p>
            <p>
              柳江水质常年保持国家Ⅱ类标准，清澈碧绿的江水与两岸喀斯特地貌交相辉映。江面宽阔处可达800米，碧波万顷，烟波浩渺，被誉为"中国最美城中河"之一。
            </p>
            <p>
              自古以来，柳江便是柳州的水上命脉。从先秦百越先民到唐宋商贾云集，从柳宗元泛舟吟诗到徐霞客溯江探胜，柳江承载了柳州两千多年的历史记忆与人文积淀。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 柳江景点卡片 ===== -->
    <section id="spots" class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">柳江沿线必游景点</h2>
        <p class="text-slate-500">六处精华，饱览百里柳江的山水人文之美</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="spot in spots"
          :key="spot.title"
          class="spot-card group cursor-pointer"
          @click="openDetail(spot)"
        >
          <div class="spot-bg" :style="{ background: spot.gradient }" />
          <div class="spot-overlay" />
          <span class="spot-tag">{{ spot.tag }}</span>
          <div class="spot-content">
            <h3 class="spot-title">{{ spot.title }}</h3>
            <p class="spot-desc">{{ spot.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 船游时刻表 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">水上公交 & 夜游时刻表</h2>
        <p class="text-slate-500">参考时刻,以东堤码头现场公布为准</p>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="hidden md:grid grid-cols-4 gap-0 bg-sky-50 border-b border-sky-100 text-sm font-bold text-sky-900">
          <div class="px-6 py-4">班次类型</div>
          <div class="px-6 py-4">发船时间</div>
          <div class="px-6 py-4">票价</div>
          <div class="px-6 py-4">建议时长</div>
        </div>

        <div
          v-for="(s, i) in schedule"
          :key="s.type"
          class="schedule-row"
          :class="i < schedule.length - 1 ? 'border-b border-gray-100' : ''"
        >
          <div class="schedule-cell">
            <span class="schedule-cell-label md:hidden">班次</span>
            <span class="schedule-type" :style="{ background: s.color }">{{ s.type }}</span>
          </div>
          <div class="schedule-cell">
            <span class="schedule-cell-label md:hidden">时间</span>
            <span class="font-bold text-slate-800">{{ s.time }}</span>
          </div>
          <div class="schedule-cell">
            <span class="schedule-cell-label md:hidden">票价</span>
            <span class="text-cyan-600 font-bold">{{ s.price }}</span>
          </div>
          <div class="schedule-cell">
            <span class="schedule-cell-label md:hidden">时长</span>
            <span class="text-slate-600">{{ s.duration }}</span>
          </div>
        </div>
      </div>

      <p class="text-xs text-slate-400 text-center mt-4">
        * 夜游班次仅周五至周日及节假日开放 · 末班发船前 30 分钟停止售票
      </p>
    </section>

    <!-- ===== 柳江文化区 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="bg-sky-50 rounded-2xl p-8 md:p-12">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-6">柳江与柳州：一江润一城</h2>
        <div class="space-y-4 text-slate-600 leading-relaxed text-base">
          <p>
            柳江之于柳州，如同塞纳河之于巴黎，是城市的灵魂与血脉。千百年来，柳州因江而生、因江而兴——从百越先民的渔猎文明，到汉代潭中县的设立，再到唐宋时期成为岭南重要的商贸中心，柳江始终是这座城市的生命线。
          </p>
          <p>
            唐元和十年，被贬至柳州任刺史的大文豪柳宗元，在柳江畔留下了千古名篇。他泛舟江上，写下"岭树重遮千里目，江流曲似九回肠"的不朽诗句，将柳江的蜿蜒之美镌刻在中国文学史上。柳宗元治柳四年，兴教化、释奴婢、植柑树，深受百姓爱戴，柳江也因此多了一份厚重的文化积淀。
          </p>
          <p>
            今天的柳江，已成为国家AAAA级百里柳江旅游景区。沿江绿道绵延数十公里，水上公交穿梭如织，两岸夜景灯火辉煌。每当夜幕降临，市民和游客漫步江畔，感受徐徐江风，观赏璀璨灯光秀——这是柳州人独有的生活诗意，也是这座城市递给世界的最美名片。
          </p>
        </div>
      </div>
    </section>

    <!-- ===== 底部 CTA ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
      <div
        class="rounded-2xl p-10 md:p-16 text-center"
        style="background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%);"
      >
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-4">
          准备好了吗？百里柳江正等着你
        </h2>
        <p class="text-sky-100 mb-8 max-w-lg mx-auto">
          踏上柳江之旅，感受"城在江中、江在城中"的独特魅力
        </p>
        <button
          class="inline-flex items-center gap-2 px-10 py-4 rounded-full text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-98"
          style="background: linear-gradient(135deg, #f59e0b, #fb923c);"
          @click="document.getElementById('spots').scrollIntoView({ behavior: 'smooth' })"
        >
          开始你的柳江之旅
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </section>

    <!-- ===== CardModal ===== -->
    <CardModal
      v-model="showModal"
      :gradient="currentSpot.gradient"
      :title="currentSpot.title"
      :desc="currentSpot.desc"
      :detail="currentSpot.detail"
      :tag="currentSpot.tag"
      :rating="currentSpot.rating"
    />

    <!-- 回到顶部 -->
    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* ===== 景点卡片 ===== */
.spot-card {
  position: relative;
  height: 220px;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.spot-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
}

.spot-bg {
  position: absolute;
  inset: 0;
}

/* 底部渐变遮罩 */
.spot-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.65) 0%,
    rgba(0, 0, 0, 0.2) 45%,
    rgba(0, 0, 0, 0.05) 100%
  );
  pointer-events: none;
}

/* 左上角标签 */
.spot-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #f59e0b, #fb923c);
}

/* 底部文字 */
.spot-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 2;
  padding: 16px;
}

.spot-title {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
}

.spot-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.4;
}

/* ===== 时刻表 ===== */
.schedule-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  padding: 0;
}

@media (min-width: 768px) {
  .schedule-row {
    grid-template-columns: 1.4fr 1.6fr 1fr 1fr;
    align-items: center;
  }
}

.schedule-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  border-bottom: 1px solid #f1f5f9;
  font-size: 14px;
}

@media (min-width: 768px) {
  .schedule-cell {
    border-bottom: none;
    padding: 16px 24px;
    justify-content: flex-start;
    gap: 8px;
  }
}

.schedule-cell:last-child {
  border-bottom: none;
}

.schedule-cell-label {
  font-size: 12px;
  color: #94a3b8;
  font-weight: 500;
}

@media (min-width: 768px) {
  .schedule-cell-label { display: none; }
}

.schedule-type {
  display: inline-block;
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
}
</style>
