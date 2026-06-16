<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import CardModal from '@/components/CardModal.vue'

import cultureZhuang from '@/assets/images/culture-zhuang.jpg'
import cultureMiao from '@/assets/images/culture-miao.jpg'
import cultureDong from '@/assets/images/culture-dong.jpg'
import cultureYao from '@/assets/images/culture-yao.jpg'
import cultureLuosifen from '@/assets/images/culture-luosifen.jpg'
import cultureDongsong from '@/assets/images/culture-dongsong.jpg'
import cultureMiaosilver from '@/assets/images/culture-miaosilver.jpg'
import cultureOilpaper from '@/assets/images/culture-oilpaper.jpg'
import cultureLiuzongyuan from '@/assets/images/culture-liuzongyuan.jpg'
import cultureLiusanjie from '@/assets/images/culture-liusanjie.jpg'
import cultureFestSansan from '@/assets/images/culture-fest-sansan.jpg'
import cultureFestMiaonian from '@/assets/images/culture-fest-miaonian.jpg'
import cultureWenmiao from '@/assets/images/culture-wenmiao.jpg'
import culturePanlong from '@/assets/images/culture-panlong.jpg'
import cultureLiujiangNight from '@/assets/images/culture-liujiangnight.jpg'
import cultureZiyanjingfest from '@/assets/images/culture-ziyanjingfest.jpg'

/* 时间轴专用图 */
import tlWenmiao from '@/assets/images/tl-wenmiao.jpg'
import tlPanlong from '@/assets/images/tl-panlong.jpg'
import tlBaisha from '@/assets/images/tl-baisha.jpg'
import tlFenghuangling from '@/assets/images/tl-fenghuangling.jpg'
import tlLiujiangNight from '@/assets/images/tl-liujiang-night.jpg'
import tlLuosifenExp from '@/assets/images/tl-luosifen-exp.jpg'
import tlZiyanjingfest from '@/assets/images/tl-ziyanjingfest.jpg'
import tlLiujiangAutumn from '@/assets/images/tl-liujiang-autumn.jpg'
import tlLongtan2 from '@/assets/images/tl-longtan2.jpg'

const showModal = ref(false)
const currentItem = ref({})

function openDetail(item) {
  currentItem.value = item
  showModal.value = true
}

/* ===== Tab 切换 ===== */
const tabs = [
  { key: 'all', label: '全部', icon: '🌐' },
  { key: 'ethnic', label: '民族文化', icon: '🎵' },
  { key: 'heritage', label: '非遗技艺', icon: '🏺' },
  { key: 'figure', label: '历史名人', icon: '📜' },
  { key: 'festival', label: '民俗节庆', icon: '🎉' },
  { key: 'landmark', label: '文化地标', icon: '🏯' },
]
const activeTab = ref('all')

/* Tab 切换后重新观察新出现的元素 */
function switchTab(key) {
  activeTab.value = key
  nextTick(() => {
    reobserveNewElements()
  })
}

/* ===== 1. 民族文化(4 张) ===== */
const ethnicGroups = [
  {
    image: cultureZhuang, gradient: 'linear-gradient(135deg, #065f46 0%, #0d9488 100%)',
    title: '壮族', subtitle: 'Zhuang · 广西最大少数民族',
    desc: '三月三歌圩节、五色糯米饭、壮锦织造技艺',
    detail: '壮族是广西壮族自治区的主体民族,也是中国人口最多的少数民族。在柳州地区,壮族同胞世代生息,创造了灿烂的壮族文化。三月三歌圩节是壮族最盛大的传统节日,人们盛装打扮,相约对歌,以歌传情,以歌会友。五色糯米饭采用枫叶、黄栀子、红蓝草、紫蕃藤等天然植物染料浸泡糯米,蒸制出黑、红、黄、紫、白五色,色彩斑斓寓意五谷丰登。壮锦更是与云锦、蜀锦齐名的中国四大名锦,采用通经断纬的织造工艺,图案精美寓意吉祥。',
    facts: [
      { num: '1900万+', label: '全国壮族人口' },
      { num: '农历三月三', label: '歌圩节日期' },
      { num: '5色', label: '五色糯米饭' },
      { num: '1300+年', label: '壮锦历史' },
    ],
    tags: ['歌圩对歌', '五色糯米饭', '壮锦织造', '铜鼓文化'],
  },
  {
    image: cultureMiao, gradient: 'linear-gradient(135deg, #581c87 0%, #a855f7 100%)',
    title: '苗族', subtitle: 'Miao · 融水苗族自治县',
    desc: '芦笙踩堂、苗年斗牛、百鸟衣银饰工艺',
    detail: '苗族是一个历史悠久的民族,在柳州融水苗族自治县聚居最为集中。融水苗族以"百节之乡"著称,一年中有苗年节、芦笙节、斗马节、坡会等十余个传统节日。苗族芦笙踩堂舞是国家级非物质文化遗产,数十人手持芦笙围圈踏节而舞,场面壮观。苗族银饰锻造技艺同样源远流长,苗家银匠以纯手工打造头饰、项圈、手镯,造型精美寓意吉祥。苗年节是苗族最隆重的新年,通常在农历十月举行,有斗牛、斗马、芦笙赛、对歌等丰富的民俗活动。',
    facts: [
      { num: '融水', label: '主要聚居地' },
      { num: '13个', label: '传统节日/年' },
      { num: '100+', label: '银饰造型种类' },
      { num: '30+道', label: '银饰锻造工序' },
    ],
    tags: ['芦笙舞', '苗年节', '百鸟衣', '银饰锻造'],
  },
  {
    image: cultureDong, gradient: 'linear-gradient(135deg, #14532d 0%, #22c55e 100%)',
    title: '侗族', subtitle: 'Dong · 三江侗族自治县',
    desc: '程阳风雨桥、鼓楼建筑、侗族大歌',
    detail: '侗族主要聚居在柳州三江侗族自治县,以独特的建筑和音乐闻名于世。侗族村寨的标志性建筑是鼓楼和风雨桥,全部采用榫卯结构,不用一钉一铆,体现了侗族工匠的高超技艺。程阳永济风雨桥是国家级重点文物保护单位,建于1912年,集桥、廊、亭、塔于一体,长77米,被誉为世界四大历史名桥之一。侗族大歌是侗族多声部民间合唱的杰出代表,2009年入选联合国教科文组织人类非物质文化遗产代表作名录,以无指挥、无伴奏、多声部的特点享誉世界。',
    facts: [
      { num: '三江', label: '主要聚居地' },
      { num: '77米', label: '程阳风雨桥长' },
      { num: '1912年', label: '风雨桥始建' },
      { num: '多声部', label: '侗族大歌特点' },
    ],
    tags: ['风雨桥', '鼓楼建筑', '侗族大歌', '侗寨'],
  },
  {
    image: cultureYao, gradient: 'linear-gradient(135deg, #78350f 0%, #f59e0b 100%)',
    title: '瑶族', subtitle: 'Yao · 盘王节传承地',
    desc: '盘王节祭祀、长鼓舞、刺绣服饰',
    detail: '瑶族是一个具有悠久历史的民族,主要分布在广西、湖南、云南等山区。瑶族最隆重的传统节日是盘王节,通常在农历十月十六日举行,祭祀先祖盘王(盘瓠),是瑶族文化的核心象征。节日期间,瑶族同胞身着盛装,载歌载舞,表演长鼓舞,讲述盘王传说。瑶族刺绣是瑶族妇女世代传承的手工技艺,以红色为主色调,绣出龙凤、花卉、几何等精美图案,色彩艳丽寓意吉祥。瑶族服饰因支系不同而各具特色,过山瑶的狗尾衫、平地瑶的绣花帽都极具民族风情。',
    facts: [
      { num: '农历十月十六', label: '盘王节日期' },
      { num: '300+', label: '刺绣针法' },
      { num: '5个', label: '瑶族支系' },
      { num: '铜铃舞', label: '代表舞蹈' },
    ],
    tags: ['盘王节', '长鼓舞', '瑶族刺绣', '狗尾衫'],
  },
]

/* ===== 2. 非遗技艺(4 张) ===== */
const heritageItems = [
  {
    image: cultureLuosifen, gradient: 'linear-gradient(135deg, #7c2d12 0%, #f97316 100%)',
    title: '柳州螺蛳粉制作技艺', subtitle: '2021年入选 · 国家级非遗',
    desc: '螺蛳熬汤、酸笋发酵、米粉爽滑,一碗粉品尽柳州烟火',
    detail: '柳州螺蛳粉制作技艺于2021年入选第五批国家级非物质文化遗产代表性项目名录。其核心工艺在于螺蛳熬汤和酸笋发酵:精选鲜活螺蛳配以猪骨、八角、桂皮等多种香料,文火慢熬数小时,汤色红亮鲜香浓郁;酸笋则采用柳州当地大头甜笋,经传统工艺自然发酵,酸爽脆嫩。米粉选用优质大米制作,Q弹爽滑,配以腐竹、花生、木耳、黄花菜等多种配料,一碗粉品尽柳州烟火。螺蛳粉不仅是美食,更是柳州人世代相传的技艺与味觉记忆,承载着这座城市的文化基因。如今螺蛳粉产业年产值超百亿,成为柳州递给世界的一张美食名片。',
    facts: [
      { num: '2021年', label: '入选国家级' },
      { num: '10+小时', label: '螺蛳熬汤时间' },
      { num: '百亿', label: '产业年产值' },
      { num: '预包装', label: '畅销全国' },
    ],
    tags: ['国家级非遗', '柳州名片', '酸笋发酵', '螺蛳汤底'],
  },
  {
    image: cultureDongsong, gradient: 'linear-gradient(135deg, #3b0764 0%, #8b5cf6 100%)',
    title: '侗族大歌', subtitle: '2009年列入 · 世界级非遗',
    desc: '无指挥无伴奏多声部合唱,侗族音乐文化的灵魂',
    detail: '侗族大歌是侗族民间合唱的杰出代表,2009年被列入联合国教科文组织人类非物质文化遗产代表作名录。侗族大歌以多声部、无指挥、无伴奏为特点,声部之间和谐交织,宛如天籁。演唱时通常由一群人分成高低声部,低声部持续吟唱,高声部自由发挥,形成复调效果。歌词内容涉及历史传说、礼仪教化、男女爱情和自然风光,是侗族人民千百年来传承下来的文化瑰宝。在柳州三江侗族自治县,每逢节庆和重要日子,侗家人便相聚鼓楼之下,唱起悠扬的大歌,传承着民族的精神与智慧。',
    facts: [
      { num: '2009年', label: '列入UNESCO' },
      { num: '多声部', label: '合唱特点' },
      { num: '无伴奏', label: '纯人声演唱' },
      { num: '2500+年', label: '传承历史' },
    ],
    tags: ['世界级非遗', '多声部合唱', '鼓楼传歌', '侗族灵魂'],
  },
  {
    image: cultureMiaosilver, gradient: 'linear-gradient(135deg, #1e293b 0%, #5eead4 100%)',
    title: '苗族银饰锻造技艺', subtitle: '千年传承 · 苗家匠心',
    desc: '纯手工打造,每件银饰都是独一无二的艺术品',
    detail: '苗族银饰锻造技艺源远流长,苗家人视银饰为富贵和吉祥的象征。在柳州融水苗族自治县,银匠们以纯手工方式将银块熔炼、锤打、拉丝、编花、镶嵌,经过数十道工序精心打造出精美的头饰、项圈、手镯和衣饰。苗族银饰造型丰富多样,常见龙凤、蝴蝶、花卉等自然图案,寓意吉祥平安。其中银匠师傅通过熔银、锻打、拉丝、掐丝、炸珠、镶嵌等传统技法,使每件银饰都成为独一无二的艺术品,充分展现了苗族人民的智慧与审美追求。',
    facts: [
      { num: '30+道', label: '锻造工序' },
      { num: '融水', label: '匠人聚居地' },
      { num: '100+种', label: '银饰造型' },
      { num: '千年', label: '传承历史' },
    ],
    tags: ['传统技艺', '手工锻造', '苗家匠心', '百鸟衣'],
  },
  {
    image: cultureOilpaper, gradient: 'linear-gradient(135deg, #881337 0%, #fb7185 100%)',
    title: '油纸伞制作技艺', subtitle: '柳州博物馆珍藏 · 传统手工艺',
    desc: '72道工序纯手工,撑起千年东方美学',
    detail: '油纸伞是中国传统手工艺瑰宝,以其古朴典雅的造型和精湛的制作技艺传承千年。油纸伞制作需经过选材、削骨、上伞面、绘花、上油等72道工序,每一步都凝聚着手艺人的匠心。伞面采用优质棉纸,绘以山水、花鸟、人物等图案,再以桐油反复涂抹,使其防水耐用。柳州博物馆收藏的油纸伞作品,展现了传统手工艺与现代审美的完美结合。撑一把油纸伞漫步柳州街头,既是雨天的实用工具,更是东方美学的诗意呈现。',
    facts: [
      { num: '72道', label: '制作工序' },
      { num: '棉纸+桐油', label: '核心材料' },
      { num: '千年', label: '传承历史' },
      { num: '东方美学', label: '文化标签' },
    ],
    tags: ['传统手工艺', '油纸伞', '柳州博物馆', '非遗瑰宝'],
  },
]

