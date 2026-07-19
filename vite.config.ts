import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import fs from 'fs'

const projectRoot = __dirname
const avatarsSrc = path.resolve(projectRoot, '头像')
const wallpapersSrc = path.resolve(projectRoot, '壁纸')
const avatarsDest = path.resolve(projectRoot, 'public/avatars')
const wallpapersDest = path.resolve(projectRoot, 'public/wallpapers')

// 同步目录（递归复制，支持中文路径）
function syncDir(src: string, dest: string) {
  if (!fs.existsSync(src)) return
  if (fs.existsSync(dest)) fs.rmSync(dest, { recursive: true, force: true })
  fs.mkdirSync(dest, { recursive: true })
  for (const item of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, item.name)
    const destPath = path.join(dest, item.name)
    if (item.isDirectory()) {
      fs.mkdirSync(destPath, { recursive: true })
      syncDir(srcPath, destPath)
    } else if (item.isFile()) {
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

// 同步壁纸目录：将所有图片复制为 bg1.jpg, bg2.jpg...
function syncWallpapers() {
  if (!fs.existsSync(wallpapersSrc)) return
  if (fs.existsSync(wallpapersDest)) fs.rmSync(wallpapersDest, { recursive: true, force: true })
  fs.mkdirSync(wallpapersDest, { recursive: true })
  const files = fs.readdirSync(wallpapersSrc).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f))
  files.forEach((file, i) => {
    const ext = path.extname(file).toLowerCase()
    const destName = `bg${i + 1}${ext}`
    fs.copyFileSync(path.join(wallpapersSrc, file), path.join(wallpapersDest, destName))
  })
  console.log(`✅ 壁纸已同步: ${files.length} 张`)
}

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'sync-local-assets',
      buildStart() {
        syncDir(avatarsSrc, avatarsDest)
        syncWallpapers()
        console.log('✅ 头像和壁纸已同步到 public 目录')
      },
      configureServer(_server) {
        syncDir(avatarsSrc, avatarsDest)
        syncWallpapers()
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
})
