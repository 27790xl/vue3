<script setup>
import { ref } from 'vue'
import CardModal from '@/components/CardModal.vue'
import CardRouteModal from '@/components/CardRouteModal.vue'
import 'animate.css'
import imgPanorama from '@/assets/images/lj-panorama.jpg'
import imgNight from '@/assets/images/lj-night.jpg'
import imgPanlongshan from '@/assets/images/lj-panlongshan.jpg'
import imgWenmiao from '@/assets/images/lj-wenmiao.jpg'
import imgYaobu from '@/assets/images/lj-yaobu.jpg'
import imgWenhuiqiao from '@/assets/images/lj-wenhuiqiao.jpg'
import imgBaishaqiao from '@/assets/images/lj-baishaqiao.jpg'
import imgGongjiao from '@/assets/images/lj-gongjiao.jpg'
import imgFenghuangling from '@/assets/images/lj-fenghuangling.jpg'
import imgGuangya from '@/assets/images/lj-guangya.jpg'

const showModal = ref(false)
const currentSpot = ref({})

const spots = [
  {
    image: imgPanlongshan, title: '蟠龙山瀑布群',
    desc: '世界最大人工瀑布群，高约30米宽约200米',
    detail: '世界最大人工瀑布群，高约30米、宽约200米，气势磅礴。夜幕降临后，七彩灯光映照水幕，瀑布如银河坠落人间，是柳江夜景最震撼的视觉盛宴。漫步江边，水雾扑面，涛声如雷，令人心旷神怡。',
    tag: '自然奇观', gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)', rating: 4.9,
  },
  {
    image: imgWenmiao, title: '柳州文庙',
    desc: '始建于唐贞观年间，祭祀孔子的圣殿',
    detail: '始建于唐贞观年间，背靠蟠龙山，面临柳江，是祭祀万世师表孔子的神圣殿堂。红墙黄瓦、飞檐斗拱，尽显中国古典建筑之美。每年春秋两季的祭孔大典庄严肃穆，吸引了无数文化爱好者前来观礼。',
    tag: '历史人文', gradient: 'linear-gradient(135deg, #083344, #0891b2)', rating: 4.7,
  },
  {
    image: imgYaobu, title: '窑埠古镇',
    desc: '西汉起源的古老商埠，岭南建筑风格',
    detail: '起源于西汉时期，曾是柳江沿岸繁华的商埠码头。青石板路、骑楼建筑、岭南风格的马头墙，处处透着历史的沧桑。如今古镇焕发新生，酒吧、茶馆、手作店铺林立，成为年轻人最爱的夜游打卡地。',
    tag: '古镇街区', gradient: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', rating: 4.8,
  },
  {
    image: imgWenhuiqiao, title: '文慧桥',
    desc: '柳江上最美跨江大桥，夜景打卡地',
    detail: '横跨柳江的现代化大桥，流线型拱形结构优美灵动。每当华灯初上，桥身被金色灯光勾勒出迷人轮廓，倒影在江面摇曳生姿，是摄影师最爱的夜景取景点，被誉为柳江上最美的跨江大桥。',
    tag: '城市地标', gradient: 'linear-gradient(135deg, #1e3a5f, #0ea5e9)', rating: 4.6,
  },
  {
    image: imgBaishaqiao, title: '白沙大桥',
    desc: '现代钢桁架桥，夜晚灯光秀绚丽夺目',
    detail: '现代钢桁架结构的过江通道，简洁有力却又不失优雅。入夜后，桥体上演精彩的灯光秀，色彩变幻如同流动的彩虹，与江面倒影交相辉映，成为柳江夜景的又一亮点，令人流连忘返。',
    tag: '城市地标', gradient: 'linear-gradient(135deg, #075985, #0284c7)', rating: 4.5,
  },
  {
    image: imgGongjiao, title: '柳江水上公交',
    desc: '3元船票体验"平民邮轮"，水上视角看柳州',
    detail: '只需3元船票就能体验"平民邮轮"的独特乐趣。从水上视角饱览柳江两岸风光，蟠龙山、文庙、古镇、大桥尽收眼底。水上公交共有2条线路，1号线全程约35分钟途经百里柳江最精华段，2号线约20分钟。每日7:00-17:30运营，每30分钟一班，微信支付宝均可扫码。',
    tag: '特色体验', gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)', rating: 4.9,
  },
  {
    image: imgFenghuangling, title: '凤凰岭大桥',
    desc: '侗族鼓楼造型，紫荆花季最美的桥',
    detail: '凤凰岭大桥是柳州最年轻也最具民族特色的大桥，主塔采用侗族鼓楼造型，五个桥塔高低错落，寓意"五谷丰登"。每年3-4月紫荆花季，大桥两侧粉白花海与鼓楼造型交相辉映，成为柳州最热门的拍照打卡地。',
    tag: '城市地标', gradient: 'linear-gradient(135deg, #155e75, #22d3ee)', rating: 4.7,
  },
  {
    image: imgGuangya, title: '广雅大桥',
    desc: '夜景灯光秀，与文慧桥遥相呼应',
    detail: '广雅大桥是连接柳州市中心与柳南片区的关键过江通道，斜拉索结构简洁有力。夜幕降临后，桥体上演多彩灯光秀，色彩随音乐节奏变换，与江面粼粼波光相映成趣。从文慧桥远眺广雅大桥，两座大桥的灯光秀遥相呼应，共同构成柳江夜景的双子地标。',
    tag: '城市地标', gradient: 'linear-gradient(135deg, #164e63, #38bdf8)', rating: 4.6,
  },
]