/* ===== 3. 历史名人(2 张) ===== */
const figures = [
  {
    image: cultureLiuzongyuan, gradient: 'linear-gradient(135deg, #1a2e05 0%, #65a30d 100%)',
    title: '柳宗元', subtitle: '773-819 · 唐宋八大家',
    desc: '唐代著名文学家、思想家,被贬柳州刺史,播撒文明种子',
    detail: '唐代著名文学家、思想家柳宗元因参与永贞革新失败,被贬谪至柳州任刺史。在柳州期间,他致力于兴办教育、破除迷信、释放奴婢,为柳州的发展做出了重要贡献。柳宗元在柳州留下了大量诗文,如《登柳州城楼寄漳汀封连四州》等传世名篇。柳州人民尊敬地称他为"柳柳州",在柳侯祠世代纪念这位为柳州播撒文明种子的文学家与政治家。他与韩愈共同倡导唐代古文运动,合称"韩柳",其散文风格清峻峭拔,被誉为"唐宋八大家"之一。',
    facts: [
      { num: '773-819', label: '生卒年份' },
      { num: '4年', label: '任柳州刺史' },
      { num: '柳侯祠', label: '纪念场所' },
      { num: '《永州八记》', label: '代表作品' },
    ],
    tags: ['唐宋八大家', '柳州刺史', '古文运动', '柳侯祠'],
  },
  {
    image: cultureLiusanjie, gradient: 'linear-gradient(135deg, #831843 0%, #ec4899 100%)',
    title: '刘三姐', subtitle: '唐代传说 · 壮族歌仙',
    desc: '以山歌为武器,山歌文化精神象征,鱼峰山传歌千年',
    detail: '刘三姐是广西壮族的民间传说人物,被誉为"歌仙",是山歌文化的精神象征。相传刘三姐聪慧过人,歌喉婉转,能出口成歌,以山歌为武器反抗压迫、赞美生活。柳江流域广泛流传着刘三姐的传说,柳州鱼峰山更是与刘三姐传说密切相关,每逢三月三,人们在鱼峰山下对歌,传承着千年的山歌文化。刘三姐的形象已超越地域,成为整个广西乃至中国南方的文化符号。1961年电影《刘三姐》让这位歌仙走向全国,让世界听到了来自壮乡的天籁之音。',
    facts: [
      { num: '唐代', label: '传说年代' },
      { num: '鱼峰山', label: '传歌之地' },
      { num: '1961年', label: '经典电影' },
      { num: '三月三', label: '纪念节日' },
    ],
    tags: ['壮族歌仙', '山歌文化', '鱼峰山', '三月三'],
  },
]

/* ===== 4. 民俗节庆(2 张) ===== */
const festivals = [
  {
    image: cultureFestSansan, gradient: 'linear-gradient(135deg, #166534 0%, #84cc16 100%)',
    title: '三月三歌圩', subtitle: '农历三月三 · 万人对歌',
    desc: '对歌传情、抛绣球、五色糯米饭,广西最盛大的民族节庆',
    detail: '三月三歌圩是壮族、汉族等多个民族共庆的传统歌节,通常在农历三月初三举行。这一天,各族同胞盛装打扮,相约歌圩,以歌会友、以歌传情。青年男女通过对歌互诉衷肠,情投意合者互赠绣球定情。节日期间还有抛绣球、碰彩蛋、跳竹竿舞、吃五色糯米饭等丰富的民俗活动。如今三月三已成为广西壮族自治区法定节假日,每年举办大型歌圩盛会,吸引数百万游客参与,是展现广西民族文化的重要窗口。',
    facts: [
      { num: '农历三月三', label: '节日日期' },
      { num: '万人', label: '对歌规模' },
      { num: '法定假日', label: '广西地区' },
      { num: '5色', label: '糯米饭色彩' },
    ],
    tags: ['壮族歌节', '对歌传情', '抛绣球', '法定假日'],
  },
  {
    image: cultureFestMiaonian, gradient: 'linear-gradient(135deg, #312e81 0%, #6366f1 100%)',
    title: '苗年节', subtitle: '农历十月 · 融水苗乡',
    desc: '苗族新年,芦笙踩堂舞、斗牛比赛,最盛大的苗族庆典',
    detail: '苗年节是苗族最隆重的新年,通常在农历十月的第一个卯日举行,持续数天。节日期间,苗族同胞杀猪宰羊、酿制米酒,身着节日盛装欢聚一堂。最具特色的活动是芦笙踩堂舞,数十甚至上百人手持芦笙围圈踏节而舞,场面壮观。还有斗牛、斗马、赛马、芦笙赛、对歌、游方(苗族青年社交活动)等丰富的民俗活动。融水苗族自治县每年苗年节都会举办大型庆祝活动,吸引周边数十万群众参与,已被列入广西壮族自治区非物质文化遗产名录。',
    facts: [
      { num: '农历十月', label: '苗年时间' },
      { num: '数日', label: '节庆持续' },
      { num: '斗牛+斗马', label: '特色活动' },
      { num: '数十万', label: '参与群众' },
    ],
    tags: ['苗族新年', '芦笙踩堂', '斗牛比赛', '自治区非遗'],
  },
]

/* ===== 5. 文化地标(3 张) ===== */
const landmarks = [
  {
    image: cultureWenmiao, gradient: 'linear-gradient(135deg, #78350f 0%, #d97706 100%)',
    title: '柳州文庙', subtitle: '柳江南畔 · 儒学圣地',
    desc: '纪念孔子、传承儒学,柳州历史文化的重要地标',
    detail: '柳州文庙是柳州市重要的历史文化建筑,坐落于柳江南岸,毗邻柳江,环境清幽。文庙是纪念和祭祀孔子的庙宇,也是传承儒学文化的重要场所。柳州文庙建筑群规模宏大,采用明清宫庭式建筑风格,大成殿、棂星门、泮池、石桥等一应俱全,雕梁画栋气势恢宏。殿内供奉孔子圣像及四配、十二哲,两侧厢房设有儒家文化展览。柳州文庙不仅是市民祭孔和文化活动的重要场所,也是展示柳州历史文脉和儒家文化的重要窗口,每年都会举办祭孔大典等文化活动。',
    facts: [
      { num: '柳江南岸', label: '所处位置' },
      { num: '明清风格', label: '建筑特色' },
      { num: '祭孔大典', label: '年度活动' },
      { num: '儒学', label: '文化内核' },
    ],
    tags: ['儒学圣地', '文庙', '柳南地标', '祭孔'],
  },
  {
    image: culturePanlong, gradient: 'linear-gradient(135deg, #134e4a 0%, #2dd4bf 100%)',
    title: '蟠龙山文化公园', subtitle: '柳江之畔 · 双塔映江',
    desc: '蟠龙山与文笔双塔,柳州历史文化与自然风光的完美融合',
    detail: '蟠龙山文化公园位于柳江之畔,是柳州重要的历史文化与自然景观结合的综合性公园。蟠龙山山形似蟠龙,山势蜿蜒,山上有始建于明代的文笔双塔,两塔并肩而立,古朴典雅,是柳州历史文化的重要象征。公园内林木葱郁,亭台楼阁错落有致,可俯瞰柳江两岸风光。每逢节庆,蟠龙山更成为市民登高望远、祈福许愿的热门去处。夜幕降临时,文笔双塔华灯初上,与柳江夜色交相辉映,构成"双塔映月"的绝美画卷,已成为柳州城市形象的重要名片。',
    facts: [
      { num: '明代', label: '文笔塔始建' },
      { num: '双塔', label: '塔的形制' },
      { num: '柳江畔', label: '所处位置' },
      { num: '双塔映月', label: '著名景观' },
    ],
    tags: ['蟠龙山', '文笔双塔', '明代建筑', '城市地标'],
  },
  {
    image: cultureLiujiangNight, gradient: 'linear-gradient(135deg, #164e63 0%, #22d3ee 100%)',
    title: '百里柳江夜游', subtitle: '柳江夜游 · 百里画廊',
    desc: '夜游柳江,赏两岸灯火,品龙城千年文脉',
    detail: '百里柳江是柳州城市的灵魂所在,夜游柳江则是感受柳州夜间魅力的最佳方式。夜幕降临后,柳江两岸华灯齐放,从文惠桥到柳江大桥,数公里的沿江景观带被灯光装点得如梦如幻。乘坐游船顺流而下,可欣赏沿岸文庙、蟠龙山双塔、柳江大桥、白沙大桥等城市地标的灯光秀。夜游柳江不仅是一场视觉盛宴,更是一次穿越柳州千年历史的文化之旅——从古代的柳宗元、刘三姐传说到现代的工业重镇形象,柳江承载着这座城市最深的文化记忆。',
    facts: [
      { num: '百里', label: '柳江长度' },
      { num: '20+', label: '沿岸景观' },
      { num: '90分钟', label: '游船时长' },
      { num: '城市名片', label: '夜游定位' },
    ],
    tags: ['夜游', '柳江', '灯光秀', '城市名片'],
  },
]

/* ===== 6. 紫荆花节 ===== */
const cityFest = {
  image: cultureZiyanjingfest, gradient: 'linear-gradient(135deg, #831843 0%, #f472b6 100%)',
  title: '紫荆花文化节', subtitle: '每年3-4月 · 全城花海',
  desc: '28万株紫荆齐放,全城粉色花海,柳州最具诗意的城市文化节庆',
  detail: '柳州紫荆花文化节是柳州最具特色的城市文化节庆,每年3月中旬至4月紫荆花盛花期举行。柳州全市种植洋紫荆约28万株,每到春季花期,粉白色的紫荆花遍布全城,形成长达20多公里的花海长廊。环江滨水大道、文昌大桥、凤凰岭大桥沿线是最负盛名的赏花胜地。花海与碧绿柳江、青翠山峦交相辉映,构成"半城碧水半城花"的绝美画卷。紫荆花已成为柳州的市花和城市形象标志,紫荆花文化节则成为柳州展示城市魅力、吸引游客的重要平台。',
  facts: [
    { num: '28万株', label: '全市紫荆' },
    { num: '20+公里', label: '花海长廊' },
    { num: '3-4月', label: '盛花期' },
    { num: '市花', label: '城市标志' },
  ],
  tags: ['紫荆花', '市花', '城市节庆', '花海长廊'],
}

