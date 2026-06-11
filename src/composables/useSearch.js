import { ref, computed } from 'vue'
import Fuse from 'fuse.js'
import { pinyin } from 'pinyin-pro'
import { searchData } from '@/data/search-data.js'

const fuse = new Fuse(searchData, {
  keys: [
    { name: 'title', weight: 3 },
    { name: 'subtitle', weight: 2 },
    { name: 'category', weight: 1.5 },
    { name: 'pinyinTitle', weight: 1 },
  ],
  threshold: 0.4,
  distance: 100,
  includeScore: true,
})

export function useSearch() {
  const query = ref('')
  const results = ref([])
  const loading = ref(false)

  function search(q) {
    query.value = q
    if (!q.trim()) {
      results.value = []
      return
    }

    loading.value = true

    // 生成拼音并注入到数据中
    const dataWithPinyin = searchData.map(item => ({
      ...item,
      pinyinTitle: pinyin(item.title, { toneType: 'none' }),
    }))

    // 重建索引
    const tempFuse = new Fuse(dataWithPinyin, {
      keys: [
        { name: 'title', weight: 3 },
        { name: 'pinyinTitle', weight: 2 },
        { name: 'subtitle', weight: 1.5 },
        { name: 'category', weight: 1 },
      ],
      threshold: 0.4,
      distance: 100,
      includeScore: true,
    })

    results.value = tempFuse.search(q).map(r => r.item)

    // 模拟异步
    setTimeout(() => { loading.value = false }, 100)
  }

  const hasResults = computed(() => results.value.length > 0)
  const isEmpty = computed(() => query.value.trim() && results.value.length === 0)

  return { query, results, loading, hasResults, isEmpty, search }
}