/* ===== 水上公交 & 夜游时刻表(2026年最新数据) ===== */
const schedule = [
  { type: '日间水上公交', time: '7:00 — 17:30（每30分钟一班）', price: '¥3 / 人', duration: '约30~35 分钟', route: '1号线精华段', color: 'linear-gradient(135deg, #0ea5e9, #06b6d4)' },
  { type: '柳江音乐喷泉', time: '20:00 / 21:00（每场15分钟）', price: '免费观看', duration: '约15 分钟', route: '江面升降浮式喷泉', color: 'linear-gradient(135deg, #7c3aed, #a855f7)' },
  { type: '百里柳江夜游', time: '19:30 / 20:30（建议提前30分钟到场）', price: '约 ¥68 / 人', duration: '约60 分钟', route: '东堤码头→白沙大桥折返', color: 'linear-gradient(135deg, #f59e0b, #ea580c)' },
]

/* ===== CTA 路线卡片 ===== */
const routeCards = [
  {
    title: '日间探索线', desc: '白天精华，一站式打卡柳江地标', tag: '推荐',
    gradient: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)',
    steps: [
      { time: '08:30', text: '马鞍山公园登顶·俯瞰柳州全景' },
      { time: '10:00', text: '柳江水上公交 1号线·水上观景' },
      { time: '12:00', text: '五星街·地道螺蛳粉午餐' },
      { time: '14:00', text: '龙潭公园漫步·天然氧吧' },
      { time: '17:00', text: '窑埠古镇·青砖黛瓦岭南风情' },
    ],
  },
  {
    title: '夜景精华线', desc: '夜游百里柳江，灯光璀璨', tag: '必玩',
    gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    steps: [
      { time: '18:30', text: '窑埠古镇·红灯笼亮起' },
      { time: '19:30', text: '东堤码头登船·百里柳江夜游' },
      { time: '20:00', text: '江面音乐喷泉·百米水柱灯光秀' },
      { time: '20:40', text: '蟠龙山瀑布群·七彩灯光水幕' },
      { time: '21:30', text: '文慧桥夜景·星河倒影打卡' },
    ],
  },
  {
    title: '水上公交线', desc: '3元船票，平民邮轮游柳江', tag: '省心',
    gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    steps: [
      { time: '09:00', text: '南车渡码头·1号线上行出发' },
      { time: '09:15', text: '金沙角·柳江\"心脏地带\"' },
      { time: '09:25', text: '东门·古城墙遗址' },
      { time: '09:35', text: '南车渡码头·返程下船' },
      { time: '10:00', text: '步行至文庙·探访千年学府' },
    ],
  },
]

const routeModalVisible = ref(false)
const currentRoute = ref(null)

function openDetail(spot) {
  currentSpot.value = spot
  showModal.value = true
}

function openRouteCard(route) {
  currentRoute.value = route
  routeModalVisible.value = true
}
</script>