/* ============================================================
   Phase 1 功能 1: 文化时间轴(增强版 11 节点)
   ============================================================ */
const timelineEvents = [
  {
    year: '815', era: '唐元和十年', title: '柳宗元治柳',
    desc: '柳宗元被贬柳州任刺史,兴教育、释奴婢、凿井取水,被尊称"柳柳州"',
    detail: '柳宗元在柳州四年,兴办学校、破除迷信、释放奴婢、凿井取水,深得民心。离任后柳州百姓建柳侯祠世代纪念。其《登柳州城楼寄漳汀封连四州》成为千古名篇。',
    icon: '📜', color: '#65a30d', eraGroup: '唐', eraColor: '#65a30d',
    image: cultureLiuzongyuan, sectionId: 'section-figure',
  },
  {
    year: '819', era: '唐元和十四年', title: '柳侯祠始建',
    desc: '柳州百姓为纪念柳宗元修建柳侯祠,千年香火不断',
    detail: '柳宗元逝世后,柳州百姓为感念其德政,于罗池畔修建柳侯祠。祠内有柳宗元衣冠冢、罗池、柑香亭等古迹,是柳州最重要的历史文化纪念地。',
    icon: '🏛️', color: '#65a30d', eraGroup: '唐', eraColor: '#65a30d',
    image: tlWenmiao, sectionId: 'section-landmark',
  },
  {
    year: '1100s', era: '宋代', title: '壮族歌圩兴起',
    desc: '柳江流域壮族歌圩文化繁荣,以歌传情、以歌会友的传统沿袭千年',
    detail: '宋代壮族歌圩在柳江流域广泛兴起,成为壮族青年男女社交、择偶的重要方式。每逢歌圩日,人们盛装相聚,以歌对答,歌圩文化成为壮族精神生活的重要组成。',
    icon: '🎵', color: '#0d9488', eraGroup: '宋', eraColor: '#0d9488',
    image: cultureFestSansan, sectionId: 'section-ethnic',
  },
  {
    year: '1500s', era: '明代中期', title: '文笔双塔建成',
    desc: '蟠龙山上建成文笔双塔,成为柳州历史文化的重要象征',
    detail: '蟠龙山文笔双塔始建于明代,两塔并肩矗立,古朴典雅。双塔与柳江交相辉映,形成"双塔映月"的柳州经典景观,是柳州城市精神的物化象征。',
    icon: '🏯', color: '#d97706', eraGroup: '明', eraColor: '#d97706',
    image: tlPanlong, sectionId: 'section-landmark',
  },
  {
    year: '1700s', era: '清康熙年间', title: '苗族银饰工艺鼎盛',
    desc: '融水苗族银匠技艺日臻成熟,银饰成为苗族文化的瑰宝',
    detail: '清代苗族银饰锻造技艺在融水地区达到鼎盛,苗家银匠以熔银、拉丝、掐丝、炸珠等数十道纯手工工序,打造出精美绝伦的头饰、项圈、手镯。银饰不仅是装饰,更是苗族身份与财富的象征。',
    icon: '💍', color: '#a855f7', eraGroup: '清', eraColor: '#a855f7',
    image: cultureMiao, sectionId: 'section-heritage',
  },
  {
    year: '1912', era: '民国元年', title: '程阳风雨桥始建',
    desc: '三江侗族工匠以榫卯结构建造程阳永济桥,不用一钉一铆',
    detail: '程阳永济风雨桥始建于1912年,集桥、廊、亭、塔于一体,长77米,全部采用榫卯结构。它是侗族建筑艺术的巅峰之作,被誉为世界四大历史名桥之一,现为国家级重点文物保护单位。',
    icon: '🌉', color: '#ec4899', eraGroup: '民国', eraColor: '#ec4899',
    image: cultureDong, sectionId: 'section-heritage',
  },
  {
    year: '1930s', era: '民国中期', title: '刘三姐传说整理出版',
    desc: '壮族民间传说刘三姐故事被系统整理,歌仙文化走向全国',
    detail: '20世纪30年代起,学者开始系统收集整理壮族刘三姐传说。鱼峰山对歌台与刘三姐传说的关联被正式记录,为后来电影《刘三姐》的创作奠定了文化基础,让这位歌仙的故事走向更广阔的舞台。',
    icon: '🎶', color: '#ec4899', eraGroup: '民国', eraColor: '#ec4899',
    image: cultureLiusanjie, sectionId: 'section-figure',
  },
  {
    year: '1961', era: '当代', title: '电影《刘三姐》上映',
    desc: '长春电影制片厂拍摄的经典影片,让柳州山歌传遍大江南北',
    detail: '1961年,长春电影制片厂出品的电影《刘三姐》在全国上映,引起巨大轰动。影片中黄婉秋饰演的刘三姐形象深入人心,片中优美动听的山歌旋律传遍大江南北,成为一代人的文化记忆。该片是中国大陆第一部音乐故事片,发行拷贝数创当时纪录。',
    icon: '🎬', color: '#f97316', eraGroup: '当代', eraColor: '#f97316',
    image: cultureLiusanjie, sectionId: 'section-figure',
  },
  {
    year: '2009', era: '当代', title: '侗族大歌列入世界非遗',
    desc: '侗族大歌入选UNESCO人类非遗代表作名录,走向世界舞台',
    detail: '2009年9月,侗族大歌被联合国教科文组织列入人类非物质文化遗产代表作名录。这一无指挥、无伴奏、多声部的民间合唱艺术获得世界认可,三江侗族自治县成为这一世界级非遗的核心传承地。',
    icon: '🎼', color: '#f97316', eraGroup: '当代', eraColor: '#f97316',
    image: cultureDongsong, sectionId: 'section-heritage',
  },
  {
    year: '2016', era: '当代', title: '首届紫荆花文化节',
    desc: '柳州举办首届紫荆花文化节,28万株紫荆花成为城市新名片',
    detail: '2016年,柳州举办首届紫荆花文化节,将全城28万株洋紫荆的盛花期打造为城市文化节庆。此后每年3-4月,紫荆花海与柳江山水交相辉映,吸引数十万游客,紫荆花也成为柳州的市花和城市形象标志。',
    icon: '🌸', color: '#f97316', eraGroup: '当代', eraColor: '#f97316',
    image: tlZiyanjingfest, sectionId: 'section-festival',
  },
  {
    year: '2021', era: '当代', title: '螺蛳粉入选国家级非遗',
    desc: '柳州螺蛳粉制作技艺入选第五批国家级非遗,产业年产值超百亿',
    detail: '2021年6月,柳州螺蛳粉制作技艺入选第五批国家级非物质文化遗产代表性项目名录。从街边小吃到百亿产业,螺蛳粉的非遗之路是柳州人传承创新的最佳注脚。如今预包装螺蛳粉远销海内外,成为柳州递给世界的一张美食名片。',
    icon: '🍜', color: '#f97316', eraGroup: '当代', eraColor: '#f97316',
    image: tlLuosifenExp, sectionId: 'section-heritage',
  },
]

const timelineRef = ref(null)
const timelineVisible = ref(false)
const timelineProgress = ref(0) // 滚动进度 0~1
const timelineExpanded = ref(new Set()) // 展开的节点索引
const timelineScrolledTo = ref(new Set()) // 已滚过的节点

function toggleTimelineDetail(idx) {
  const s = new Set(timelineExpanded.value)
  if (s.has(idx)) s.delete(idx)
  else s.add(idx)
  timelineExpanded.value = s
}

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/* ============================================================
   Phase 1 功能 2: 柳宗元诗词角 (打字机动画)
   ============================================================ */
const poems = [
  {
    title: '登柳州城楼寄漳汀封连四州',
    lines: ['城上高楼接大荒', '海天愁思正茫茫', '惊风乱飐芙蓉水', '密雨斜侵薜荔墙', '岭树重遮千里目', '江流曲似九回肠', '共来百越文身地', '犹自音书滞一乡'],
  },
  {
    title: '江雪',
    lines: ['千山鸟飞绝', '万径人踪灭', '孤舟蓑笠翁', '独钓寒江雪'],
  },
  {
    title: '柳州峒氓',
    lines: ['郡城南下接通津', '异服殊音不可亲', '青箬裹盐归峒客', '绿荷包饭趁虚人'],
  },
]

const activePoem = ref(0)
const displayedLines = ref([])
const isTyping = ref(false)
let typingTimer = null

function startTyping() {
  const poem = poems[activePoem.value]
  displayedLines.value = []
  isTyping.value = true
  let lineIdx = 0
  let charIdx = 0

  function typeNext() {
    if (lineIdx >= poem.lines.length) {
      isTyping.value = false
      return
    }
    const line = poem.lines[lineIdx]
    if (charIdx === 0) {
      displayedLines.value.push('')
    }
    if (charIdx < line.length) {
      displayedLines.value[lineIdx] = line.slice(0, charIdx + 1)
      displayedLines.value = [...displayedLines.value]
      charIdx++
      typingTimer = setTimeout(typeNext, 80 + Math.random() * 60)
    } else {
      lineIdx++
      charIdx = 0
      typingTimer = setTimeout(typeNext, 300)
    }
  }
  typeNext()
}

function switchPoem(idx) {
  activePoem.value = idx
  clearTimeout(typingTimer)
  startTyping()
}

/* ============================================================
   Phase 1 功能 3: 非遗工艺步骤条
   ============================================================ */
const craftSteps = {
  luosifen: {
    title: '螺蛳粉制作',
    icon: '🍜',
    steps: [
      { name: '熬制螺蛳汤', desc: '精选鲜活螺蛳配猪骨、八角、桂皮等香料,文火慢熬10小时以上,汤色红亮鲜香浓郁' },
      { name: '发酵酸笋', desc: '选用柳州大头甜笋,经传统工艺自然发酵,酸爽脆嫩,是螺蛳粉的灵魂所在' },
      { name: '制作米粉', desc: '选用优质大米浸泡磨浆,蒸制出Q弹爽滑的圆粉,口感细腻不烂' },
      { name: '炸制配菜', desc: '腐竹炸至金黄酥脆,花生炒制香脆,木耳、黄花菜等配料逐一备齐' },
      { name: '组装出碗', desc: '米粉入碗,浇上滚烫螺蛳汤,铺满酸笋、腐竹、花生等配料,一碗地道螺蛳粉完成' },
    ],
  },
  silver: {
    title: '苗族银饰锻造',
    icon: '💍',
    steps: [
      { name: '熔银锻打', desc: '将银块放入坩埚高温熔化,倒模后反复锤打成所需形状的银片或银条' },
      { name: '拉丝掐丝', desc: '将银条拉成细如发丝的银丝,再以镊子掐出龙凤、蝴蝶等精美图案' },
      { name: '炸珠镶嵌', desc: '将银丝剪成小段加热熔成银珠,焊接到银饰表面形成立体装饰,再镶嵌宝石' },
      { name: '抛光清洗', desc: '用铜刷反复抛光使银饰光亮如镜,最后以明矾水煮沸清洗,一件银饰方才完成' },
    ],
  },
  oilpaper: {
    title: '油纸伞制作',
    icon: '🌂',
    steps: [
      { name: '选材削骨', desc: '精选三年以上老竹,劈成伞骨,削制打磨光滑,以棉线串联固定' },
      { name: '糊伞面', desc: '将优质棉纸裁剪成型,以柿子漆逐张粘贴于伞骨之上,确保平整无褶' },
      { name: '绘花题字', desc: '在伞面上以工笔技法绘山水花鸟,或题写诗词,赋予文化意境' },
      { name: '上桐油', desc: '以天然桐油反复涂抹伞面三至五遍,使其防水耐用,色泽温润' },
      { name: '穿线装柄', desc: '穿引伞线调整松紧,安装伞柄和伞顶,一把油纸伞方才完成' },
    ],
  },
}

