<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import logoImg from '@/assets/logo/liu-logo.jpg'
import iconHome from '@/assets/icons/home.png'
import iconLiujiang from '@/assets/icons/liujiang.png'
import iconFood from '@/assets/icons/food.png'
import iconCulture from '@/assets/icons/culture.png'
import iconCity from '@/assets/icons/city.png'
import iconAbout from '@/assets/icons/about.png'
import DrawerNotifications from '@/components/DrawerNotifications.vue'
import DrawerUser from '@/components/DrawerUser.vue'

const route = useRoute()
const router = useRouter()

const navItems = [
  { name: '首页', path: '/landscapes', icon: iconHome },
  { name: '柳江', path: '/liujiang',   icon: iconLiujiang },
  { name: '美食', path: '/food',       icon: iconFood },
  { name: '文化', path: '/culture',    icon: iconCulture },
  { name: '魅力', path: '/city',       icon: iconCity },
  { name: '关于', path: '/about',      icon: iconAbout },
]

const activeIndex = ref(0)
const menuOpen = ref(false)
const notiDrawer = ref(false)
const userDrawer = ref(false)

function syncActive() {
  const idx = navItems.findIndex(item => route.path.startsWith(item.path))
  activeIndex.value = idx >= 0 ? idx : activeIndex.value
}

watch(() => route.path, syncActive, { immediate: true })

function navigate(index) {
  activeIndex.value = index
  menuOpen.value = false
  router.push(navItems[index].path)
}
</script>

<template>
  <nav class="fixed top-0 inset-x-0 z-50 bg-white/94 backdrop-blur-md border-b border-sky-400/10">
    <!-- 三栏布局 -->
    <div class="max-w-7xl mx-auto flex items-center justify-between h-14 md:h-16 px-5 md:px-8 lg:px-10">
      <!-- 左：logo -->
      <router-link to="/" class="flex items-center gap-2 shrink-0 mr-4 hover:opacity-80 transition-opacity">
        <img :src="logoImg" alt="遇见柳州"
          class="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover shadow-[0_2px_6px_rgba(0,191,255,0.2)]" />
        <span class="text-lg md:text-xl font-bold text-sky-400 tracking-[0.15em]">遇见柳州</span>
      </router-link>

      <!-- 中：导航 -->
      <ul class="hidden md:flex items-center justify-center flex-1 gap-0.5">
        <li v-for="(item, index) in navItems" :key="item.name">
          <a :href="item.path"
            class="relative inline-flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-full text-[13px] font-medium
                   text-gray-500 hover:text-sky-400 hover:bg-sky-400/8 transition-all duration-200"
            :class="{ '!text-sky-400 !font-semibold': activeIndex === index }"
            @click.prevent="navigate(index)"
          >
            <img :src="item.icon" alt="" class="w-4 h-4 opacity-60" :class="{ '!opacity-100': activeIndex === index }" />
            {{ item.name }}
            <span v-if="activeIndex === index"
              class="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-sm
                     bg-sky-400 shadow-[0_0_8px_rgba(0,191,255,0.25)]"
            />
          </a>
        </li>
      </ul>

      <!-- 右：通知 + 头像 + 汉堡 -->
      <div class="flex items-center gap-1 shrink-0 ml-4">
        <button class="flex items-center justify-center w-9 h-9 rounded-full text-gray-400
                       hover:text-sky-400 hover:bg-sky-400/8 transition-all duration-200" aria-label="通知"
          @click="notiDrawer = true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
        <button class="flex items-center justify-center w-9 h-9 rounded-full text-gray-400
                       hover:text-sky-400 hover:bg-sky-400/8 transition-all duration-200" aria-label="用户"
          @click="userDrawer = true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </button>

        <button class="md:hidden flex items-center justify-center w-9 h-9 rounded-full text-gray-400
                       hover:text-sky-400 hover:bg-sky-400/8 transition-all duration-200"
          @click="menuOpen = !menuOpen" aria-label="菜单">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <template v-if="!menuOpen">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </template>
            <template v-else>
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </template>
          </svg>
        </button>
      </div>
    </div>

    <!-- 移动端菜单 -->
    <transition
      enter-active-class="transition-all duration-250 ease-out"
      leave-active-class="transition-all duration-200 ease-in"
      enter-from-class="opacity-0 -translate-y-2"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <ul v-if="menuOpen" class="md:hidden flex flex-col bg-white/98 backdrop-blur-md border-b border-sky-400/10 px-5 pb-4">
        <li v-for="(item, index) in navItems" :key="item.name">
          <a :href="item.path"
            class="block px-4 py-3 rounded-xl text-[15px] font-medium text-gray-500
                   hover:text-sky-400 hover:bg-sky-400/8 transition-all duration-200"
            :class="{ '!text-sky-400 !font-semibold !bg-sky-400/8': activeIndex === index }"
            @click.prevent="navigate(index)"
          >
            {{ item.name }}
          </a>
        </li>
      </ul>
    </transition>
  </nav>

  <DrawerNotifications :visible="notiDrawer" @close="notiDrawer = false" />
  <DrawerUser :visible="userDrawer" @close="userDrawer = false" />
</template>
