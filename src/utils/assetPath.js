/**
 * 把 public 目录中的相对路径转成当前部署环境下可访问的地址。
 * GitHub Pages 如果部署在仓库子目录，BASE_URL 会自动带上子路径。
 */
export function resolvePublicPath(path) {
  if (!path) {
    return ''
  }

  const value = String(path).trim()

  if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:')) {
    return value
  }

  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const normalizedPath = value.replace(/^\/+/, '')

  return `${normalizedBase}${normalizedPath}`
}