const activeCraft = ref('luosifen')
const activeStep = ref(0)

/* ============================================================
   Phase 1 功能 4: 文化知识问答
   ============================================================ */
const quizQuestions = [
  {
    question: '侗族大歌最显著的特点是什么?',
    options: ['有指挥有伴奏', '无指挥无伴奏多声部', '单声部独唱', '使用乐器伴奏'],
    answer: 1,
    explain: '侗族大歌以多声部、无指挥、无伴奏为特点,声部之间和谐交织,宛如天籁。2009年被列入UNESCO人类非遗代表作名录。',
  },
  {
    question: '柳州螺蛳粉于哪一年入选国家级非物质文化遗产?',
    options: ['2018年', '2019年', '2020年', '2021年'],
    answer: 3,
    explain: '柳州螺蛳粉制作技艺于2021年入选第五批国家级非物质文化遗产代表性项目名录,如今产业年产值超百亿。',
  },
  {
    question: '柳宗元被贬柳州后做了哪件利民之事?',
    options: ['修建皇宫', '兴办教育、释放奴婢', '开凿运河', '铸造铜鼓'],
    answer: 1,
    explain: '柳宗元在柳州任刺史期间,致力于兴办教育、破除迷信、释放奴婢,为柳州发展做出重要贡献,被尊称"柳柳州"。',
  },
  {
    question: '程阳永济风雨桥建于哪一年?',
    options: ['1912年', '1820年', '1949年', '1898年'],
    answer: 0,
    explain: '程阳永济风雨桥始建于1912年,集桥、廊、亭、塔于一体,长77米,全部采用榫卯结构,不用一钉一铆。',
  },
  {
    question: '柳州市种植了多少株紫荆花?',
    options: ['5万株', '10万株', '28万株', '50万株'],
    answer: 2,
    explain: '柳州全市种植洋紫荆约28万株,每年3-4月盛花期,粉白色花海遍布全城,形成"半城碧水半城花"的绝美画卷。',
  },
]

const quizActive = ref(false)
const quizIdx = ref(0)
const quizSelected = ref(-1)
const quizAnswered = ref(false)
const quizScore = ref(0)
const quizFinished = ref(false)

function startQuiz() {
  quizActive.value = true
  quizIdx.value = 0
  quizSelected.value = -1
  quizAnswered.value = false
  quizScore.value = 0
  quizFinished.value = false
}

function selectOption(idx) {
  if (quizAnswered.value) return
  quizSelected.value = idx
  quizAnswered.value = true
  if (idx === quizQuestions[quizIdx.value].answer) {
    quizScore.value++
  }
}

function nextQuestion() {
  if (quizIdx.value < quizQuestions.length - 1) {
    quizIdx.value++
    quizSelected.value = -1
    quizAnswered.value = false
  } else {
    quizFinished.value = true
  }
}

function resetQuiz() {
  startQuiz()
}

/* ===== 数据汇总 ===== */
const allItems = computed(() => [
  ...ethnicGroups.map(i => ({ ...i, type: 'ethnic' })),
  ...heritageItems.map(i => ({ ...i, type: 'heritage' })),
  ...figures.map(i => ({ ...i, type: 'figure' })),
  ...festivals.map(i => ({ ...i, type: 'festival' })),
  ...landmarks.map(i => ({ ...i, type: 'landmark' })),
])

const typeLabel = {
  ethnic: '民族文化',
  heritage: '非遗技艺',
  figure: '历史名人',
  festival: '民俗节庆',
  landmark: '文化地标',
}

/* ===== 滚动出现动画 ===== */
const itemRefs = ref([])
const visibleSet = ref(new Set())
let observer = null

function initObserver() {
  if (observer) observer.disconnect()
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const idx = entry.target.dataset.idx
        if (idx !== undefined) {
          visibleSet.value.add(idx)
          visibleSet.value = new Set(visibleSet.value)
        }
      }
    })
  }, { threshold: 0.08, rootMargin: '0px 0px 50px 0px' })

  /* 注册所有已存在的元素 */
  document.querySelectorAll('[data-idx]').forEach((el) => {
    observer.observe(el)
  })
}

function reobserveNewElements() {
  /* 扫描 DOM 中有 data-idx 但尚未进入 visibleSet 的元素 */
  document.querySelectorAll('[data-idx]').forEach((el) => {
    const idx = el.dataset.idx
    if (observer && !visibleSet.value.has(idx)) {
      observer.observe(el)
    }
  })
}

onMounted(() => {
  /* 用 nextTick 确保 DOM 完全渲染后再初始化 observer */
  nextTick(() => {
    initObserver()
  })

  /* 超时保底: 2 秒后强制检查所有未可见的卡片, 如果在视口内则标记可见 */
  setTimeout(() => {
    document.querySelectorAll('[data-idx]').forEach((el) => {
      const idx = el.dataset.idx
      if (!visibleSet.value.has(idx)) {
        const rect = el.getBoundingClientRect()
        /* 如果元素在视口内但还没被标记可见, 强制标记 */
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          visibleSet.value.add(idx)
        }
      }
    })
    visibleSet.value = new Set(visibleSet.value)
  }, 2000)

  /* 时间轴动画 */
  if (timelineRef.value) {
    const tlObs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        timelineVisible.value = true
        tlObs.disconnect()
      }
    }, { threshold: 0.15 })
    tlObs.observe(timelineRef.value)
  }

  /* 时间轴滚动进度 + 节点追踪 */
  const trackEl = document.querySelector('.timeline-track')
  if (trackEl) {
    const scrollHandler = () => {
      const rect = trackEl.getBoundingClientRect()
      const viewH = window.innerHeight
      const total = rect.height
      if (rect.top > viewH) { timelineProgress.value = 0; return }
      if (rect.bottom < 0) { timelineProgress.value = 1; return }
      const passed = Math.min(Math.max(viewH - rect.top, 0), total)
      timelineProgress.value = Math.min(passed / total, 1)

      /* 追踪已滚过的节点 */
      const dots = trackEl.querySelectorAll('.timeline-item')
      const s = new Set(timelineScrolledTo.value)
      dots.forEach((d, i) => {
        const dr = d.getBoundingClientRect()
        if (dr.top < viewH * 0.8) s.add(i)
      })
      timelineScrolledTo.value = s
    }
    window.addEventListener('scroll', scrollHandler, { passive: true })
    scrollHandler()
    onUnmounted(() => window.removeEventListener('scroll', scrollHandler))
  }

  /* 诗词打字机动画 - 初始触发 */
  const poemObs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      startTyping()
      poemObs.disconnect()
    }
  }, { threshold: 0.2 })
  const poemEl = document.querySelector('.poem-typewriter')
  if (poemEl) poemObs.observe(poemEl)
})

onUnmounted(() => {
  if (observer) observer.disconnect()
  clearTimeout(typingTimer)
})

function setItemRef(el, idx) {
  if (el) {
    el.dataset.idx = idx
    /* 直接注册到 observer */
    if (observer) observer.observe(el)
  }
}

function isVisible(idx) {
  return visibleSet.value.has(String(idx))
}
</script>

