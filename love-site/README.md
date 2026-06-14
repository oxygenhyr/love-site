# ♥ 翁钰隆 — 我们的纪念网站

> 2025年10月26日 — Forever  
> 每一天都比昨天更爱你

## 📁 文件结构

```
love-site/
├── index.html        ← 主页（Hero + 计数器 + 照片预览 + 倒计时）
├── gallery.html      ← 照片墙（17张照片 + 筛选 + Lightbox）
├── timeline.html     ← 时间轴（7个里程碑 + 未来路线图）
├── love-letter.html  ← 情书（信封动画 + 花瓣飘落）
├── style.css         ← 全站样式
├── script.js         ← 全站特效
├── img/              ← 17张照片
└── README.md
```

## 🚀 上线部署

### 方式一：GitHub Pages（免费，推荐）

1. 在 GitHub 创建一个新仓库（例如 `love-site`）
2. 把这个文件夹里的所有文件上传到仓库
3. 进入仓库 Settings → Pages → Source 选 `main` 分支 → Save
4. 几分钟后访问 `https://你的用户名.github.io/love-site/`

```bash
cd "C:\Users\35277\Desktop\love-site"
git init
git add .
git commit -m "♥ 我们的纪念网站"
git branch -M main
git remote add origin https://github.com/你的用户名/love-site.git
git push -u origin main
```

### 方式二：Netlify Drop（最简单）

1. 打开 https://app.netlify.com/drop
2. 把整个 `love-site` 文件夹拖进去
3. 自动生成网址，点击即可访问

### 方式三：Vercel

1. 安装 Vercel CLI：`npm i -g vercel`
2. 在 `love-site` 目录下运行：`vercel`
3. 按提示操作即可

### 方式四：任何静态服务器

把整个文件夹放到任意静态文件服务器即可（Nginx / Apache / Caddy / 阿里云OSS 等）。

## 🎵 添加背景音乐

在 `love-site/` 目录下放一个 `music.mp3` 文件，点击右下角音乐按钮即可播放。

## ✏️ 修改内容

- **改纪念日**：修改 `script.js` 第 8 行 `startDate`
- **改情书**：编辑 `love-letter.html` 搜索 "亲爱的钰隆"
- **增减照片**：照片放入 `img/` 文件夹，在 `script.js` 的 `imageList` 数组添加文件名
- **改主题色**：编辑 `style.css` 开头的 CSS 变量

## 🎨 特效清单

- 🌌 200颗星空粒子（含粉色/紫色/金色星星）
- 💕 35个漂浮爱心粒子
- 🖱 鼠标光晕拖尾
- ✨ 点击爆炸爱心
- 📸 Lightbox 照片浏览器（键盘/触摸手势支持）
- 🎴 3D 卡片倾斜效果
- 📜 滚动渐现动画
- 🌸 情书花瓣飘落
- ⏳ 一周年倒计时
- 🔢 实时天数计数器
- 📱 移动端响应式适配
- 🎵 音乐播放器
