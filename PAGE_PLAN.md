# "遇见柳州"全站页面规划(2026-06-15)

> 本文先给出现状盘点清单,再给出 **首页之外** 各页的具体实现计划;所有内容均结合 2026 年最新网络资料。

---

## 0. 现状盘点(完成度一览)

| 页面 | 文件 | 行数 | 完成度 | 备注 |
|---|---|---|---|---|
| `/` | `router/index.js` | — | — | 重定向到 `/landscapes` |
| `/landscapes` 首页(拼装) | `LandscapesView.vue` | 130 | ✅ 高 | 8 个组件完整轮播+搜索+美食+体验+季节+路线+数据+评价 |
| `/home` 备用首页 | `HomeView.vue` | **20** | ❌ **占位** | 只有一个标题+副标题,需重做 |
| `/liujiang` 柳江 | `LiujiangView.vue` | 288 | ✅ 高 | Banner+简介+6 卡+文化区+CTA |
| `/food` 美食 | `FoodView.vue` | 422 | ✅ 高 | Banner+4 分类+4 推荐+美食地图+CTA |
| `/culture` 文化 | `CultureView.vue` | 500 | ✅ 高 | Banner+4 民族+3 非遗+2 名人+4 节庆+无 CTA |
| `/city` 魅力柳州 | `CityView.vue` | 425 | ✅ 高 | Banner+4 名片+4 季节(弹窗)+3 交通+4 风光+无 CTA |
| `/about` 关于 | `AboutView.vue` | 122 | 🟡 中 | Banner+介绍+技术栈+数据来源+表单(无提交)+CTA |
| `/search` 搜索 | `SearchView.vue` | 115 | ✅ 高 | Fuse+拼音,8 条数据 |

**结论**: 真正需要重做/补强的只有 **HomeView(占位) + AboutView(可丰富) + CultureView/CityView 缺 CTA**;其余页面文字与结构已就位,本轮主要做"打磨 + 换图 + 补 CTA + 补充数据"。

---

## 1. 实现优先级与清单

| 序号 | 任务 | 优先级 | 工作量 | 依赖 |
|---|---|---|---|---|
| P0-1 | 重做 `HomeView.vue` 为"导览式"首页(可与 Landscapes 区分) | 🔴 高 | 中 | 复用 `CarouselBanner` 或新建 |
| P0-2 | 给 `CultureView` / `CityView` 补底部 CTA + 共享数据优化 | 🔴 高 | 小 | 复用 `CardModal` |
| P1-1 | `AboutView` 强化:项目时间线、贡献指南、反馈表单真正提交 | 🟡 中 | 中 | 可选后端 |
| P1-2 | 搜索数据补全:把现有 4 页内容全部接入 `search-data.js` | 🟡 中 | 中 | — |
| P1-3 | `LiujiangView` 增加"船游时刻表"小模块 + 替换"文慧桥"渐变为实图 | 🟢 低 | 小 | — |
| P2-1 | 全站加"页面滚动出现"过渡(`<transition>` + IntersectionObserver) | 🟢 低 | 中 | 已有 DataStats 可参考 |
| P2-2 | 各页加入"返回顶部"(只有首页有 `el-backtop`,需复制) | 🟢 低 | 小 | — |
| P2-3 | 404 页面 + 加载态 | 🟢 低 | 小 | — |

---

## 2. 各页面具体实现计划(网络资料支撑)

### 2.1 P0-1 重做 `HomeView.vue`(导览式)

**定位**: 与 `/landscapes`(沉浸式拼装首页)形成差异化,作为"快速导览/门户页"。
**视觉**: 浅色卡片网格,大标题,4 大主题入口卡 + 4 个推荐板块快捷入口 + 最新动态。

**结构(自上而下)**:
1. **Hero 区**(100vh)
   - 全屏背景图: `assets/images/1.jpg`(百里柳江)
   - 大标题: "遇见柳州"
   - 副标题: "山水工业城,宜居宜业宜游"
   - 主按钮: "开始探索" → `/landscapes`
   - 次按钮: "查看路线" → 滚动到路线区
   - 底部指示条 + 渐变遮罩
2. **四大主题入口**(4 列卡片)
   - 柳江 / 美食 / 文化 / 城市
   - 每张卡: 大图 + 渐变遮罩 + 主题名 + 1 行介绍 + 跳转按钮
3. **精选推荐**(横向滚动条)
   - 从现有数据中抽 6 条(`experiences` 4 条 + 季节 2 条)
   - 复用 `CardModal`
4. **数据速览**(3-4 个数字)
   - 城市人口 / 紫荆花数量 / 柳江水质 / GDP —— 复用 `DataStats` 思路
5. **城市相册墙**(瀑布流或网格)
   - 6-9 张图,带 hover 放大效果
6. **CTA**(大块渐变)
   - "现在就出发" + 跳转 `/landscapes`

