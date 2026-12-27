import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/**
 * GitHub Pages 部署路径：
 * - 本地开发使用 /
 * - 用户主页仓库（username.github.io）使用 /
 * - 普通项目仓库使用 /仓库名/
 * 仓库名从 GitHub Actions 自动注入的 GITHUB_REPOSITORY 读取，不写死。
 */
function resolveBase() {
  if (process.env.VITE_BASE) {
    return process.env.VITE_BASE
  }

  if (process.env.GITHUB_PAGES === 'true') {
    const repo = process.env.GITHUB_REPOSITORY || ''
    const repoName = repo.split('/')[1] || ''

    if (!repoName || repoName.toLowerCase().endsWith('.github.io')) {
      return '/'
    }

    return `/${repoName}/`
  }

  return '/'
}

export default defineConfig({
  plugins: [vue()],
  base: resolveBase()
})
