<script setup>
import { ref } from 'vue'
import seasonZijing from '@/assets/images/season-zijing.jpg'
import seasonPiaoliu from '@/assets/images/season-piaoliu.png'
import seasonLongtan from '@/assets/images/season-longtan.jpg'
import seasonGuzhen from '@/assets/images/season-guzhen.jpg'
import seasonQiuyue from '@/assets/images/season-qiuyue.jpg'
import seasonYusan from '@/assets/images/season-yusan.jpg'
import CardModal from '@/components/CardModal.vue'

const seasons = [
  {
    image: seasonZijing,
    tag: '4月最佳', title: '紫荆花季',
    desc: '每年四月，28万株紫荆花盛开全城，粉白花海如云似霞',
    detail: '柳州被誉为"紫荆花城"，全市种植洋紫荆超过28万株。每年3月中旬至4月为盛花期，沿江两岸数万株紫荆齐放，形成20多公里的粉紫色花海长廊。最佳观赏路线从环江滨水大道至凤凰岭大桥，花瓣随风飘落如雨，与碧绿柳江、青翠山峦交相辉映。柳州每年举办紫荆花马拉松等主题活动，将花海与城市地标串联。',
    rating: 4.9, gradient: 'linear-gradient(135deg, #db2777, #f472b6)',
  },
  {
    image: seasonPiaoliu,
    tag: '6-8月', title: '夏季漂流',
    desc: '融水贝江漂流，穿越原始森林峡谷，畅享清凉一夏',
    detail: '融水贝江是柳州避暑天堂，江水碧绿如翡翠，两岸原始森林覆盖率极高，盛夏气温比市区低5-8℃。乘坐竹筏顺流而下，途经望夫岩、仙池、石门洞等天然奇观，全程约2小时。沿途设有苗族旅游村寨，可体验苗家迎宾酒、芦笙舞等少数民族风情。漂流结束后可顺游双龙沟原始森林和梦呜苗寨，感受玻璃桥和高空滑索的刺激。',
    rating: 4.7, gradient: 'linear-gradient(135deg, #2563eb, #60a5fa)',
  },
  {
    image: seasonLongtan,
    tag: '7-9月', title: '龙潭避暑',
    desc: '喀斯特峰林间的天然空调，碧潭戏水、林荫漫步',
    detail: '龙潭公园是柳州城中天然喀斯特园林，核心景区以龙潭为中心，碧水清澈见底，四周奇峰环抱如天然屏风。园内植被茂密，古树参天，夏季温度恒定在25℃左右，是市民最爱的避暑胜地。沿湖建有完善的栈道体系，全程约4公里，途经风雨桥、镜湖、卧虎山等景点。雨后初晴时，山峰云雾缭绕与碧水倒影相映，是摄影的黄金时刻。',
    rating: 4.8, gradient: 'linear-gradient(135deg, #059669, #34d399)',
  },
  {
    image: seasonGuzhen,
    tag: '10-11月', title: '秋游古镇',
    desc: '窑埠古镇秋意浓，青砖黛瓦与红灯笼交织出诗意的岭南画卷',
    detail: '窑埠古镇历史悠久，可追溯至西汉元鼎六年，是柳州现存最古老的商埠之一。古镇建筑由清华大学设计，采用明清及民国岭南民居风格，保留骑楼符号。秋日漫步石板街巷，青砖黛瓦在暖阳下散发古朴韵味，沿街分布着非遗文化展馆、侗族大歌表演、螺蛳粉非遗体验馆等。夜幕降临后红灯笼亮起，古镇瞬间化身为柳州最美夜景打卡地。',
    rating: 4.7, gradient: 'linear-gradient(135deg, #d97706, #fbbf24)',
  },
  {
    image: seasonQiuyue,
    tag: '9-10月', title: '柳江秋月',
    desc: '中秋月夜，乘船夜游柳江，两岸灯火与皓月同辉',
    detail: '中秋时节的柳江夜游是不可错过的浪漫体验。从东堤码头登船，沿8.7公里核心江段航行，穿越文惠桥、白沙大桥等跨江地标。月光洒在江面，与蟠龙山瀑布群的灯光秀交相辉映，形成星河坠入人间的奇景。亚洲最大的江面升降浮式音乐喷泉在中秋当晚还会特别编排曲目，配合超级月亮成为摄影爱好者的年度盛宴。水上公交仅需3元即可体验。',
    rating: 4.9, gradient: 'linear-gradient(135deg, #7c3aed, #c4b5fd)',
  },
  {
    image: seasonYusan,
    tag: '全年', title: '博物馆花伞',
    desc: '柳州博物馆油纸伞艺术展，非遗之美在此绽放',
    detail: '柳州博物馆为国家二级博物馆，馆藏文物6万余件。最惊艳的当属三楼"花伞雨"装置——数百把五彩斑斓的手绘油纸伞从高空垂落，形成绚丽的"伞河"，是柳州最热的网红打卡点。博物馆一层展示古生物化石和柳州白莲洞石器时代遗址，二层设历史文化和少数民族展厅。免费参观，建议工作日前往避开人流，二楼转角处是拍摄油纸伞的最佳机位。',
    rating: 4.6, gradient: 'linear-gradient(135deg, #0891b2, #67e8f9)',
  },
]

