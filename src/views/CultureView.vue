<script setup>
import { ref } from 'vue'
import CardModal from '@/components/CardModal.vue'

const showModal = ref(false)
const currentItem = ref({
  gradient: '',
  title: '',
  desc: '',
  detail: '',
  tag: '',
  rating: 0,
})

const ethnicGroups = [
  {
    gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    title: '壮族文化',
    desc: '广西最大的少数民族，三月三歌圩节，五色糯米饭和壮锦技艺',
    icon: 'zhuang',
  },
  {
    gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    title: '苗族风情',
    desc: '融水苗族自治县，芦笙舞、苗年节、百鸟衣银饰工艺',
    icon: 'miao',
  },
  {
    gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    title: '侗族建筑',
    desc: '三江侗族自治县，程阳风雨桥和鼓楼是世界建筑瑰宝',
    icon: 'dong',
  },
  {
    gradient: 'linear-gradient(135deg, #155e75, #0891b2)',
    title: '瑶族传统',
    desc: '盘王节、长鼓舞，服饰刺绣色彩斑斓',
    icon: 'yao',
  },
]

const heritageItems = [
  {
    gradient: 'linear-gradient(135deg, #164e63, #22d3ee)',
    title: '柳州螺蛳粉制作技艺',
    desc: '国家级非物质文化遗产，螺蛳熬汤与酸笋发酵的核心工艺',
    detail: '柳州螺蛳粉制作技艺于2021年入选第五批国家级非物质文化遗产代表性项目名录。其核心工艺在于螺蛳熬汤和酸笋发酵：精选鲜活螺蛳配以猪骨、八角、桂皮等多种香料，文火慢熬数小时，汤色红亮鲜香浓郁；酸笋则采用柳州当地大头甜笋，经传统工艺自然发酵，酸爽脆嫩。米粉选用优质大米制作，Q弹爽滑，配以腐竹、花生、木耳、黄花菜等多种配料，一碗粉品尽柳州烟火。螺蛳粉不仅是美食，更是柳州人世代相传的技艺与味觉记忆，承载着这座城市的文化基因。',
    tag: '国家级非遗',
    rating: 5.0,
  },
  {
    gradient: 'linear-gradient(135deg, #083344, #67e8f9)',
    title: '侗族大歌',
    desc: '世界级非物质文化遗产，无指挥无伴奏的多声部合唱',
    detail: '侗族大歌是侗族民间合唱的杰出代表，2009年被列入联合国教科文组织人类非物质文化遗产代表作名录。侗族大歌以多声部、无指挥、无伴奏为特点，声部之间和谐交织，宛如天籁。演唱时通常由一群人分成高低声部，低声部持续吟唱，高声部自由发挥，形成复调效果。歌词内容涉及历史传说、礼仪教化、男女爱情和自然风光，是侗族人民千百年来传承下来的文化瑰宝。在柳州三江侗族自治县，每逢节庆和重要日子，侗家人便相聚鼓楼之下，唱起悠扬的大歌，传承着民族的精神与智慧。',
    tag: '世界级非遗',
    rating: 5.0,
  },
  {
    gradient: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)',
    title: '苗族银饰锻造',
    desc: '苗家银匠纯手工打造，每件银饰都是独一无二的艺术品',
    detail: '苗族银饰锻造技艺源远流长，苗家人视银饰为富贵和吉祥的象征。在柳州融水苗族自治县，银匠们以纯手工方式将银块熔炼、锤打、拉丝、编花、镶嵌，经过数十道工序精心打造出精美的头饰、项圈、手镯和衣饰。苗族银饰造型丰富多样，常见龙凤、蝴蝶、花卉等自然图案，寓意吉祥平安。其中银匠师傅通过熔银、锻打、拉丝、掐丝、炸珠、镶嵌等传统技法，使每件银饰都成为独一无二的艺术品，充分展现了苗族人民的智慧与审美追求。',
    tag: '传统技艺',
    rating: 4.9,
  },
]

