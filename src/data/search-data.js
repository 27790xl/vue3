import expNightCruise from '@/assets/images/exp-night-cruise.jpg'
import expMuseum from '@/assets/images/exp-museum.jpg'
import expLongtan from '@/assets/images/exp-longtan.jpg'
import expLuosifen from '@/assets/images/exp-luosifen.jpg'

/**
 * 全局搜索数据源
 * 每新增一个页面内容，往此数组追加一条即可
 */
export const searchData = [
  {
    id: 1,
    title: '柳江夜游',
    subtitle: '乘船夜游百里柳江，两岸灯火璀璨，瀑布群流光溢彩',
    category: '柳州夜景',
    image: expNightCruise,
    route: '/landscapes',
    rating: 4.8,
    reviews: 128,
  },
  {
    id: 2,
    title: '柳州博物馆',
    subtitle: '探寻柳州千年历史，从石器时代到工业重镇的辉煌',
    category: '文化探索',
    image: expMuseum,
    route: '/landscapes',
    rating: 4.6,
    reviews: 96,
  },
  {
    id: 3,
    title: '龙潭公园',
    subtitle: '喀斯特奇峰环绕碧潭，漫步林间感受大自然的鬼斧神工',
    category: '自然风光',
    image: expLongtan,
    route: '/landscapes',
    rating: 4.9,
    reviews: 256,
  },
  {
    id: 4,
    title: '螺蛳粉体验',
    subtitle: '嗦一碗正宗柳州螺蛳粉，酸辣鲜爽回味无穷',
    category: '地道美食',
    image: expLuosifen,
    route: '/landscapes',
    rating: 4.7,
    reviews: 512,
  },
  {
    id: 5,
    title: '百里柳江全景',
    subtitle: '群山环抱之中，柳江如碧绿丝带穿城而过，勾勒山水工业城的壮美画卷',
    category: '柳州全景',
    image: null,
    route: '/landscapes',
    rating: 5.0,
    reviews: 320,
  },
  {
    id: 6,
    title: '文慧桥夜色',
    subtitle: '灯火璀璨的文慧桥横跨柳江，倒影如星河坠入水面',
    category: '柳州夜景',
    image: null,
    route: '/landscapes',
    rating: 4.7,
    reviews: 188,
  },
  {
    id: 7,
    title: '晚霞映龙城',
    subtitle: '粉色霞光铺满天际，整个柳州城笼罩在温柔的暮色之中',
    category: '自然风光',
    image: null,
    route: '/landscapes',
    rating: 4.9,
    reviews: 210,
  },
  {
    id: 8,
    title: '窑埠古镇·紫荆花',
    subtitle: '四月紫荆花盛开，粉白花海与古镇青砖黛瓦相映成趣，尽显岭南风情',
    category: '文化探索',
    image: null,
    route: '/landscapes',
    rating: 4.8,
    reviews: 176,
  },
]
