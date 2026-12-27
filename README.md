# Portfolio 个人游戏作品集

这是一个纯前端的个人游戏设计与开发作品集网站。  
作品名称、封面、简介、标签、视频和详细介绍都放在独立文件中，后续主要改数据和图片即可，不必改页面结构。

当前默认打开 **作品集** 页面。首页已经预留，但还没有设计内容。

---

## 1. 如何启动项目

### 安装 Node.js

1. 打开 [https://nodejs.org/](https://nodejs.org/)
2. 下载并安装 LTS 版本
3. 安装完成后，打开 PowerShell 或 VSCode 终端，输入：

```bash
node -v
npm -v
```

能看到版本号，说明安装成功。

### 安装项目依赖

在 VSCode / Cursor 中打开本项目文件夹 `Portfolio`，然后在终端执行：

```bash
npm install
```

只需要在第一次运行，或依赖有变化时执行。

### 启动本地开发服务器

```bash
npm run dev
```

启动成功后，终端会显示类似地址：

```text
http://localhost:5173/
```

用浏览器打开即可预览。

常用页面地址：

- 作品集：`http://localhost:5173/#/portfolio`
- 首页：`http://localhost:5173/#/home`
- 游戏详情：`http://localhost:5173/#/game/game01`

### 停止服务器

在运行 `npm run dev` 的终端里按 `Ctrl + C`。

### 构建生产版本

```bash
npm run build
```

构建结果会输出到 `dist/` 文件夹。

### 预览构建版本

```bash
npm run preview
```

---

## 2. 如何替换游戏封面

封面图片放在：

```text
public/images/covers/
```

当前 12 个游戏对应文件名：

```text
game01.webp
game02.webp
game03.webp
...
game12.webp
```

### 推荐做法

1. 把封面图放到 `public/images/covers/`
2. 文件名与游戏编号保持一致，例如第一个游戏用 `game01.webp`
3. 如果文件名或格式变了，再改 `public/data/games.json` 里对应游戏的 `cover` 字段

例如把第 1 个游戏封面改成 PNG：

```json
"cover": "images/covers/game01.png"
```

支持 `webp`、`avif`、`png`、`jpg`。

### 推荐尺寸

- 宽高比接近 **1.93:1**
- 推荐分辨率：**1200 × 622** 或 **1600 × 829**
- 图片会按封面区域裁切，不会被拉伸变形

### 调整裁切位置

如果封面主体不在正中间，修改对应游戏的 `coverPosition`：

```json
"coverPosition": "center"
```

常用值：

- `center`：居中
- `top`：靠上
- `bottom`：靠下
- `left`：靠左
- `right`：靠右
- `center top`：水平居中、垂直靠上

如果图片还不存在，或加载失败，卡片会继续显示白色封面区域，不会出现破图图标。

---

## 3. 如何修改游戏名称

打开：

```text
public/data/games.json
```

找到对应游戏，修改 `title` 字段。

例如把第 2 个游戏改名：

```json
{
  "id": "game02",
  "title": "新的游戏名称"
}
```

只改这一个对象即可，不会影响其他游戏。

---

## 4. 如何修改游戏简介和标签

同样在 `public/data/games.json` 中修改。

简介字段是 `summary`，标签字段是 `tags`：

```json
{
  "id": "game01",
  "summary": "这里填写这个游戏的简短介绍。",
  "tags": ["三消", "平台跳跃", "美术风格"]
}
```

说明：

- 简介最多显示两行，超出部分会显示省略号
- 标签数量可以增减
- 标签只用于展示，不能点击筛选

---

## 5. 如何替换 B 站视频

每个游戏都有自己独立的 `videoUrl`，即使现在暂时填了同一个测试链接，以后也请分别修改。

打开 `public/data/games.json`，找到对应游戏的 `videoUrl`。

可以填写完整 B 站链接：

```json
"videoUrl": "https://www.bilibili.com/video/BV1xxxxxxxx/"
```

也可以只填写 BV 号：

```json
"videoUrl": "BV1xxxxxxxx"
```

也可以直接填写 B 站官方嵌入地址，并保留 `bvid`、`aid`、`cid`、`p`：

```json
"videoUrl": "https://player.bilibili.com/player.html?bvid=BV1xxxxxxxx&aid=123456&cid=789012&p=1"
```

如果视频有分 P，请使用官方参数 `p`：

```json
"videoUrl": "https://www.bilibili.com/video/BV1xxxxxxxx/?p=2"
```

修改示例：

- 第 1 个游戏：改 `game01` 的 `videoUrl`
- 第 2 个游戏：改 `game02` 的 `videoUrl`
- 第 12 个游戏：改 `game12` 的 `videoUrl`

网站会自动提取 BV 号，并使用 B 站官方外链播放器。  
进入详情页后默认不自动播放。  
如果某个视频不允许外链播放，详情页会提供前往 B 站观看的入口。

不要把视频文件下载到项目里，也不要把大视频提交到 GitHub。

---

## 6. 如何编辑游戏详细介绍

每个游戏都有独立的 Markdown 文件：

```text
public/content/games/game01.md
public/content/games/game02.md
...
public/content/games/game12.md
```

用 VSCode 直接打开对应文件编辑即可。  
`<!-- 注释 -->` 不会显示在网页上，可用来给自己留位置。

### 标题

```md
# 一级标题
## 二级标题
### 三级标题
```

### 正文和加粗

```md
这是一段普通介绍。

这里有**加粗文字**。
```

### 列表

```md
- 无序列表项目 1
- 无序列表项目 2

1. 有序列表项目 1
2. 有序列表项目 2
```

### 插入图片

先把截图放到对应游戏文件夹，例如：

```text
public/images/games/game01/screenshot01.webp
```

然后在 `game01.md` 中写：

```md
![游戏截图说明](images/games/game01/screenshot01.webp)
```

图片会保持原始比例，并且不会超出文字区域宽度。

### 插入链接

```md
[查看更多](https://www.bilibili.com/)
```

### 其他可用格式

- 引用：`> 这是一段引用`
- 表格
- 分割线：`---`

---

## 7. 如何新增第 13 个游戏

新增作品不需要改 Vue 页面，按下面 4 步即可。

### 第 1 步：准备封面

把封面放到：

```text
public/images/covers/game13.webp
```

### 第 2 步：准备详情图片文件夹

新建：

```text
public/images/games/game13/
```

### 第 3 步：新建介绍文件

新建：

```text
public/content/games/game13.md
```

内容可以先写成：

```md
文字介绍

<!-- 在这里填写游戏介绍 -->
```

### 第 4 步：在 games.json 末尾追加一条数据

注意：JSON 数组中，上一项结尾要保留逗号。

```json
{
  "id": "game13",
  "order": 13,
  "title": "游戏名称 13",
  "cover": "images/covers/game13.webp",
  "coverPosition": "center",
  "summary": "这里是游戏的简短介绍，后续将替换为实际内容。",
  "tags": ["游戏类型", "核心玩法", "美术风格"],
  "videoUrl": "https://www.bilibili.com/video/BVxxxxxxxxxx/",
  "contentFile": "content/games/game13.md",
  "visible": true
}
```

保存后，作品集会自动多出一张卡片，并自动进入新的一行。  
详情页地址会是：

```text
/#/game/game13
```

`id` 一旦确定，后续尽量不要改。改 `order` 只会改变列表排序，不会改变详情页地址。

---

## 8. 如何调整游戏顺序

修改 `public/data/games.json` 里的 `order` 数字即可。  
数字越小，越靠前。

例如想把第 12 个游戏排到最前面：

```json
"id": "game12",
"order": 0
```

页面会按 `order` 自动重新排列。

---

## 9. 如何临时隐藏某个游戏

把对应游戏的 `visible` 改成 `false`：

```json
"visible": false
```

这个游戏会从作品集列表中消失，后面的卡片会自动补齐网格。  
如果以后要重新显示，改回 `true` 即可。

---

## 10. 如何修改网站颜色、字体和间距

全局样式变量在：

```text
src/styles/variables.css
```

例如修改页面背景色：

```css
--color-background: #f5f2eb;
```

常用变量：

- `--color-background`：页面背景
- `--color-navbar`：导航栏背景
- `--color-card`：游戏卡片背景
- `--color-cover-border`：封面描边
- `--color-title`：标题颜色
- `--color-text`：正文颜色
- `--navbar-height`：导航栏高度
- `--page-padding-x`：页面左右留白

字体在同一个文件的 `--font-sans` 中修改。

---

## 11. 如何继续设计首页

首页文件位置：

```text
src/views/Home.vue
```

首页目前只保留导航栏和空白内容区。  
注释里已经标明了未来的首页内容区域。

当前网站默认进入作品集。默认入口写在：

```text
src/router/index.js
```

找到：

```js
{
  path: '/',
  redirect: '/portfolio'
}
```

如果以后希望打开网站时先进入首页，把 `/portfolio` 改成 `/home` 即可。

导航栏选项在：

```text
src/components/Navbar.vue
```

后续如果要增加新页面，可以在 `navItems` 中继续追加。

---

## 12. 如何发布到 GitHub Pages

下面以第一次发布为例。请使用你自己的 GitHub 账号和仓库，不要使用别人的仓库地址。

### 12.1 在 GitHub 创建仓库

1. 登录 [https://github.com/](https://github.com/)
2. 点击右上角 `+`，选择 `New repository`
3. 仓库名可以填写 `Portfolio`，也可以用其他名字
4. 选择 `Public`
5. 不要勾选自动创建 README
6. 点击 `Create repository`

### 12.2 把本地项目关联到远程仓库

在本项目文件夹中打开终端，依次执行。  
请把下面的地址换成你自己的仓库地址。

如果本地还没有 Git 仓库：

```bash
git init
git add .
git commit -m "Create portfolio website"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

如果本地已经是 Git 仓库，只需要：

```bash
git add .
git commit -m "Create portfolio website"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

### 12.3 启用 GitHub Pages

1. 打开 GitHub 上的这个仓库
2. 进入 `Settings`
3. 左侧找到 `Pages`
4. 在 `Build and deployment` 中，`Source` 选择 `GitHub Actions`

本项目已经包含自动部署配置：

```text
.github/workflows/deploy.yml
```

之后只要推送到 `main` 分支，GitHub 就会自动安装依赖、构建并发布网站。

### 12.4 查看部署结果

1. 打开仓库顶部的 `Actions`
2. 点进最新一次 `Deploy to GitHub Pages`
3. 等待 `build` 和 `deploy` 都变成绿色成功

### 12.5 获得公开访问网址

部署成功后，在仓库 `Settings` -> `Pages` 中可以看到公开地址。

常见形式：

- 项目仓库：`https://你的用户名.github.io/你的仓库名/`
- 用户主页仓库 `用户名.github.io`：`https://你的用户名.github.io/`

作品集页面示例：

```text
https://你的用户名.github.io/你的仓库名/#/portfolio
```

游戏详情页示例：

```text
https://你的用户名.github.io/你的仓库名/#/game/game01
```

本项目使用 Hash 路由，刷新详情页不会出现 404。  
部署路径会根据仓库名自动计算，不需要在各个页面里手写仓库名。

### 12.6 以后如何更新网站

本地修改完成后：

```bash
git add .
git commit -m "Update portfolio content"
git push
```

等待 GitHub Actions 再次部署成功，网站就会更新。

---

## 项目结构说明

```text
public/data/games.json          12 个游戏的基础信息
public/content/games/           每个游戏的详细介绍
public/images/covers/           游戏封面
public/images/games/game01/     某个游戏的详情截图
src/views/                      页面
src/components/                 可复用组件
src/services/games.js           作品数据读取
src/styles/variables.css        颜色、字体、间距
```

页面通过 `src/services/games.js` 读取数据，不直接在页面里写死游戏信息。  
以后如果要改成独立后端接口，优先改这个文件即可。