<template>
  <div class="culture-page pt-14 md:pt-16">

    <!-- ============== 顶部 Banner ============== -->
    <section class="culture-banner relative overflow-hidden">
      <img :src="cultureLiujiangNight" alt="文化柳州" class="banner-bg" />
      <div class="banner-overlay" />
      <div class="absolute top-12 right-10 w-32 h-32 rounded-full bg-white/10" />
      <div class="absolute bottom-16 right-1/4 w-20 h-20 rounded-full bg-white/10" />
      <div class="absolute top-1/3 left-12 w-12 h-12 rounded-full bg-white/15" />

      <div class="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-24 text-white relative z-10">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
          文化<span class="text-teal-200">柳州</span>
        </h1>
        <p class="text-lg md:text-xl text-teal-100 max-w-2xl mb-10">
          千年文脉 · 多元共生 · 民族瑰宝
        </p>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl">
          <div class="banner-stat">
            <div class="banner-stat-num">4</div>
            <div class="banner-stat-label">世居民族</div>
          </div>
          <div class="banner-stat">
            <div class="banner-stat-num">3</div>
            <div class="banner-stat-label">国家级非遗</div>
          </div>
          <div class="banner-stat">
            <div class="banner-stat-num">1</div>
            <div class="banner-stat-label">世界级非遗</div>
          </div>
          <div class="banner-stat">
            <div class="banner-stat-num">1200+</div>
            <div class="banner-stat-label">年建城史</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============== 功能 1: 文化时间轴(增强版) ============== -->
    <section ref="timelineRef" class="timeline-section" :class="{ 'is-visible': timelineVisible }">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div class="text-center mb-10">
          <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">千年文脉 · 时光长廊</h2>
          <p class="text-slate-500 max-w-2xl mx-auto">从唐代柳宗元治柳到螺蛳粉走向世界,点击节点跳转对应区块</p>
        </div>

        <!-- 时代导航迷你地图 -->
        <div class="tl-era-nav">
          <button
            v-for="era in ['唐', '宋', '明', '清', '民国', '当代']"
            :key="era"
            class="tl-era-btn"
            :style="{ '--era-c': { '唐':'#65a30d','宋':'#0d9488','明':'#d97706','清':'#a855f7','民国':'#ec4899','当代':'#f97316' }[era] }"
            @click="() => {
              const idx = timelineEvents.findIndex(e => e.eraGroup === era)
              if (idx >= 0) {
                const items = document.querySelectorAll('.timeline-item')
                if (items[idx]) items[idx].scrollIntoView({ behavior: 'smooth', block: 'center' })
              }
            }"
          >{{ era }}</button>
        </div>

        <div class="timeline-track">
          <!-- 中轴线(滚动进度填充) -->
          <div class="timeline-line-bg" />
          <div class="timeline-line-fill" :style="{ height: `${timelineProgress * 100}%` }" />

          <div
            v-for="(evt, idx) in timelineEvents"
            :key="evt.year + evt.title"
            class="timeline-item"
            :class="{
              'is-right': idx % 2 === 1,
              'is-scrolled': timelineScrolledTo.has(idx),
              'is-expanded': timelineExpanded.has(idx),
            }"
            :style="{ transitionDelay: `${idx * 0.12}s` }"
          >
            <!-- 时代标签(仅每组首项显示) -->
            <div
              v-if="idx === 0 || timelineEvents[idx - 1].eraGroup !== evt.eraGroup"
              class="timeline-era-badge"
              :style="{ background: evt.eraColor }"
            >{{ evt.eraGroup }}</div>

            <!-- 节点圆点(含缩略图) -->
            <div class="timeline-dot" :style="{ borderColor: evt.color }">
              <img v-if="evt.image" :src="evt.image" :alt="evt.title" class="timeline-dot-img" />
              <span v-else class="timeline-dot-icon">{{ evt.icon }}</span>
            </div>

            <!-- 卡片 -->
            <div class="timeline-card" @click="toggleTimelineDetail(idx)">
              <div class="tl-card-header">
                <div class="timeline-year" :style="{ color: evt.color }">{{ evt.year }}</div>
                <div class="timeline-era-tag" :style="{ background: evt.eraColor }">{{ evt.era }}</div>
              </div>
              <h3 class="timeline-title">{{ evt.title }}</h3>
              <p class="timeline-desc">{{ evt.desc }}</p>

              <!-- 展开详情 -->
              <transition name="tl-expand">
                <div v-if="timelineExpanded.has(idx)" class="tl-detail">
                  <div v-if="evt.image" class="tl-detail-img-wrap">
                    <img :src="evt.image" :alt="evt.title" class="tl-detail-img" />
                  </div>
                  <p class="tl-detail-text">{{ evt.detail }}</p>
                </div>
              </transition>

              <!-- 底部操作 -->
              <div class="tl-card-actions">
                <button class="tl-action-btn" @click.stop="scrollToSection(evt.sectionId)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
                  跳转查看
                </button>
                <button class="tl-action-btn tl-expand-btn">
                  {{ timelineExpanded.has(idx) ? '收起' : '展开详情' }}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" :style="{ transform: timelineExpanded.has(idx) ? 'rotate(180deg)' : '' }"><path d="M6 9l6 6 6-6"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============== Tab 导航 ============== -->
    <section class="bg-white border-b border-gray-200 sticky top-14 md:top-16 z-30">
      <div class="max-w-7xl mx-auto px-5 md:px-8">
        <div class="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
          <button
            v-for="t in tabs"
            :key="t.key"
            class="culture-tab"
            :class="{ 'is-active': activeTab === t.key }"
            @click="switchTab(t.key)"
          >
            <span class="text-base">{{ t.icon }}</span>
            <span>{{ t.label }}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- ============== 紫荆花节(大图焦点) ============== -->
    <section v-if="activeTab === 'all' || activeTab === 'festival'"
      class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">城市文化名片 · 紫荆花节</h2>
        <p class="text-slate-500 max-w-2xl mx-auto">柳州最具诗意的城市文化节庆,28 万株紫荆齐放的粉色花海</p>
      </div>
      <div class="city-fest-card cursor-pointer" :style="{ background: cityFest.gradient }" @click="openDetail(cityFest)">
        <img :src="cityFest.image" :alt="cityFest.title" class="city-fest-img" />
        <div class="city-fest-overlay" />
        <div class="city-fest-content">
          <span class="city-fest-tag">🌸 城市名片</span>
          <h3 class="city-fest-title">{{ cityFest.title }}</h3>
          <p class="city-fest-subtitle">{{ cityFest.subtitle }} · {{ cityFest.desc }}</p>
          <div class="city-fest-stats">
            <div v-for="f in cityFest.facts" :key="f.label" class="city-fest-stat">
              <div class="city-fest-stat-num">{{ f.num }}</div>
              <div class="city-fest-stat-label">{{ f.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============== 民族文化(4 张) ============== -->
    <section id="section-ethnic" v-if="activeTab === 'all' || activeTab === 'ethnic'"
      class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">多元民族文化</h2>
        <p class="text-slate-500 max-w-2xl mx-auto">壮、苗、侗、瑶世代共居,共同创造了灿烂的民族文化</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div
          v-for="(g, idx) in ethnicGroups"
          :key="g.title"
          :ref="(el) => setItemRef(el, `ethnic-${idx}`)"
          class="ethnic-card"
          :class="{ 'is-visible': isVisible(`ethnic-${idx}`) }"
          :style="{ background: g.gradient }"
          @click="openDetail(g)"
        >
          <img :src="g.image" :alt="g.title" class="ethnic-img" />
          <div class="ethnic-overlay" />
          <div class="ethnic-content">
            <h3 class="ethnic-title">{{ g.title }}</h3>
            <p class="ethnic-subtitle">{{ g.subtitle }}</p>
            <p class="ethnic-desc">{{ g.desc }}</p>
            <span class="ethnic-cta">了解更多 →</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============== 非遗技艺(4 张) ============== -->
    <section id="section-heritage" v-if="activeTab === 'all' || activeTab === 'heritage'"
      class="bg-slate-50">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-12">
        <div class="text-center mb-8">
          <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">非物质文化遗产</h2>
          <p class="text-slate-500 max-w-2xl mx-auto">四项代表性非遗技艺,凝聚着柳州人的智慧与传承</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            v-for="(h, idx) in heritageItems"
            :key="h.title"
            :ref="(el) => setItemRef(el, `heritage-${idx}`)"
            class="heritage-card group cursor-pointer"
            :class="{ 'is-visible': isVisible(`heritage-${idx}`) }"
            :style="{ background: h.gradient }"
            @click="openDetail(h)"
          >
            <img :src="h.image" :alt="h.title" class="heritage-img" />
            <div class="heritage-overlay" />
            <div class="heritage-body">
              <h3 class="heritage-title">{{ h.title }}</h3>
              <p class="heritage-subtitle">{{ h.subtitle }}</p>
              <p class="heritage-desc">{{ h.desc }}</p>
              <span class="heritage-cta">查看详情 →</span>
            </div>
          </div>
        </div>

        <!-- ===== 功能 3: 非遗工艺步骤条 ===== -->
        <div class="craft-steps-section">
          <div class="text-center mb-6">
            <h3 class="text-xl md:text-2xl font-bold text-slate-800 mb-2">工艺解码 · 步步匠心</h3>
            <p class="text-slate-500 text-sm">点击了解每一项非遗技艺的详细制作流程</p>
          </div>

          <!-- 工艺选择 Tab -->
          <div class="craft-tabs">
            <button
              v-for="(craft, key) in craftSteps"
              :key="key"
              class="craft-tab"
              :class="{ 'is-active': activeCraft === key }"
              @click="activeCraft = key; activeStep = 0"
            >
              <span class="text-lg">{{ craft.icon }}</span>
              <span>{{ craft.title }}</span>
            </button>
          </div>

          <!-- 步骤条 -->
          <div class="craft-progress">
            <div
              v-for="(step, idx) in craftSteps[activeCraft].steps"
              :key="idx"
              class="craft-step-dot"
              :class="{
                'is-done': idx < activeStep,
                'is-current': idx === activeStep,
              }"
              @click="activeStep = idx"
            >
              <div class="craft-dot-inner">{{ idx + 1 }}</div>
            </div>
            <div class="craft-progress-line">
              <div class="craft-progress-fill" :style="{ width: `${(activeStep / (craftSteps[activeCraft].steps.length - 1)) * 100}%` }" />
            </div>
          </div>

          <!-- 步骤内容 -->
          <div class="craft-content-card">
            <div class="craft-content-header">
              <span class="craft-step-badge">第 {{ activeStep + 1 }} 步</span>
              <h4 class="craft-step-name">{{ craftSteps[activeCraft].steps[activeStep].name }}</h4>
            </div>
            <p class="craft-step-desc">{{ craftSteps[activeCraft].steps[activeStep].desc }}</p>
            <div class="craft-nav">
              <button
                class="craft-nav-btn"
                :disabled="activeStep === 0"
                @click="activeStep--"
              >← 上一步</button>
              <button
                class="craft-nav-btn craft-nav-btn-next"
                :disabled="activeStep === craftSteps[activeCraft].steps.length - 1"
                @click="activeStep++"
              >下一步 →</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============== 历史名人(2 张) ============== -->
    <section id="section-figure" v-if="activeTab === 'all' || activeTab === 'figure'"
      class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">历史名人</h2>
        <p class="text-slate-500 max-w-2xl mx-auto">柳宗元、刘三姐——千年文脉的双子星座</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="(f, idx) in figures"
          :key="f.title"
          :ref="(el) => setItemRef(el, `figure-${idx}`)"
          class="figure-card group cursor-pointer"
          :class="{ 'is-visible': isVisible(`figure-${idx}`) }"
          :style="{ background: f.gradient }"
          @click="openDetail(f)"
        >
          <div class="figure-banner">
            <img :src="f.image" :alt="f.title" class="figure-img" />
            <div class="figure-overlay" />
            <div class="figure-banner-content">
              <div class="figure-name-wrap">
                <h3 class="figure-name">{{ f.title }}</h3>
                <p class="figure-subtitle">{{ f.subtitle }}</p>
              </div>
            </div>
          </div>
          <div class="figure-body">
            <p class="figure-desc">{{ f.desc }}</p>
            <div class="figure-tags">
              <span v-for="t in f.tags" :key="t" class="figure-tag">{{ t }}</span>
            </div>
            <span class="figure-cta">查看详情 →</span>
          </div>
        </div>
      </div>

      <!-- ===== 功能 2: 柳宗元诗词角 ===== -->
      <div class="poem-section poem-typewriter">
        <div class="poem-header">
          <div class="poem-header-icon">📜</div>
          <div>
            <h3 class="poem-header-title">诗词雅韵 · 柳宗元诗文赏析</h3>
            <p class="poem-header-sub">唐宋八大家之一,柳州刺史柳宗元传世名篇</p>
          </div>
        </div>

        <!-- 诗篇选择 -->
        <div class="poem-tabs">
          <button
            v-for="(poem, idx) in poems"
            :key="idx"
            class="poem-tab"
            :class="{ 'is-active': activePoem === idx }"
            @click="switchPoem(idx)"
          >{{ poem.title }}</button>
        </div>

        <!-- 诗文展示(打字机) -->
        <div class="poem-display">
          <div class="poem-title-row">{{ poems[activePoem].title }}</div>
          <div class="poem-lines">
            <p
              v-for="(line, idx) in displayedLines"
              :key="idx"
              class="poem-line"
              :class="{ 'is-typing': isTyping && idx === displayedLines.length - 1 }"
            >{{ line }}<span v-if="isTyping && idx === displayedLines.length - 1" class="poem-cursor">|</span></p>
          </div>
          <div v-if="isTyping" class="poem-typing-hint">
            <span class="poem-typing-dot" /><span class="poem-typing-dot" /><span class="poem-typing-dot" />
            正在书写
          </div>
        </div>
      </div>
    </section>

    <!-- ============== 民俗节庆(2 张) ============== -->
    <section id="section-festival" v-if="activeTab === 'all' || activeTab === 'festival'"
      class="bg-slate-50">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-12">
        <div class="text-center mb-8">
          <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">民俗节庆</h2>
          <p class="text-slate-500 max-w-2xl mx-auto">三月三歌圩、苗年节——感受最原汁原味的民族庆典</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="(f, idx) in festivals"
            :key="f.title"
            :ref="(el) => setItemRef(el, `festival-${idx}`)"
            class="festival-card group cursor-pointer"
            :class="{ 'is-visible': isVisible(`festival-${idx}`) }"
            :style="{ background: f.gradient }"
            @click="openDetail(f)"
          >
            <div class="festival-img-wrap">
              <img :src="f.image" :alt="f.title" class="festival-img" />
              <div class="festival-overlay" />
              <span class="festival-tag">{{ f.subtitle }}</span>
            </div>
            <div class="festival-body">
              <h3 class="festival-title">{{ f.title }}</h3>
              <p class="festival-desc">{{ f.desc }}</p>
              <span class="festival-cta">查看详情 →</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============== 文化地标(3 张) ============== -->
    <section id="section-landmark" v-if="activeTab === 'all' || activeTab === 'landmark'"
      class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="text-center mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">文化地标</h2>
        <p class="text-slate-500 max-w-2xl mx-auto">文庙、蟠龙山、百里柳江——柳州文化的物理坐标</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div
          v-for="(l, idx) in landmarks"
          :key="l.title"
          :ref="(el) => setItemRef(el, `landmark-${idx}`)"
          class="landmark-card group cursor-pointer"
          :class="{ 'is-visible': isVisible(`landmark-${idx}`) }"
          :style="{ background: l.gradient }"
          @click="openDetail(l)"
        >
          <div class="landmark-img-wrap">
            <img :src="l.image" :alt="l.title" class="landmark-img" />
            <div class="landmark-overlay" />
            <span class="landmark-tag">{{ l.subtitle }}</span>
          </div>
          <div class="landmark-body">
            <h3 class="landmark-title">{{ l.title }}</h3>
            <p class="landmark-desc">{{ l.desc }}</p>
            <span class="landmark-cta">查看详情 →</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============== 功能 4: 文化知识问答 ============== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div class="quiz-section">
        <div class="quiz-header">
          <div class="quiz-header-icon">🧠</div>
          <div>
            <h3 class="quiz-header-title">柳州文化知识问答</h3>
            <p class="quiz-header-sub">5 道趣味题,测测你对龙城文化了解多少</p>
          </div>
        </div>

        <!-- 未开始 -->
        <div v-if="!quizActive" class="quiz-start">
          <div class="quiz-start-emoji">🎯</div>
          <p class="quiz-start-text">准备好了吗?来挑战柳州文化知识问答!</p>
          <button class="quiz-start-btn" @click="startQuiz">开始答题</button>
        </div>

        <!-- 答题中 -->
        <div v-else-if="!quizFinished" class="quiz-body">
          <div class="quiz-progress-bar">
            <div class="quiz-progress-fill" :style="{ width: `${((quizIdx + 1) / quizQuestions.length) * 100}%` }" />
          </div>
          <div class="quiz-progress-text">{{ quizIdx + 1 }} / {{ quizQuestions.length }}</div>

          <h4 class="quiz-question">{{ quizQuestions[quizIdx].question }}</h4>

          <div class="quiz-options">
            <button
              v-for="(opt, idx) in quizQuestions[quizIdx].options"
              :key="idx"
              class="quiz-option"
              :class="{
                'is-correct': quizAnswered && idx === quizQuestions[quizIdx].answer,
                'is-wrong': quizAnswered && idx === quizSelected && idx !== quizQuestions[quizIdx].answer,
                'is-selected': idx === quizSelected,
              }"
              @click="selectOption(idx)"
            >
              <span class="quiz-option-letter">{{ ['A', 'B', 'C', 'D'][idx] }}</span>
              <span>{{ opt }}</span>
              <span v-if="quizAnswered && idx === quizQuestions[quizIdx].answer" class="quiz-option-check">✓</span>
              <span v-if="quizAnswered && idx === quizSelected && idx !== quizQuestions[quizIdx].answer" class="quiz-option-cross">✗</span>
            </button>
          </div>

          <!-- 解析 -->
          <div v-if="quizAnswered" class="quiz-explain">
            <div class="quiz-explain-icon">💡</div>
            <p>{{ quizQuestions[quizIdx].explain }}</p>
          </div>

          <div v-if="quizAnswered" class="quiz-next-wrap">
            <button class="quiz-next-btn" @click="nextQuestion">
              {{ quizIdx < quizQuestions.length - 1 ? '下一题 →' : '查看成绩' }}
            </button>
          </div>
        </div>

        <!-- 成绩 -->
        <div v-else class="quiz-result">
          <div class="quiz-result-emoji">{{ quizScore >= 4 ? '🏆' : quizScore >= 2 ? '👍' : '📚' }}</div>
          <div class="quiz-result-score">
            <span class="quiz-result-num">{{ quizScore }}</span>
            <span class="quiz-result-total"> / {{ quizQuestions.length }}</span>
          </div>
          <p class="quiz-result-text">
            {{ quizScore >= 4 ? '柳州文化达人!你对龙城了如指掌!' : quizScore >= 2 ? '不错!你已经开始了解柳州了!' : '继续探索,柳州的文化宝库等你发现!' }}
          </p>
          <button class="quiz-start-btn" @click="resetQuiz">再来一次</button>
        </div>
      </div>
    </section>

    <!-- ============== 底部 CTA ============== -->
    <section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
      <div class="rounded-3xl p-8 md:p-14 bg-gradient-to-br from-teal-50 via-white to-emerald-50 border border-teal-100 shadow-lg shadow-teal-100/50">
        <div class="text-center mb-10">
          <h2 class="text-2xl md:text-4xl font-extrabold text-slate-800 mb-3">沉浸柳州 · 体验千年文化</h2>
          <p class="text-slate-500 max-w-lg mx-auto">从侗族大歌到螺蛳粉非遗,亲手触摸龙城的文化脉搏</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div
            v-for="(item, idx) in [
              { emoji: '🎭', tag: '非遗', title: '非遗探秘', desc: '3 项国家级非遗 + 油纸伞手工艺', color: 'linear-gradient(135deg, #7c2d12, #f97316)' },
              { emoji: '🏯', tag: '民族', title: '民族风情', desc: '壮苗侗瑶四民族文化深度游', color: 'linear-gradient(135deg, #065f46, #0d9488)' },
              { emoji: '📜', tag: '人文', title: '历史寻踪', desc: '柳宗元 + 刘三姐人文之旅', color: 'linear-gradient(135deg, #1a2e05, #65a30d)' },
            ]"
            :key="idx"
            class="cta-card cursor-pointer"
            @click="switchTab(['heritage', 'ethnic', 'figure'][idx])"
          >
            <div class="cta-emoji" :style="{ background: item.color }">{{ item.emoji }}</div>
            <div class="cta-tag">{{ item.tag }}</div>
            <h3 class="cta-title">{{ item.title }}</h3>
            <p class="cta-desc">{{ item.desc }}</p>
            <div class="cta-action">立即查看 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== CardModal ===== -->
    <CardModal
      v-model="showModal"
      :gradient="currentItem.gradient"
      :image="currentItem.image"
      :title="currentItem.title"
      :desc="currentItem.desc"
      :detail="currentItem.detail"
      :tag="currentItem.subtitle"
      :rating="5.0"
    />

    <el-backtop :right="24" :bottom="40" />
  </div>
