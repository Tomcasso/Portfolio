import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import { getGames } from './services/games.js'
import './styles/variables.css'
import './styles/reset.css'
import './styles/global.css'

const app = createApp(App)
app.use(router)

// 先读取作品列表，保证返回作品集时页面高度足够，滚动位置可以正确恢复
getGames()
  .catch(() => {})
  .finally(() => {
    app.mount('#app')
  })