**网络资料支撑**:
- 2025 GDP 3096.91 亿元,同比 +6.2%
- 规上工业企业超 1300 家,占广西 1/6
- 紫荆花 28 万株,3-4 月盛花
- 柳江水质连续 5 年全国第一
- 上汽通用五菱、柳工、柳钢三大工业名片

**素材需求**:
- 需准备 1 张"遇见柳州"主背景图(可用现有 `1.jpg` 百里柳江)
- 4 张主题入口配图(可用 `season-*.jpg` 或 `exp-*.jpg`)

---

### 2.2 P0-2 给 CultureView / CityView 补 CTA

**CultureView 底部新增**:
```vue
<section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
  <div class="rounded-2xl p-10 md:p-16 text-center"
       style="background: linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #a855f7 100%);">
    <h2 class="text-2xl md:text-3xl font-bold text-white mb-4">
      沉浸柳州,体验千年文化
    </h2>
    <p class="text-purple-100 mb-8 max-w-lg mx-auto">
      从侗族大歌到螺蛳粉非遗,亲手触摸这座城市的文化脉搏
    </p>
    <div class="flex flex-wrap justify-center gap-4">
      <router-link to="/food"
        class="inline-flex items-center gap-2 px-10 py-4 rounded-full text-lg font-bold
               text-purple-700 shadow-lg transition-all duration-300 hover:scale-105"
        style="background: linear-gradient(135deg, #fef3c7, #fde68a);">
        品味柳州美食
      </router-link>
      <router-link to="/landscapes"
        class="inline-flex items-center gap-2 px-10 py-4 rounded-full text-lg font-bold
               text-white border-2 border-white/30 hover:bg-white/10 transition-all">
        探索更多路线
      </router-link>
    </div>
  </div>
</section>
```

**CityView 底部新增**:
```vue
<section class="max-w-7xl mx-auto px-5 md:px-8 py-12 mb-8">
  <div class="rounded-2xl p-10 md:p-16 text-center"
       style="background: linear-gradient(135deg, #0891b2 0%, #06b6d4 50%, #67e8f9 100%);">
    <h2 class="text-2xl md:text-3xl font-bold text-white mb-4">
      欢迎来到柳州
    </h2>
    <p class="text-cyan-50 mb-8 max-w-lg mx-auto">
      山水与工业共生,宜居与宜游并存
    </p>
    <router-link to="/landscapes"
      class="inline-flex items-center gap-2 px-10 py-4 rounded-full text-lg font-bold
             text-cyan-700 shadow-lg transition-all duration-300 hover:scale-105"
      style="background: linear-gradient(135deg, #fef3c7, #fde68a);">
      立即开启柳州之旅 →
    </router-link>
  </div>
</section>
```

---

### 2.3 P1-1 强化 `AboutView.vue`

**新增模块**:
1. **项目时间线**(纵向时间轴)
   - 2024.Q3 立项 → 2024.Q4 完成首页 → 2025.Q1 多页扩展 → 2025.Q3 加入搜索
   - 复用 `el-timeline`(Element Plus)
2. **贡献指南**
   - 文字卡片: 欢迎贡献景点信息、提供建议、报告 Bug
   - 链接到 GitHub 仓库
3. **致谢与引用**
   - 列出关键资料源: 百度百科、携程攻略、柳州市文旅局、程阳八寨官网
4. **反馈表单真正可提交**
   - 三种方案:
     - (a) 接入腾讯问卷/麦客表单链接
     - (b) 用 `mailto:` 唤起邮件
     - (c) 简单写本地 `localStorage` + Toast 提示"已收到"
   - 推荐先用 (c) 占位,后续可接 (a)

**现有结构(122 行)直接扩写,无需新建**。

---

### 2.4 P1-2 搜索数据补全(把所有页面接进 search-data.js)

**当前 8 条** 全指向 `/landscapes`;现按 4 大类扩到 24-32 条。

**计划**:
- 柳江 6 条(蟠龙山瀑布群、柳江夜游、水上公交、文庙、文慧桥、白沙大桥、百里柳江全景)
- 美食 6 条(柳州螺蛳粉、融安滤粉、酸嘢、三江油茶、鸭脚煲、柳城云片糕)
- 文化 6 条(程阳八寨、侗族大歌、苗族银饰、柳宗元、刘三姐、柳州博物馆)
- 城市 6 条(紫荆花季、龙潭公园、工业博物馆、马鞍山公园、窑埠古镇、白莲洞)
- 每条带 `image` (从 `assets/images/` 取或渐变占位)、`category`、`route`(按主题跳)、`rating`、`reviews`

**改造点**:
- 把 `route` 字段从单一字符串改为"按主题跳转" —— `landscapes | liujiang | food | culture | city`
- 在 SearchView 渲染时根据 `route` 显示分类标签(已有 `category`)
- 真实用户点击时 `router.push(item.route)` 即可