</template>

<style scoped>
/* ========== 通用 ========== */
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { scrollbar-width: none; }

/* ========== Banner ========== */
.culture-banner {
  min-height: 520px;
  display: flex;
  align-items: center;
  position: relative;
}
.banner-bg {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover; z-index: 0;
}
.banner-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(6, 95, 70, 0.88) 0%, rgba(13, 148, 136, 0.65) 50%, rgba(20, 184, 166, 0.72) 100%);
  z-index: 1;
}
.banner-stat {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 16px 12px;
  text-align: center;
}
.banner-stat-num {
  font-size: 28px; font-weight: 800;
  color: #fff; line-height: 1.1; margin-bottom: 4px;
}
.banner-stat-label {
  font-size: 12px; color: rgba(255, 255, 255, 0.85);
}

/* ========== Tab ========== */
.culture-tab {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 16px; border-radius: 20px;
  font-size: 14px; font-weight: 500;
  color: #475569; background: transparent;
  border: 1px solid transparent; cursor: pointer;
  white-space: nowrap; transition: all 0.2s;
}
.culture-tab:hover { background: #f0fdf4; color: #0d9488; }
.culture-tab.is-active {
  background: linear-gradient(135deg, #0d9488, #14b8a6);
  color: #fff; border-color: transparent;
  box-shadow: 0 4px 12px rgba(13, 148, 136, 0.25);
}

/* ========== 文化时间轴(增强版) ========== */
.timeline-section {
  background: linear-gradient(180deg, #f0fdf4 0%, #fff 100%);
}
.tl-era-nav {
  display: flex; gap: 8px; justify-content: center;
  margin-bottom: 32px; flex-wrap: wrap;
}
.tl-era-btn {
  padding: 6px 16px; border-radius: 20px;
  font-size: 13px; font-weight: 600;
  color: var(--era-c, #0d9488);
  background: #fff;
  border: 1.5px solid var(--era-c, #0d9488);
  cursor: pointer; transition: all 0.25s;
  opacity: 0.7;
}
.tl-era-btn:hover {
  opacity: 1; background: var(--era-c, #0d9488); color: #fff;
  transform: translateY(-1px);
}
.timeline-track {
  position: relative;
  max-width: 960px;
  margin: 0 auto;
  padding: 20px 0 10px;
}
.timeline-line-bg {
  position: absolute;
  left: 50%; top: 0; bottom: 0;
  width: 3px;
  background: #e2e8f0;
  transform: translateX(-50%);
  border-radius: 2px;
}
.timeline-line-fill {
  position: absolute;
  left: 50%; top: 0;
  width: 3px;
  background: linear-gradient(180deg, #14b8a6, #65a30d);
  transform: translateX(-50%);
  border-radius: 2px;
  transition: height 0.1s linear;
  z-index: 1;
}
.timeline-item {
  position: relative;
  width: 50%;
  padding: 0 36px 36px 0;
  text-align: right;
  opacity: 0;
  transform: translateX(-30px);
  transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
.timeline-item.is-right {
  margin-left: 50%;
  padding: 0 0 36px 36px;
  text-align: left;
  transform: translateX(30px);
}
.timeline-section.is-visible .timeline-item {
  opacity: 1;
  transform: translateX(0);
}
.timeline-item.is-scrolled .timeline-dot {
  transform: scale(1);
  box-shadow: 0 0 0 4px rgba(13, 148, 136, 0.15);
}
.timeline-era-badge {
  position: absolute;
  left: 50%; top: 0;
  transform: translateX(-50%) translateY(-32px);
  padding: 4px 14px; border-radius: 20px;
  font-size: 12px; font-weight: 700;
  color: #fff; z-index: 3;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}
.timeline-dot {
  position: absolute;
  right: -24px; top: 4px;
  width: 48px; height: 48px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 3px solid #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 2;
  overflow: hidden;
  background: #f1f5f9;
  transition: all 0.3s;
}
.timeline-item.is-right .timeline-dot {
  left: -24px; right: auto;
}
.timeline-dot-img {
  width: 100%; height: 100%;
  object-fit: cover;
}
.timeline-dot-icon { font-size: 20px; }
.timeline-card {
  background: #fff;
  border-radius: 16px;
  padding: 20px 22px 16px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  transition: all 0.3s;
  cursor: pointer;
}
.timeline-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.1);
  border-color: #99f6e4;
}
.tl-card-header {
  display: flex; align-items: center; gap: 8px;
  margin-bottom: 6px; flex-wrap: wrap;
  justify-content: flex-end;
}
.timeline-item.is-right .tl-card-header {
  justify-content: flex-start;
}
.timeline-year {
  font-size: 22px; font-weight: 800;
  line-height: 1.1;
}
.timeline-era-tag {
  display: inline-block;
  padding: 2px 10px; border-radius: 10px;
  font-size: 10px; font-weight: 700;
  color: #fff;
}
.timeline-era {
  font-size: 12px; color: #94a3b8;
  margin-bottom: 6px;
}
.timeline-title {
  font-size: 16px; font-weight: 700;
  color: #1e293b; margin-bottom: 6px;
}
.timeline-desc {
  font-size: 13px; color: #64748b;
  line-height: 1.6; margin-bottom: 4px;
}
/* 展开详情 */
.tl-detail {
  margin-top: 12px; padding-top: 12px;
  border-top: 1px solid #f1f5f9;
}
.tl-detail-img-wrap {
  border-radius: 12px; overflow: hidden;
  height: 140px; margin-bottom: 10px;
}
.tl-detail-img {
  width: 100%; height: 100%;
  object-fit: cover;
}
.tl-detail-text {
  font-size: 13px; color: #475569;
  line-height: 1.75;
}
.tl-expand-enter-active,
.tl-expand-leave-active {
  transition: all 0.35s ease;
  overflow: hidden;
}
.tl-expand-enter-from,
.tl-expand-leave-to {
  opacity: 0; max-height: 0; margin-top: 0; padding-top: 0;
}
.tl-expand-enter-to,
.tl-expand-leave-from {
  opacity: 1; max-height: 400px;
}
/* 卡片底部操作 */
.tl-card-actions {
  display: flex; gap: 8px;
  margin-top: 10px;
  justify-content: flex-end;
}
.timeline-item.is-right .tl-card-actions {
  justify-content: flex-start;
}
.tl-action-btn {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 5px 12px; border-radius: 10px;
  font-size: 11px; font-weight: 600;
  color: #0d9488; background: #f0fdf4;
  border: 1px solid #99f6e4;
  cursor: pointer; transition: all 0.25s;
}
.tl-action-btn:hover {
  background: #ccfbf1; border-color: #5eead4;
}
.tl-expand-btn svg {
  transition: transform 0.3s;
}

/* ========== 城市文化名片 ========== */
.city-fest-card {
  position: relative; height: 380px;
  border-radius: 20px; overflow: hidden;
  transition: transform 0.35s, box-shadow 0.35s;
}
.city-fest-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.2);
}
.city-fest-img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover; z-index: 0;
  transition: transform 0.6s;
}
.city-fest-card:hover .city-fest-img { transform: scale(1.05); }
.city-fest-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%);
  z-index: 1;
}
.city-fest-content {
  position: absolute; bottom: 0; left: 0; right: 0;
  z-index: 2; padding: 32px;
}
.city-fest-tag {
  display: inline-block; padding: 4px 14px;
  border-radius: 20px; font-size: 12px; font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #f59e0b, #fb923c);
  margin-bottom: 12px;
}
.city-fest-title {
  font-size: 32px; font-weight: 800;
  color: #fff; margin-bottom: 8px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.4);
}
.city-fest-subtitle {
  font-size: 14px; color: rgba(255,255,255,0.92);
  margin-bottom: 18px;
  text-shadow: 0 1px 2px rgba(0,0,0,0.3);
}
.city-fest-stats {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 12px; max-width: 600px;
}
.city-fest-stat {
  background: rgba(255,255,255,0.12);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 10px;
  padding: 10px 12px; text-align: center;
}
.city-fest-stat-num {
  font-size: 18px; font-weight: 800;
  color: #fff; line-height: 1.1; margin-bottom: 2px;
}
.city-fest-stat-label {
  font-size: 11px; color: rgba(255,255,255,0.85);
}

/* ========== 民族文化卡片 ========== */
.ethnic-card {
  position: relative; height: 320px;
  border-radius: 16px; overflow: hidden; cursor: pointer;
  transition: transform 0.4s, box-shadow 0.4s, opacity 0.6s;
  opacity: 0; transform: translateY(30px);
}
.ethnic-card.is-visible { opacity: 1; transform: translateY(0); }
.ethnic-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.2);
}
.ethnic-img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover; z-index: 0;
  transition: transform 0.6s;
}
.ethnic-card:hover .ethnic-img { transform: scale(1.06); }
.ethnic-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%);
  z-index: 1;
}
.ethnic-content {
  position: absolute; bottom: 0; left: 0; right: 0;
  z-index: 2; padding: 24px;
}
.ethnic-title {
  font-size: 28px; font-weight: 800;
  color: #fff; margin-bottom: 4px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.4);
}
.ethnic-subtitle {
  font-size: 12px; color: rgba(255,255,255,0.7);
  margin-bottom: 10px; letter-spacing: 0.5px;
}
.ethnic-desc {
  font-size: 13.5px; color: rgba(255,255,255,0.92);
  line-height: 1.55; margin-bottom: 12px;
  text-shadow: 0 1px 2px rgba(0,0,0,0.3);
}
.ethnic-cta {
  display: inline-block; font-size: 12px; font-weight: 600;
  color: #fff; padding: 5px 12px; border-radius: 14px;
  background: rgba(255,255,255,0.18);
  border: 1px solid rgba(255,255,255,0.3);
  transition: all 0.25s;
}
.ethnic-card:hover .ethnic-cta { background: rgba(255,255,255,0.32); }