const modalVisible = ref(false)
const currentItem = ref(null)

function openModal(item) {
  currentItem.value = item
  modalVisible.value = true
}
</script>

<template>
  <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
    <div class="mb-8">
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800">当季精选</h2>
      <p class="text-gray-500 mt-2 text-sm md:text-base">每个季节，柳州都有不一样的惊喜</p>
    </div>

    <div class="scroll-viewport">
      <div class="scroll-track">
        <div
          v-for="(s, i) in [...seasons, ...seasons]"
          :key="`${s.title}-${i}`"
          class="season-card"
          :style="s.image ? { backgroundImage: `url(${s.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: s.gradient }"
          @click="openModal(s)"
        >
          <span class="season-tag">{{ s.tag }}</span>
          <div class="season-body">
            <h3 class="season-title">{{ s.title }}</h3>
            <p class="season-desc">{{ s.desc }}</p>
          </div>
          <a href="#" class="season-more" @click.prevent>
            了解更多
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg>
          </a>
        </div>
      </div>
    </div>

    <CardModal v-model="modalVisible" v-bind="currentItem || {}" />
  </section>
</template>

<style scoped>
.scroll-viewport {
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
}
.scroll-track {
  display: flex;
  gap: 16px;
  width: max-content;
  animation: scrollLoop 45s linear infinite;
}
.season-card {
  position: relative;
  width: 280px; min-width: 280px; height: 220px;
  border-radius: 16px; padding: 24px 20px 20px;
  color: #fff;
  display: flex; flex-direction: column; justify-content: space-between;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow 0.35s ease;
}
.season-card::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 50%, rgba(0,0,0,0.1) 100%);
  pointer-events: none;
}
.season-card:hover { box-shadow: 0 12px 32px rgba(0,0,0,0.2); }
.season-tag {
  position: relative; z-index: 2; align-self: flex-start;
  padding: 4px 10px; border-radius: 20px;
  font-size: 11px; font-weight: 600; color: #fff;
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
}
.season-body { position: relative; z-index: 2; }
.season-title { font-size: 18px; font-weight: 700; margin-bottom: 4px; }
.season-desc { font-size: 12px; color: rgba(255,255,255,0.85); line-height: 1.5; }
.season-more {
  position: relative; z-index: 2; align-self: flex-end;
  display: inline-flex; align-items: center; gap: 4px;
  font-size: 12px; font-weight: 500; color: rgba(255,255,255,0.7);
  text-decoration: none; transition: all 0.25s;
}
.season-more:hover { color: #fff; gap: 8px; }
.season-more:hover svg { transform: translateX(2px); }
@keyframes scrollLoop { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
@media (max-width: 767px) { .season-card { width: 240px; min-width: 240px; height: 200px; } }
</style>