const festivals = [
  {
    name: '三月三歌圩',
    desc: '广西传统歌节，对歌传情、抛绣球、吃五色糯米饭，歌舞盛会',
    gradient: 'linear-gradient(135deg, #164e63, #38bdf8)',
  },
  {
    name: '苗年节',
    desc: '苗族新年，芦笙踩堂舞、斗牛比赛，融水苗乡最盛大的节日',
    gradient: 'linear-gradient(135deg, #083344, #22d3ee)',
  },
  {
    name: '盘王节',
    desc: '瑶族祭祀先祖盘王的传统节日，长鼓舞与盘王大歌庄重多彩',
    gradient: 'linear-gradient(135deg, #155e75, #0891b2)',
  },
  {
    name: '紫荆花节',
    desc: '每年四月柳州满城紫荆花开，花海如潮，是最美的城市名片',
    gradient: 'linear-gradient(135deg, #0e7490, #a5f3fc)',
  },
]

function openDetail(item) {
  currentItem.value = item
  showModal.value = true
}

/* ===== 底部 CTA: 文化路线卡片 ===== */
const cultureRouteCards = [
  {
    emoji: '🎭', title: '非遗探秘', desc: '走进柳州非遗，感受千年技艺传承',
    tag: '必看', gradient: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
    target: 'culture-ethnic',
    steps: ['侗族大歌 UNESCO非遗', '苗族银饰锻造工艺', '螺蛳粉制作技艺', '油纸伞艺术展', '柳州博物馆深度游'],
  },
  {
    emoji: '🏯', title: '民族风情', desc: '壮苗侗瑶，多彩民族文化之旅',
    tag: '体验', gradient: 'linear-gradient(135deg, #075985, #0284c7)',
    target: 'culture-ethnic',
    steps: ['程阳八寨侗寨鼓楼', '融水苗寨芦笙舞', '三月三歌圩对歌', '瑶族盘王节庆典', '多民族美食共赏'],
  },
  {
    emoji: '📜', title: '历史寻踪', desc: '从柳宗元到刘三姐，千年文脉',
    tag: '人文', gradient: 'linear-gradient(135deg, #0e7490, #06b6d4)',
    target: 'culture-ethnic',
    steps: ['柳侯祠拜谒柳宗元', '鱼峰山刘三姐传歌', '柳州文庙祭祀大典', '白莲洞史前遗址', '柳州工业博物馆'],
  },
]