/* ========== 非遗卡片 ========== */
.heritage-card {
  position: relative; height: 360px;
  border-radius: 14px; overflow: hidden;
  transition: transform 0.4s, box-shadow 0.4s, opacity 0.6s;
  opacity: 0; transform: translateY(30px);
}
.heritage-card.is-visible { opacity: 1; transform: translateY(0); }
.heritage-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.2);
}
.heritage-img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover; z-index: 0;
  transition: transform 0.6s;
}
.heritage-card:hover .heritage-img { transform: scale(1.06); }
.heritage-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.1) 100%);
  z-index: 1;
}
.heritage-body {
  position: absolute; bottom: 0; left: 0; right: 0;
  z-index: 2; padding: 20px;
}
.heritage-title {
  font-size: 17px; font-weight: 700;
  color: #fff; margin-bottom: 4px;
  text-shadow: 0 1px 3px rgba(0,0,0,0.4);
  line-height: 1.3;
}
.heritage-subtitle {
  font-size: 11px; color: rgba(255,255,255,0.7);
  margin-bottom: 8px; font-weight: 500;
}
.heritage-desc {
  font-size: 12.5px; color: rgba(255,255,255,0.9);
  line-height: 1.55; margin-bottom: 10px;
  display: -webkit-box; -webkit-line-clamp: 3;
  -webkit-box-orient: vertical; overflow: hidden;
}
.heritage-cta {
  display: inline-block; font-size: 11.5px; font-weight: 600;
  color: #fff; padding: 4px 10px; border-radius: 12px;
  background: rgba(255,255,255,0.2);
  border: 1px solid rgba(255,255,255,0.3);
}
.heritage-card:hover .heritage-cta { background: rgba(255,255,255,0.32); }

/* ========== 非遗工艺步骤条 ========== */
.craft-steps-section {
  margin-top: 48px;
  padding-top: 36px;
  border-top: 1px solid #e2e8f0;
}
.craft-tabs {
  display: flex; gap: 8px; justify-content: center;
  margin-bottom: 28px;
}
.craft-tab {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 10px 20px; border-radius: 14px;
  font-size: 14px; font-weight: 600;
  color: #475569; background: #fff;
  border: 1px solid #e2e8f0; cursor: pointer;
  transition: all 0.25s;
}
.craft-tab:hover { border-color: #5eead4; color: #0d9488; }
.craft-tab.is-active {
  background: linear-gradient(135deg, #0d9488, #14b8a6);
  color: #fff; border-color: transparent;
  box-shadow: 0 4px 12px rgba(13, 148, 136, 0.25);
}
.craft-progress {
  position: relative; display: flex;
  align-items: center; justify-content: space-between;
  max-width: 600px; margin: 0 auto 28px;
  padding: 0 8px;
}
.craft-progress-line {
  position: absolute; left: 8px; right: 8px;
  top: 50%; height: 4px;
  background: #e2e8f0; border-radius: 2px;
  transform: translateY(-50%);
}
.craft-progress-fill {
  height: 100%; border-radius: 2px;
  background: linear-gradient(90deg, #0d9488, #14b8a6);
  transition: width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
.craft-step-dot {
  position: relative; z-index: 1;
  width: 36px; height: 36px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700;
  color: #64748b; background: #fff;
  border: 2px solid #cbd5e1;
  cursor: pointer;
  transition: all 0.3s;
}
.craft-step-dot.is-done {
  background: #0d9488; color: #fff;
  border-color: #0d9488;
}
.craft-step-dot.is-current {
  background: linear-gradient(135deg, #0d9488, #14b8a6);
  color: #fff; border-color: transparent;
  box-shadow: 0 0 0 4px rgba(13, 148, 136, 0.2);
  transform: scale(1.15);
}
.craft-dot-inner { line-height: 1; }
.craft-content-card {
  background: #fff;
  border-radius: 16px;
  padding: 28px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  max-width: 600px;
  margin: 0 auto;
}
.craft-content-header {
  display: flex; align-items: center; gap: 12px;
  margin-bottom: 14px;
}
.craft-step-badge {
  display: inline-block; padding: 4px 12px;
  border-radius: 20px; font-size: 12px; font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #0d9488, #14b8a6);
}
.craft-step-name {
  font-size: 18px; font-weight: 700;
  color: #065f46;
}
.craft-step-desc {
  font-size: 14px; color: #475569;
  line-height: 1.7; margin-bottom: 20px;
}
.craft-nav {
  display: flex; gap: 12px; justify-content: flex-end;
}
.craft-nav-btn {
  padding: 8px 18px; border-radius: 12px;
  font-size: 13px; font-weight: 600;
  color: #0d9488; background: #f0fdf4;
  border: 1px solid #99f6e4;
  cursor: pointer; transition: all 0.25s;
}
.craft-nav-btn:hover:not(:disabled) {
  background: #ccfbf1;
}
.craft-nav-btn:disabled {
  opacity: 0.4; cursor: not-allowed;
}
.craft-nav-btn-next {
  background: linear-gradient(135deg, #0d9488, #14b8a6);
  color: #fff; border-color: transparent;
}
.craft-nav-btn-next:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(13, 148, 136, 0.3);
}

/* ========== 历史名人卡片 ========== */
.figure-card {
  border-radius: 16px; overflow: hidden;
  background: #fff; border: 1px solid #e2e8f0;
  transition: transform 0.4s, box-shadow 0.4s, opacity 0.6s;
  cursor: pointer;
  opacity: 0; transform: translateY(30px);
}
.figure-card.is-visible { opacity: 1; transform: translateY(0); }
.figure-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.15);
}
.figure-banner {
  position: relative; height: 180px; overflow: hidden;
}
.figure-img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover; z-index: 0;
  transition: transform 0.6s;
}
.figure-card:hover .figure-img { transform: scale(1.05); }
.figure-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 100%);
  z-index: 1;
}
.figure-banner-content {
  position: absolute; bottom: 0; left: 0; right: 0;
  z-index: 2; padding: 20px 24px;
}
.figure-name {
  font-size: 24px; font-weight: 800;
  color: #fff; margin-bottom: 2px;
  text-shadow: 0 1px 3px rgba(0,0,0,0.4);
}
.figure-subtitle {
  font-size: 13px; color: rgba(255,255,255,0.9);
  text-shadow: 0 1px 2px rgba(0,0,0,0.3);
}
.figure-body { padding: 20px 24px 22px; }
.figure-desc {
  font-size: 13.5px; color: #475569;
  line-height: 1.7; margin-bottom: 12px;
}
.figure-tags {
  display: flex; flex-wrap: wrap; gap: 6px;
  margin-bottom: 12px;
}
.figure-tag {
  font-size: 11px; font-weight: 600;
  color: #0d9488; background: #ccfbf1;
  padding: 3px 10px; border-radius: 12px;
}
.figure-cta {
  display: inline-block; font-size: 12px;
  font-weight: 600; color: #0d9488;
  transition: gap 0.25s;
}

