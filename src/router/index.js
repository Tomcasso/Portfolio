import { createRouter, createWebHashHistory } from 'vue-router'

/**
 * 使用 Hash 模式，避免 GitHub Pages 刷新详情页时出现 404。
 * 默认进入作品集；首页设计完成后，只需把 redirect 改成 /home。
 */
const routes = [
  {
    path: '/',
    redirect: '/portfolio'
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('../views/Home.vue'),
    meta: { title: '首页 | Portfolio' }
  },
  {
    path: '/portfolio',
    name: 'portfolio',
    component: () => import('../views/Portfolio.vue'),
    meta: { title: '作品集 | Portfolio' }
  },
  {
    path: '/game/:id',
    name: 'game-detail',
    component: () => import('../views/GameDetail.vue'),
    meta: { title: '作品详情 | Portfolio' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFound.vue'),
    meta: { title: '页面未找到 | Portfolio' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 浏览器返回时恢复作品集滚动位置
    if (savedPosition) {
      return savedPosition
    }

    // 进入新页面时回到顶部
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (to.meta && to.meta.title) {
    document.title = to.meta.title
  }
})

export default router