function goToSection(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="culture-page pt-14 md:pt-16">
    <!-- ===== 顶部 Banner ===== -->
    <section
      class="relative flex items-center justify-center overflow-hidden"
      style="background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 25%, #0ea5e9 55%, #0891b2 85%, #083344 100%); min-height: 420px;"
    >
      <!-- 装饰圆 -->
      <div class="absolute top-[-80px] right-[-60px] w-72 h-72 rounded-full bg-white/15" />
      <div class="absolute bottom-[-40px] left-[-40px] w-48 h-48 rounded-full bg-white/10" />
      <div class="absolute top-1/3 right-1/4 w-20 h-20 rounded-full bg-white/8" />

      <!-- 装饰线条 -->
      <div class="absolute left-0 right-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-sky-300/50 to-transparent" />

      <div class="relative z-10 text-center px-5">
        <h1 class="text-4xl md:text-5xl font-extrabold text-white tracking-wide mb-4 drop-shadow-lg">
          文化<span class="text-sky-300">柳州</span>
        </h1>
        <p class="text-base md:text-lg text-sky-100 max-w-2xl mx-auto leading-relaxed">
          多元民族交融，千年历史沉淀
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-2">
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/15 text-sky-100 backdrop-blur-sm border border-white/10">民族文化</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/15 text-sky-100 backdrop-blur-sm border border-white/10">非遗传承</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/15 text-sky-100 backdrop-blur-sm border border-white/10">历史名人</span>
          <span class="px-4 py-1.5 rounded-full text-sm font-medium bg-white/15 text-sky-100 backdrop-blur-sm border border-white/10">民俗节庆</span>
        </div>
      </div>
    </section>

    <!-- ===== 民族文化区 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">多元民族文化</h2>
        <p class="text-slate-500">柳州是多民族聚居地，各民族和睦相处，共同创造了灿烂的文化</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div
          v-for="group in ethnicGroups"
          :key="group.title"
          class="ethnic-card"
          :style="{ background: group.gradient }"
        >
          <div class="ethnic-overlay" />
          <div class="ethnic-icon">
            <!-- 壮族 -->
            <svg v-if="group.icon === 'zhuang'" class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
            </svg>
            <!-- 苗族 -->
            <svg v-else-if="group.icon === 'miao'" class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 0 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            </svg>
            <!-- 侗族 -->
            <svg v-else-if="group.icon === 'dong'" class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
            </svg>
            <!-- 瑶族 -->
            <svg v-else-if="group.icon === 'yao'" class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M11.412 15.655 9.75 21.75l3.745-4.012M9.75 21.75l1.662-6.095m3.176 1.005a.75.75 0 0 1-.137 1.48 75.77 75.77 0 0 1-7.423 0 .75.75 0 0 1-.137-1.48l1.78-.591M12 2.25v6m0 0c1.26 0 2.25 1.008 2.25 2.25S13.26 12.75 12 12.75 9.75 11.742 9.75 10.5 10.74 8.25 12 8.25Z" />
            </svg>
          </div>
          <div class="ethnic-content">
            <h3 class="ethnic-title">{{ group.title }}</h3>
            <p class="ethnic-desc">{{ group.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 非遗项目区 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">非物质文化遗产</h2>
        <p class="text-slate-500">柳州拥有多项国家级和世界级非遗项目，传承千年的文化瑰宝</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="item in heritageItems"
          :key="item.title"
          class="heritage-card group cursor-pointer"
          @click="openDetail(item)"
        >
          <div class="heritage-bg" :style="{ background: item.gradient }" />
          <div class="heritage-overlay" />
          <span class="heritage-tag">{{ item.tag }}</span>
          <div class="heritage-content">
            <h3 class="heritage-title">{{ item.title }}</h3>
            <p class="heritage-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 历史名人区 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">历史名人</h2>
        <p class="text-slate-500">柳州的人文历史中，群星璀璨，留下了深远的文化印记</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="historian-card">
          <div class="historian-grad" style="background: linear-gradient(135deg, #0c4a6e, #0369a1);" />
          <div class="historian-content">
            <div class="historian-header">
              <div class="historian-avatar" style="background: linear-gradient(135deg, #0284c7, #0ea5e9);">
                <svg class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <div>
                <h3 class="historian-name">柳宗元</h3>
                <p class="historian-tagline">唐宋八大家之一 · 柳州刺史</p>
              </div>
            </div>
            <p class="historian-desc">
              唐代著名文学家、思想家柳宗元因参与永贞革新失败，被贬谪至柳州任刺史。在柳州期间，他致力于兴办教育、破除迷信、释放奴婢，为柳州的发展做出了重要贡献。柳宗元在柳州留下了大量诗文，如《登柳州城楼寄漳汀封连四州》等传世名篇。柳州人民尊敬地称他为"柳柳州"，在柳侯祠世代纪念这位为柳州播撒文明种子的文学家与政治家。
            </p>
          </div>
        </div>

        <div class="historian-card">
          <div class="historian-grad" style="background: linear-gradient(135deg, #075985, #0891b2);" />
          <div class="historian-content">
            <div class="historian-header">
              <div class="historian-avatar" style="background: linear-gradient(135deg, #06b6d4, #22d3ee);">
                <svg class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 0 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z" />
                </svg>
              </div>
              <div>
                <h3 class="historian-name">刘三姐</h3>
                <p class="historian-tagline">歌仙 · 山歌文化象征</p>
              </div>
            </div>
            <p class="historian-desc">
              刘三姐是广西壮族的民间传说人物，被誉为"歌仙"，是山歌文化的精神象征。相传刘三姐聪慧过人，歌喉婉转，能出口成歌，以山歌为武器反抗压迫、赞美生活。柳江流域广泛流传着刘三姐的传说，柳州鱼峰山更是与刘三姐传说密切相关，每逢三月三，人们在鱼峰山下对歌，传承着千年的山歌文化。刘三姐的形象已超越地域，成为整个广西乃至中国南方的文化符号。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 民俗节庆区 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">民俗节庆</h2>
        <p class="text-slate-500">一年四季，柳州都有精彩纷呈的民族节庆活动</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="festival in festivals"
          :key="festival.name"
          class="festival-card"
        >
          <div class="festival-bar" :style="{ background: festival.gradient }" />
          <div class="festival-body">
            <h3 class="festival-name">{{ festival.name }}</h3>
            <p class="festival-desc">{{ festival.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 底部 CTA: 文化路线动画演示 ===== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
      <div class="rounded-3xl p-8 md:p-14 bg-gradient-to-br from-sky-50 via-white to-blue-50 border border-sky-100 shadow-lg shadow-sky-100/50">

        <div class="text-center mb-10">
          <h2 class="text-2xl md:text-4xl font-extrabold text-slate-800 mb-3">
            沉浸柳州,体验千年文化
          </h2>
          <p class="text-slate-500 max-w-lg mx-auto text-base">
            从侗族大歌到螺蛳粉非遗,亲手触摸这座城市的文化脉搏
          </p>
        </div>

        <!-- SVG 文化路线动画 -->
        <div class="flex justify-center mb-12 overflow-hidden">
          <svg class="river-svg" viewBox="0 0 720 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path class="river-path" d="M10 50 C80 10, 150 90, 230 50 C310 10, 370 90, 450 50 C530 10, 590 90, 710 50" stroke="#7dd3fc" stroke-width="3" fill="none" stroke-linecap="round" />
            <path class="river-glow" d="M10 50 C80 10, 150 90, 230 50 C310 10, 370 90, 450 50 C530 10, 590 90, 710 50" stroke="#0ea5e9" stroke-width="2" fill="none" stroke-linecap="round" />
            <circle class="boat-dot boat-1" cx="0" cy="50" r="6" fill="#0ea5e9" opacity="0.8" />
            <circle class="boat-dot boat-2" cx="0" cy="50" r="5" fill="#38bdf8" opacity="0.6" />
            <circle class="boat-dot boat-3" cx="0" cy="50" r="4" fill="#7dd3fc" opacity="0.5" />
            <circle cx="130" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="130" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">侗族大歌</text>
            <circle cx="330" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="330" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">程阳八寨</text>
            <circle cx="530" cy="50" r="5" fill="#fff" stroke="#0ea5e9" stroke-width="2.5" />
            <text x="530" y="36" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">三月三歌圩</text>
          </svg>
        </div>

        <!-- 3列文化路线卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(card, ci) in cultureRouteCards"
            :key="card.title"
            class="animate__animated animate__fadeInUp route-card-new"
            :style="{ animationDelay: ci * 0.2 + 's' }"
            @click="goToSection(card.target)"
          >
            <div class="route-num" :style="{ background: card.gradient }">{{ card.emoji }}</div>
            <div class="route-header">
              <span class="route-badge">{{ card.tag }}</span>
              <h4 class="route-name">{{ card.title }}</h4>
              <p class="route-sub">{{ card.desc }}</p>
            </div>
            <div class="route-steps-preview">
              <div v-for="(s, si) in card.steps" :key="si" class="step-dot-row">
                <div class="step-dot-mini" />
                <span class="step-text-mini">{{ s }}</span>
              </div>
            </div>
            <div class="route-action">开始探索 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
          </div>
        </div>

      </div>
    </section>

    <!-- ===== CardModal ===== -->
    <CardModal
      v-model="showModal"
      :gradient="currentItem.gradient"
      :title="currentItem.title"
      :desc="currentItem.desc"
      :detail="currentItem.detail"
      :tag="currentItem.tag"
      :rating="currentItem.rating"
    />

    <!-- 回到顶部 -->
    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* ===== 民族文化卡片 ===== */
.ethnic-card {
  position: relative;
  height: 220px;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.ethnic-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
}

.ethnic-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.15) 0%,
    rgba(0, 0, 0, 0.35) 100%
  );
  pointer-events: none;
}

.ethnic-icon {
  position: relative;
  z-index: 2;
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.ethnic-content {
  position: relative;
  z-index: 2;
  min-width: 0;
}

.ethnic-title {
  font-size: 20px;
  font-weight: 800;
  color: #fff;
  margin-bottom: 6px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.ethnic-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.92);
  line-height: 1.5;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
}

/* ===== 非遗卡片 ===== */
.heritage-card {
  position: relative;
  height: 220px;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.heritage-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
}

.heritage-bg {
  position: absolute;
  inset: 0;
}

.heritage-overlay {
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

.heritage-tag {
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

.heritage-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 2;
  padding: 16px;
}

.heritage-title {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
}

.heritage-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.4;
}

/* ===== 历史名人卡片 ===== */
.historian-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
  border: 1px solid #e2e8f0;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.historian-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
}

.historian-grad {
  height: 6px;
}

.historian-content {
  padding: 28px;
}

.historian-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}