<template>
  <div class="liujiang-page pt-14 md:pt-16">
    <!-- ===== 顶部 Banner ===== -->
    <section
      class="relative flex items-center justify-center overflow-hidden"
      :style="{ backgroundImage: `url(${imgNight})`, backgroundSize: 'cover', backgroundPosition: 'center 65%', minHeight: '420px' }"
    >
      <div class="absolute inset-0 bg-gradient-to-b from-sky-900/40 via-sky-900/30 to-sky-900/60" />
      <!-- 装饰圆 -->
      <div class="absolute top-[-80px] right-[-60px] w-72 h-72 rounded-full bg-white/10" />
      <div class="absolute bottom-[-40px] left-[-40px] w-48 h-48 rounded-full bg-white/8" />

      <div class="relative z-10 text-center px-5">
        <h1 class="text-4xl md:text-5xl font-extrabold text-white tracking-wide mb-4 drop-shadow-lg">
          柳江<span class="text-sky-300">·</span>百里画卷
        </h1>
        <p class="text-base md:text-lg text-sky-50/90 max-w-2xl mx-auto leading-relaxed">
          百里柳江是柳州的城市灵魂，核心江段全长8.7公里，串联城市最美的风景线
        </p>
        <div class="mt-8 flex justify-center gap-2">
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/15 text-sky-100 backdrop-blur-sm border border-white/10">船游柳江</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/15 text-sky-100 backdrop-blur-sm border border-white/10">夜景璀璨</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/15 text-sky-100 backdrop-blur-sm border border-white/10">百里画卷</span>
        </div>
      </div>
    </section>

    <!-- ===== 柳江简介区 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="flex flex-col md:flex-row items-center gap-10">
        <!-- 左侧实景图 -->
        <div class="w-full md:w-1/2 shrink-0">
          <div class="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            <img :src="imgPanorama" alt="百里柳江全景" class="w-full h-full object-cover" />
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

    <!-- ===== 柳江景点卡片(实景图) ===== -->
    <section id="spots" class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">柳江沿线必游景点</h2>
        <p class="text-slate-500">八处精华，饱览百里柳江的山水人文之美</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="spot in spots"
          :key="spot.title"
          class="spot-card group cursor-pointer"
          :style="{ backgroundImage: `url(${spot.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
          @click="openDetail(spot)"
        >
          <div class="spot-overlay" />
          <span class="spot-tag">{{ spot.tag }}</span>
          <div class="spot-content">
            <h3 class="spot-title">{{ spot.title }}</h3>
            <p class="spot-desc">{{ spot.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 船游时刻表(2026网络数据) ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">水上公交 &amp; 夜游时刻表</h2>
        <p class="text-slate-500">2026年最新数据 · 以东堤/南车渡码头现场公布为准</p>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="hidden md:grid grid-cols-5 gap-0 bg-sky-50 border-b border-sky-100 text-sm font-bold text-sky-900">
          <div class="px-6 py-4">班次类型</div>
          <div class="px-6 py-4">运营时间</div>
          <div class="px-6 py-4">票价</div>
          <div class="px-6 py-4">时长</div>
          <div class="px-6 py-4">路线</div>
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
            <span class="font-bold text-slate-800 text-sm">{{ s.time }}</span>
          </div>
          <div class="schedule-cell">
            <span class="schedule-cell-label md:hidden">票价</span>
            <span :class="s.price.includes('免费') ? 'text-emerald-600 font-bold' : 'text-cyan-600 font-bold'">{{ s.price }}</span>
          </div>
          <div class="schedule-cell">
            <span class="schedule-cell-label md:hidden">时长</span>
            <span class="text-slate-600">{{ s.duration }}</span>
          </div>
          <div class="schedule-cell">
            <span class="schedule-cell-label md:hidden">路线</span>
            <span class="text-sky-600 text-sm font-medium">{{ s.route }}</span>
          </div>
        </div>
      </div>

      <p class="text-xs text-slate-400 text-center mt-4">
        * 水上公交: 南车渡码头 / 东堤码头均可登船 · 每班限乘32人(含儿童) · 支持微信支付宝扫码 · 现役军人免费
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

    <!-- ===== 底部 CTA: 柳江路线动画演示 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
      <div class="rounded-3xl p-8 md:p-14 bg-gradient-to-br from-sky-50 via-white to-blue-50 border border-sky-100 shadow-lg shadow-sky-100/50">

        <!-- 标题 -->
        <div class="text-center mb-10">
          <h2 class="text-2xl md:text-4xl font-extrabold text-slate-800 mb-3">
            准备好了吗？百里柳江正等着你
          </h2>
          <p class="text-slate-500 max-w-lg mx-auto text-base">
            三条经典路线，带你领略柳江最美风景
          </p>
        </div>

        <!-- SVG 河流路线动画 -->
        <div class="flex justify-center mb-12 overflow-hidden">
          <svg class="river-svg" viewBox="0 0 720 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- 河流路径 -->
            <path class="river-path"
              d="M10 60 C60 20, 100 100, 150 60 C200 20, 240 100, 290 60 C340 20, 380 100, 430 60 C480 20, 520 100, 570 60 C620 20, 660 100, 710 60"
              stroke="#7dd3fc" stroke-width="3" fill="none" stroke-linecap="round"
            />
            <!-- 发光路径 -->
            <path class="river-glow"
              d="M10 60 C60 20, 100 100, 150 60 C200 20, 240 100, 290 60 C340 20, 380 100, 430 60 C480 20, 520 100, 570 60 C620 20, 660 100, 710 60"
              stroke="#0ea5e9" stroke-width="2" fill="none" stroke-linecap="round"
            />
            <!-- 动画船/圆点 -->
            <circle class="boat-dot boat-1" cx="0" cy="60" r="6" fill="#0ea5e9" opacity="0.8" />
            <circle class="boat-dot boat-2" cx="0" cy="60" r="5" fill="#38bdf8" opacity="0.6" />
            <circle class="boat-dot boat-3" cx="0" cy="60" r="4" fill="#7dd3fc" opacity="0.5" />

            <!-- 地标圆点 -->
            <circle cx="150" cy="60" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="150" y="48" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">起点·东堤</text>

            <circle cx="290" cy="60" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="290" y="48" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">蟠龙山</text>

            <circle cx="430" cy="60" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="430" y="48" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">窑埠古镇</text>

            <circle cx="570" cy="60" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="570" y="48" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">文慧桥</text>
          </svg>
        </div>

        <!-- 3列路线步骤卡 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(r, ri) in routeCards"
            :key="r.title"
            class="animate__animated animate__fadeInUp route-card-new"
            :style="{ animationDelay: ri * 0.2 + 's' }"
            @click="openRouteCard(r)"
          >
            <!-- 路线编号 -->
            <div class="route-num" :style="{ background: r.gradient }">0{{ ri + 1 }}</div>

            <!-- 标题 -->
            <div class="route-header">
              <span class="route-badge">{{ r.tag }}</span>
              <h4 class="route-name">{{ r.title }}</h4>
              <p class="route-sub">{{ r.desc }}</p>
            </div>

            <!-- 步骤预览 -->
            <div class="route-steps-preview">
              <div v-for="(s, si) in r.steps" :key="si" class="step-dot-row">
                <div class="step-dot-mini" />
                <span class="step-text-mini">{{ s.text.length > 16 ? s.text.slice(0, 16) + '…' : s.text }}</span>
              </div>
            </div>

            <!-- 底部动作 -->
            <div class="route-action">
              查看完整路线
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>
        </div>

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

    <!-- ===== CardRouteModal(路线动画) ===== -->
    <CardRouteModal v-model="routeModalVisible" v-bind="currentRoute || {}" />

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
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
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
  background: linear-gradient(135deg, #0284c7, #0ea5e9);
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
    grid-template-columns: 1.2fr 2fr 1fr 0.9fr 1.2fr;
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

/* ===== SVG 河流路线动画 ===== */
.river-svg {
  width: 100%;
  max-width: 680px;
  height: auto;
}

.river-path {
  stroke-dasharray: 1200;
  stroke-dashoffset: 1200;
  animation: drawRiver 3s ease-in-out forwards;
}

.river-glow {
  stroke-dasharray: 1200;
  stroke-dashoffset: 1200;
  animation: drawRiver 3s ease-in-out 0.3s forwards;
  filter: blur(1px);
}

@keyframes drawRiver {
  to { stroke-dashoffset: 0; }
}

/* 船/圆点浮动动画 */
.boat-dot { animation: boatFloat 5s ease-in-out infinite; }
.boat-1 { animation-delay: 0s; }
.boat-2 { animation-delay: 1.5s; }
.boat-3 { animation-delay: 3s; }

@keyframes boatFloat {
  0%   { transform: translate(0px, 0px); opacity: 0.3; }
  25%  { transform: translate(180px, -20px); opacity: 1; }
  50%  { transform: translate(360px, 5px); opacity: 1; }
  75%  { transform: translate(540px, -15px); opacity: 0.8; }
  100% { transform: translate(720px, 0px); opacity: 0.2; }
}

/* ===== 新路线卡片(浅色) ===== */
.route-card-new {
  background: #fff;
  border: 1px solid #e0f2fe;
  border-radius: 20px;
  padding: 28px 24px 24px;
  cursor: pointer;
  transition: all 0.35s ease;
  box-shadow: 0 2px 12px rgba(14, 165, 233, 0.06);
  display: flex;
  flex-direction: column;
  min-height: 320px;
}
.route-card-new:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(14, 165, 233, 0.15);
  border-color: #7dd3fc;
}

.route-num {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  color: #fff;
  font-size: 18px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.route-header { margin-bottom: 18px; }
.route-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  color: #0284c7;
  background: #e0f2fe;
  margin-bottom: 8px;
}
.route-name {
  font-size: 19px;
  font-weight: 800;
  color: #0c4a6e;
  margin-bottom: 4px;
}
.route-sub {
  font-size: 13px;
  color: #64748b;
  line-height: 1.5;
}

.route-steps-preview {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}
.step-dot-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.step-dot-mini {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #7dd3fc;
  flex-shrink: 0;
}
.step-text-mini {
  font-size: 12px;
  color: #64748b;
  line-height: 1.3;
}

.route-action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #0ea5e9;
  padding-top: 14px;
  border-top: 1px solid #e0f2fe;
  transition: gap 0.3s;
}
.route-card-new:hover .route-action {
  gap: 10px;
  color: #0284c7;
}
</style>