/* ========== 诗词角 ========== */
.poem-section {
  margin-top: 40px;
  background: linear-gradient(135deg, #065f46 0%, #0d9488 40%, #115e59 100%);
  border-radius: 20px;
  padding: 36px 32px;
  color: #fff;
}
.poem-header {
  display: flex; align-items: center; gap: 16px;
  margin-bottom: 24px;
}
.poem-header-icon {
  width: 52px; height: 52px;
  border-radius: 16px;
  background: rgba(255,255,255,0.12);
  display: flex; align-items: center; justify-content: center;
  font-size: 26px;
  border: 1px solid rgba(255,255,255,0.15);
}
.poem-header-title {
  font-size: 20px; font-weight: 700;
  color: #fff; margin-bottom: 2px;
}
.poem-header-sub {
  font-size: 13px; color: rgba(255,255,255,0.7);
}
.poem-tabs {
  display: flex; gap: 8px;
  margin-bottom: 24px; flex-wrap: wrap;
}
.poem-tab {
  padding: 7px 16px; border-radius: 14px;
  font-size: 13px; font-weight: 500;
  color: rgba(255,255,255,0.75);
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  cursor: pointer; transition: all 0.25s;
}
.poem-tab:hover {
  background: rgba(255,255,255,0.15);
  color: #fff;
}
.poem-tab.is-active {
  background: rgba(255,255,255,0.22);
  color: #fff; font-weight: 600;
  border-color: rgba(255,255,255,0.3);
}
.poem-display {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  padding: 28px 32px;
}
.poem-title-row {
  font-size: 18px; font-weight: 600;
  color: #5eead4; margin-bottom: 18px;
  letter-spacing: 1px;
}
.poem-lines {
  min-height: 200px;
}
.poem-line {
  font-size: 17px; font-weight: 400;
  color: rgba(255,255,255,0.92);
  line-height: 2.2;
  letter-spacing: 2px;
}
.poem-cursor {
  display: inline-block;
  color: #5eead4;
  animation: blink 0.7s infinite;
  margin-left: 2px;
  font-weight: 300;
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
.poem-typing-hint {
  display: flex; align-items: center; gap: 6px;
  margin-top: 14px;
  font-size: 12px; color: rgba(255,255,255,0.5);
}
.poem-typing-dot {
  width: 5px; height: 5px;
  border-radius: 50%;
  background: rgba(255,255,255,0.4);
  animation: dotPulse 1.2s infinite;
}
.poem-typing-dot:nth-child(2) { animation-delay: 0.2s; }
.poem-typing-dot:nth-child(3) { animation-delay: 0.4s; }
@keyframes dotPulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
}

/* ========== 民俗节庆卡片 ========== */
.festival-card {
  border-radius: 16px; overflow: hidden;
  background: #fff; border: 1px solid #e2e8f0;
  transition: transform 0.4s, box-shadow 0.4s, opacity 0.6s;
  opacity: 0; transform: translateY(30px);
  display: flex; flex-direction: column;
}
.festival-card.is-visible { opacity: 1; transform: translateY(0); }
.festival-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.15);
}
.festival-img-wrap {
  position: relative; height: 200px; overflow: hidden;
}
.festival-img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover; z-index: 0;
  transition: transform 0.6s;
}
.festival-card:hover .festival-img { transform: scale(1.05); }
.festival-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.7) 0%, transparent 50%);
  z-index: 1;
}
.festival-tag {
  position: absolute; top: 14px; left: 14px; z-index: 2;
  padding: 4px 12px; border-radius: 20px;
  font-size: 11px; font-weight: 700; color: #fff;
  background: linear-gradient(135deg, #0d9488, #14b8a6);
}
.festival-body {
  padding: 20px 24px 22px;
  flex: 1; display: flex; flex-direction: column;
}
.festival-title {
  font-size: 19px; font-weight: 700;
  color: #1e293b; margin-bottom: 6px;
}
.festival-desc {
  font-size: 13px; color: #64748b;
  line-height: 1.6; margin-bottom: 10px; flex: 1;
}
.festival-cta {
  font-size: 12px; font-weight: 600; color: #0d9488;
}

/* ========== 文化地标卡片 ========== */
.landmark-card {
  border-radius: 14px; overflow: hidden;
  background: #fff; border: 1px solid #e2e8f0;
  transition: transform 0.4s, box-shadow 0.4s, opacity 0.6s;
  cursor: pointer;
  opacity: 0; transform: translateY(30px);
}
.landmark-card.is-visible { opacity: 1; transform: translateY(0); }
.landmark-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.15);
}
.landmark-img-wrap {
  position: relative; height: 180px; overflow: hidden;
}
.landmark-img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover; z-index: 0;
  transition: transform 0.6s;
}
.landmark-card:hover .landmark-img { transform: scale(1.05); }
.landmark-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(0deg, rgba(0,0,0,0.65) 0%, transparent 50%);
  z-index: 1;
}
.landmark-tag {
  position: absolute; top: 12px; left: 12px; z-index: 2;
  padding: 3px 10px; border-radius: 20px;
  font-size: 10.5px; font-weight: 700; color: #fff;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255,255,255,0.3);
}
.landmark-body { padding: 16px 18px 20px; }
.landmark-title {
  font-size: 17px; font-weight: 700;
  color: #1e293b; margin-bottom: 6px;
}
.landmark-desc {
  font-size: 12.5px; color: #64748b;
  line-height: 1.6; margin-bottom: 10px;
  display: -webkit-box; -webkit-line-clamp: 2;
  -webkit-box-orient: vertical; overflow: hidden;
}
.landmark-cta {
  font-size: 12px; font-weight: 600; color: #0d9488;
}

/* ========== 知识问答 ========== */
.quiz-section {
  background: #fff;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  padding: 32px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
}
.quiz-header {
  display: flex; align-items: center; gap: 16px;
  margin-bottom: 24px;
}
.quiz-header-icon {
  width: 52px; height: 52px;
  border-radius: 16px;
  background: linear-gradient(135deg, #0d9488, #14b8a6);
  display: flex; align-items: center; justify-content: center;
  font-size: 26px; color: #fff;
}
.quiz-header-title {
  font-size: 20px; font-weight: 700;
  color: #065f46;
}
.quiz-header-sub {
  font-size: 13px; color: #64748b;
}
.quiz-start {
  text-align: center; padding: 40px 0;
}
.quiz-start-emoji {
  font-size: 56px; margin-bottom: 16px;
}
.quiz-start-text {
  font-size: 15px; color: #475569;
  margin-bottom: 24px;
}
.quiz-start-btn {
  display: inline-block;
  padding: 12px 36px;
  border-radius: 14px;
  font-size: 15px; font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #0d9488, #14b8a6);
  border: none; cursor: pointer;
  box-shadow: 0 4px 16px rgba(13, 148, 136, 0.3);
  transition: all 0.3s;
}
.quiz-start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(13, 148, 136, 0.4);
}
.quiz-body { position: relative; }
.quiz-progress-bar {
  height: 4px; border-radius: 2px;
  background: #e2e8f0; margin-bottom: 8px;
  overflow: hidden;
}
.quiz-progress-fill {
  height: 100%; border-radius: 2px;
  background: linear-gradient(90deg, #0d9488, #14b8a6);
  transition: width 0.4s;
}
.quiz-progress-text {
  font-size: 12px; color: #94a3b8;
  margin-bottom: 20px;
}
.quiz-question {
  font-size: 18px; font-weight: 700;
  color: #1e293b; margin-bottom: 20px;
  line-height: 1.5;
}
.quiz-options {
  display: flex; flex-direction: column; gap: 10px;
}
.quiz-option {
  display: flex; align-items: center; gap: 14px;
  padding: 14px 18px; border-radius: 14px;
  font-size: 14px; color: #334155;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  cursor: pointer; transition: all 0.25s;
  text-align: left;
  position: relative;
}
.quiz-option:hover:not(.is-correct):not(.is-wrong) {
  border-color: #5eead4;
  background: #f0fdf4;
}
.quiz-option-letter {
  width: 30px; height: 30px;
  border-radius: 10px;
  background: #ccfbf1;
  color: #0d9488;
  font-size: 13px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  transition: all 0.25s;
}
.quiz-option.is-correct {
  background: #ecfdf5;
  border-color: #6ee7b7;
}
.quiz-option.is-correct .quiz-option-letter {
  background: #10b981; color: #fff;
}
.quiz-option.is-wrong {
  background: #fef2f2;
  border-color: #fca5a5;
}
.quiz-option.is-wrong .quiz-option-letter {
  background: #ef4444; color: #fff;
}
.quiz-option-check {
  position: absolute; right: 16px;
  color: #10b981; font-size: 18px; font-weight: 700;
}
.quiz-option-cross {
  position: absolute; right: 16px;
  color: #ef4444; font-size: 18px; font-weight: 700;
}
.quiz-explain {
  display: flex; align-items: flex-start; gap: 10px;
  margin-top: 18px; padding: 16px 18px;
  background: #fefce8;
  border-radius: 14px;
  border: 1px solid #fde68a;
}
.quiz-explain-icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }
.quiz-explain p {
  font-size: 13px; color: #713f12;
  line-height: 1.6;
}
.quiz-next-wrap {
  text-align: right; margin-top: 18px;
}
.quiz-next-btn {
  display: inline-block;
  padding: 10px 24px; border-radius: 12px;
  font-size: 14px; font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #0d9488, #14b8a6);
  border: none; cursor: pointer;
  transition: all 0.25s;
}
.quiz-next-btn:hover {
  box-shadow: 0 4px 12px rgba(13, 148, 136, 0.3);
}
.quiz-result {
  text-align: center; padding: 40px 0;
}
.quiz-result-emoji { font-size: 64px; margin-bottom: 16px; }
.quiz-result-score { margin-bottom: 12px; }
.quiz-result-num {
  font-size: 48px; font-weight: 800;
  background: linear-gradient(135deg, #0d9488, #14b8a6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.quiz-result-total {
  font-size: 20px; color: #94a3b8; font-weight: 600;
}
.quiz-result-text {
  font-size: 15px; color: #475569;
  margin-bottom: 24px;
}

/* ========== 底部 CTA ========== */
.cta-card {
  background: #fff; border: 1px solid #ccfbf1;
  border-radius: 16px; padding: 24px 22px 22px;
  transition: all 0.35s;
  box-shadow: 0 2px 12px rgba(13,148,136,0.06);
  display: flex; flex-direction: column;
  min-height: 200px;
}
.cta-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(13,148,136,0.15);
  border-color: #5eead4;
}
.cta-emoji {
  width: 48px; height: 48px;
  border-radius: 14px; color: #fff;
  font-size: 24px;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 14px;
}
.cta-tag {
  display: inline-block; padding: 3px 10px;
  border-radius: 20px; font-size: 11px; font-weight: 700;
  color: #0d9488; background: #ccfbf1;
  margin-bottom: 8px; align-self: flex-start;
}
.cta-title {
  font-size: 19px; font-weight: 800;
  color: #065f46; margin-bottom: 4px;
}
.cta-desc {
  font-size: 13px; color: #64748b;
  line-height: 1.5; margin-bottom: 14px; flex: 1;
}
.cta-action {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13px; font-weight: 700;
  color: #14b8a6; padding-top: 12px;
  border-top: 1px solid #ccfbf1;
  transition: gap 0.3s, color 0.3s;
}
.cta-card:hover .cta-action {
  gap: 10px; color: #0d9488;
}

/* ========== 响应式 ========== */
@media (max-width: 768px) {
  .culture-banner { min-height: 420px; }
  .city-fest-card { height: 320px; }
  .city-fest-content { padding: 20px; }
  .city-fest-title { font-size: 24px; }
  .ethnic-card { height: 280px; }
  .heritage-card { height: 340px; }
  .timeline-item,
  .timeline-item.is-right {
    width: 100%; margin-left: 0;
    padding: 0 0 28px 56px;
    text-align: left;
  }
  .timeline-line-bg,
  .timeline-line-fill { left: 22px; }
  .timeline-dot,
  .timeline-item.is-right .timeline-dot { left: 0; right: auto; }
  .timeline-era-badge { left: 22px; transform: translateX(-50%) translateY(-28px); }
  .tl-card-header { justify-content: flex-start !important; }
  .tl-card-actions { justify-content: flex-start !important; }
  .tl-era-nav { gap: 5px; }
  .tl-era-btn { padding: 5px 10px; font-size: 11px; }
  .poem-section { padding: 24px 20px; }
  .poem-display { padding: 20px; }
  .poem-line { font-size: 15px; }
  .quiz-section { padding: 20px; }
}
</style>
