# 非首页页面 - 未完成功能清单

> 检查时间: 2026-06-15 23:31
> 范围: `/landscapes` 首页之外的全部 7 个页面 + NavBar 全局栏

---

## 一级问题(影响功能 — 必须修)

| # | 位置 | 问题 | 影响 |
|---|---|---|---|
| 1 | `LiujiangView.vue:263` | **"开始你的柳江之旅"按钮无 @click 死链接** | 用户点击无反应 |
| 2 | `FoodView.vue:217` | **"开始你的美食之旅"按钮无 @click 死链接** | 用户点击无反应 |
| 3 | `FoodView.vue:209` | CTA 区背景色仍为橙色渐变(`#9a3412→#ea580c→#f59e0b`)，**未随浅蓝统一** | 页面底部一片橙色，与全局浅蓝断裂 |
| 4 | `LandscapesView.vue:107` | 搜索按钮仍是绿色 `#22c55e`，**未随浅蓝统一** | 轮播图正下方的绿色按钮与全局浅蓝不一致 |

---

## 二级问题(影响体验 — 建议修)

| # | 位置 | 问题 | 影响 |
|---|---|---|---|
| 5 | `SearchView.vue` | **缺少 `<el-backtop :right="24" :bottom="40" />`** | 搜索结果多时无法快速回顶部(其余 6 个内容页都有) |
| 6 | `FoodView.vue:218` | CTA 按钮文字用橘色 class `text-orange-700` | 虽然按钮本体是米黄渐变，但文字橘色与蓝色主调不搭 |
| 7 | `FoodView.vue:214` | CTA 副标题用 `text-orange-100` | 同上 |
| 8 | `index.html:7` | `<title>首页 - 遇见柳州</title>` 全站用同一个 title | 各页面 title 不变，不利于 SEO，也不符合用户期望 |
| 9 | `LandscapesView.vue` | 搜索框占位符 "想去哪里探索？" | 可优化为更具体的提示，但非硬伤 |

---

## 三级问题(锦上添花)

| # | 位置 | 问题 |
|---|---|---|
| 10 | 所有内容页 | 没有 `<meta name="description">` 动态注入 |
| 11 | `NavBar.vue` | "魅力" 菜单文字较短，移动端可缩短或加图标 |
| 12 | `AboutView.vue` | 反馈表单虽有 localStorage 提交，但无邮件/后端真正通道 |

---

## 修复路线(按执行顺序)

### 第 1 步: 修死链接(5 分钟)
```
1. LiujiangView.vue line 263:
   给 <button> 加 @click="router.push('/liujiang')" 或 @click="document.querySelector('#spots').scrollIntoView({ behavior: 'smooth' })"
   
2. FoodView.vue line 217:
   给 <button> 加 @click="router.push('/food')" 或 goToFood()
```

### 第 2 步: 统一残留异色(5 分钟)
```
3. FoodView.vue CTA 区背景:
   橙色 #9a3412→#ea580c→#f59e0b → 浅蓝 #0c4a6e→#0369a1→#0ea5e9
   text-orange-100 → text-sky-100
   text-orange-700 → text-sky-700

4. LandscapesView.vue 搜索按钮:
   绿色 #22c55e → #0ea5e9(顺带 hover 色 #16a34a → #0284c7)
```

### 第 3 步: 补漏(2 分钟)
```
5. SearchView.vue 末位加 <el-backtop :right="24" :bottom="40" />
```

### 第 4 步: SEO / 页面标题(5 分钟)
```
6. 给每个页面的 index.html 或通过 useHead / document.title 动态设标题:
   - /landscapes → "遇见柳州 - 探索柳州，从这里开始"
   - /liujiang   → "柳江百里画卷 - 遇见柳州"
   - /food       → "柳州美食 - 遇见柳州"
   - /culture    → "文化柳州 - 遇见柳州"
   - /city       → "魅力柳州 - 遇见柳州"
   - /about      → "关于我们 - 遇见柳州"
   - /search     → "搜索 - 遇见柳州"
```

---

## 资源需求

| 类别 | 需求 | 说明 |
|---|---|---|
| **代码** | pnpm + Vue 3 基础 | 已有的技术栈即可 |
| **图片** | 无新增 | 现有素材够用 |
| **后端** | 暂无 | 反馈表单已有 localStorage 占位，不动后端 |
| **测试** | 手动点击每个 CTA + 搜索 | 开发机 `pnpm dev` 逐一检查即可 |
| **时间** | **约 20 分钟** | 全部改动约 8 处，纯前端 |

---

## 建议执行顺序

1. 先修「死链接」→ 确保功能完整性
2. 再修「残留异色」→ 确保视觉一致性
3. 补「搜索页 backtop」→ 补体验缺口
4. 最后修「页面标题」→ 提升 SEO

**如果赶时间，优先做 1 + 2(共 4 处改动，10 分钟)**，其他可后置。

---

## 额外建议(非必须)

- 搜索页初始空态可以从 "输入关键词开始探索柳州" 改为显示热门搜索词标签(螺蛳粉、紫荆花、柳江夜游)
- NavBar "魅力" → "城市" 或 "柳州"(语义更清晰)
- 全站加 `<noscript>` 占位提示