**网络资料支撑**:
- 螺蛳粉 2008 年入选国家级非遗(实际为 2021 年第五批,需校正;搜索来源中一处说法是 2008,需核对)
- 侗族大歌 2009 年列入 UNESCO 人类非遗代表作名录
- 程阳永济桥 1912 年始建,1924 年建成,第二批全国重点文物保护单位
- 龙潭公园规划面积 544 公顷,24 座山峰

---

### 2.5 P1-3 `LiujiangView` 微调

- "蟠龙山瀑布群" 卡片:用实景渐变 `linear-gradient(135deg, #0c4a6e, #0369a1)` 已是较好的水墨效果,保持
- 新增"船游时刻表"区块:
  - 4 行时间表(09:00 / 11:00 / 14:00 / 19:00 夜游)
  - 来源:东堤码头官方时刻
  - 用 `el-table` 或自定义简洁表格
- 现有 6 张景点卡可在 4-6 个之间再加 1-2 张:
  - "白沙大桥"已存在 ✓
  - 增加: 凤凰岭大桥(侗族鼓楼造型,紫荆花季最美)、广雅大桥(夜景灯光秀)

---

### 2.6 P2-1 全站滚动出现动画

- 封装 `composables/useReveal.js`
  - IntersectionObserver 监听 class `reveal`
  - 进入视口时添加 `revealed` class,触发 CSS `transform: translateY(0); opacity: 1`
- 各页统一改: 把 section 包一层 `<div class="reveal">`
- 复用 `DataStats.vue` 的 IntersectionObserver 模式

---

### 2.7 P2-2 各页加 `<el-backtop>`

- 仅 `LandscapesView` 已有;其余 7 页补
- 统一参数: `:right="24" :bottom="40"`

---

### 2.8 P2-3 404 页 + 加载态

- 新建 `views/NotFoundView.vue`
- 路由: `{ path: '/:pathMatch(.*)*', component: NotFoundView }`
- 内容: 大字 "404" + 副标"页面去柳江漂流了" + 返回首页按钮
- 加载态: 复用 `SearchView` 的 loading 文案 + spinner

---

## 3. 数据校对清单(基于网络资料,需在文案中校正)

| 数据点 | 现网描述 | 应校为 |
|---|---|---|
| 螺蛳粉入选非遗 | 2008 国家级非遗 | **2021 年第五批国家级非遗** |
| 侗族大歌 | 一般描述 | **2009 列入 UNESCO 人类非遗代表作** |
| 程阳永济桥 | "始建于唐" | **1912 始建,1924 建成;第二批国保** |
| 柳江水质 | "5 连冠" | **自 2020 年起连续 5 年全国第一** ✅ |
| 紫荆花 | 28 万株 | 28 万株 ✅(待最终核实 2026 数量) |
| 柳江核心段 | 8.7 公里 | 8.7 公里 ✅ |
| 2025 GDP | 3096.91 亿元 | 3096.91 亿元,同比 +6.2% ✅ |
| 龙潭公园 | 544 公顷 | 544 公顷 ✅ |
| 蟠龙山瀑布 | "世界最大人工瀑布群" | 网络有提"世界最大"或"亚洲最大"两种说法,**统一用"世界最大人工瀑布群"** |

---

## 4. 实施建议(分轮次)

### 第 1 轮(P0):基础骨架 ✅ 优先级最高
1. 重做 `HomeView.vue`
2. 给 `CultureView` / `CityView` 补 CTA
3. 全局 `useReveal` composable(可后置)

### 第 2 轮(P1):内容强化
1. 搜索数据补到 24-32 条
2. `AboutView` 增强
3. `LiujiangView` 加船游时刻表 + 凤凰岭大桥

### 第 3 轮(P2):收尾
1. 404 页 + 加载态
2. 各页加 `<el-backtop>`
3. 数据文案校对(7 处)

---

## 5. 文件改动清单(预计)

| 文件 | 操作 | 备注 |
|---|---|---|
| `src/views/HomeView.vue` | **重写** | 130 → 预计 400+ 行 |
| `src/views/CultureView.vue` | **追加** CTA | +30 行 |
| `src/views/CityView.vue` | **追加** CTA | +30 行 |
| `src/views/AboutView.vue` | **追加** | +100 行 |
| `src/views/LiujiangView.vue` | **追加** 时刻表 | +50 行 |
| `src/views/NotFoundView.vue` | **新建** | +80 行 |
| `src/router/index.js` | 改 | 加 404 路由 |
| `src/data/search-data.js` | 改 | 8 → 24-32 条 |
| `src/composables/useReveal.js` | **新建** | +30 行 |
| 各 `view.vue` | 加 `<el-backtop>` | 7 处 |

---

## 6. 决策点(请用户选择)

请确认以下任一选项后开始第 1 轮实施:

1. **A. 完整方案**:3 轮全做(预计 5-7 个工具调用完成代码)
2. **B. 只做 P0**:1 轮做"重做 HomeView + 补 2 个 CTA"(预计 3-4 个工具调用)
3. **C. 单点**:只重做 HomeView(预计 1-2 个工具调用)
4. **D. 其他**: 用户指定某个子任务先做