.historian-avatar {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.historian-name {
  font-size: 20px;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 2px;
}

.historian-tagline {
  font-size: 13px;
  color: #64748b;
}

.historian-desc {
  font-size: 15px;
  color: #475569;
  line-height: 1.85;
}

/* ===== 民俗节庆卡片 ===== */
.festival-card {
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  border: 1px solid #e2e8f0;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.festival-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.festival-bar {
  height: 5px;
}

.festival-body {
  padding: 20px;
}

.festival-name {
  font-size: 17px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 8px;
}

.festival-desc {
  font-size: 13px;
  color: #64748b;
  line-height: 1.6;
}

/* ===== SVG 动画 + CTA 卡片 ===== */
.river-svg { width: 100%; max-width: 680px; height: auto; }
.river-path { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: drawRiver 3s ease-in-out forwards; }
.river-glow { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: drawRiver 3s ease-in-out 0.3s forwards; filter: blur(1px); }
@keyframes drawRiver { to { stroke-dashoffset: 0; } }
.boat-dot { animation: boatFloat 5s ease-in-out infinite; }
.boat-1 { animation-delay: 0s; } .boat-2 { animation-delay: 1.5s; } .boat-3 { animation-delay: 3s; }
@keyframes boatFloat {
  0% { transform: translate(0px,0px); opacity:.3; } 25% { transform: translate(180px,-20px); opacity:1; }
  50% { transform: translate(360px,5px); opacity:1; } 75% { transform: translate(540px,-15px); opacity:.8; }
  100% { transform: translate(720px,0px); opacity:.2; }
}
.route-card-new { background:#fff; border:1px solid #e0f2fe; border-radius:20px; padding:28px 24px 24px; cursor:pointer; transition:all .35s; box-shadow:0 2px 12px rgba(14,165,233,.06); display:flex; flex-direction:column; min-height:320px; }
.route-card-new:hover { transform:translateY(-6px); box-shadow:0 12px 32px rgba(14,165,233,.15); border-color:#7dd3fc; }
.route-num { width:44px; height:44px; border-radius:14px; color:#fff; font-size:22px; font-weight:800; display:flex; align-items:center; justify-content:center; margin-bottom:16px; }
.route-header { margin-bottom:18px; } .route-badge { display:inline-block; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:700; color:#0284c7; background:#e0f2fe; margin-bottom:8px; }
.route-name { font-size:19px; font-weight:800; color:#0c4a6e; margin-bottom:4px; } .route-sub { font-size:13px; color:#64748b; line-height:1.5; }
.route-steps-preview { flex:1; display:flex; flex-direction:column; gap:10px; margin-bottom:18px; }
.step-dot-row { display:flex; align-items:center; gap:10px; } .step-dot-mini { width:8px; height:8px; border-radius:50%; background:#7dd3fc; flex-shrink:0; }
.step-text-mini { font-size:12px; color:#64748b; line-height:1.3; }
.route-action { display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:700; color:#0ea5e9; padding-top:14px; border-top:1px solid #e0f2fe; transition:gap .3s; }
.route-card-new:hover .route-action { gap:10px; color:#0284c7; }
</style>
