<div align="center">

# 解压彩票站

**一刮解压 · 金币到手 · 停不下来**

21 款虚拟刮刮乐 + 双色球 · 纯前端 Canvas 2D · 零后端 · 开箱即玩

[![HTML5](https://img.shields.io/badge/HTML5-Canvas%202D-e34f26?logo=html5&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-f7df1e?logo=javascript&logoColor=black)](#)
[![No Dependencies](https://img.shields.io/badge/Dependencies-0-00c853)](#)
[![License](https://img.shields.io/badge/License-MIT-blue)](#-许可证)

</div>

> 🔗 **在线试玩**（部署到 GitHub Pages 后可用）：`https://<你的GitHub用户名>.github.io/jiebang-caipiaozhan/`
>
> 部署完成后，把上面这行替换成你的真实地址即可。

---

## 📖 项目简介

《解压彩票站》是一款以**虚拟金币**游玩的解压向刮刮乐小游戏。游戏全程使用 Canvas 2D 绘制，**没有任何后端服务、没有第三方运行时依赖**，丢进任意静态站点（GitHub Pages、Vercel、Netlify、对象存储等）即可直接打开游玩。

游戏包含 **21 款原创票面**（2 / 5 / 10 / 20 / 30 / 50 / 100 金币共 7 档面值）、**两种刮奖玩法**（三同图案、号码匹配）以及**双色球 6 红 1 蓝**。按住手指刮开银色涂层，进度达到 **90% 自动揭晓**；配合每日红包、破产补助、首张保底、图鉴收集与战绩统计，适合碎片时间放松解压。

> ⚠️ 游戏内金币为纯虚拟数值，**没有充值、没有提现、没有广告，也不涉及任何真实金钱交易**，仅用于娱乐解压。

---

## 📸 游戏截图

<p align="center">
  <img src="docs/screenshots/home.jpg" width="260" alt="首页" />
  <img src="docs/screenshots/play.jpg" width="260" alt="刮奖界面" />
  <img src="docs/screenshots/collection.jpg" width="260" alt="票柜图鉴" />
</p>

<p align="center">
  <sub>首页 · 刮奖页 · 票柜图鉴</sub>
</p>

---

## ✨ 游戏特色

- **21 款票面 · 7 档面值**：2 / 5 / 10 / 20 / 30 / 50 / 100 金币，每档 3 款，最高奖可达 2,000,000 金币
- **两种刮刮乐玩法**
  - `三同图案`：同一行出现 3 个相同图案即中奖
  - `号码对碰`：号码与中奖号码相同即中奖，可累计
- **双色球**：6 红 1 蓝机选、逐颗开奖动画、命中球高亮展示，奖级 1～6 等奖
- **真实的刮奖手感**：银灰涂层带纹理、刮痕粒子飞溅、手机震动与音效；**进度到 90% 自动全部刮开**
- **贴心保底**：新号首张票保底中奖、每日红包 +2000 金币、金币不足 2 时补给 +200
- **票柜收集**：21 款票面图鉴，刮过即点亮，展示已刮次数与最高奖
- **战绩与设置**：累计统计、最近 30 条战绩、音效/音量/震动开关、顶部一键清空数据
- **自适应高分屏**：最高按 3 倍屏渲染，文字与按钮矢量绘制，手机端清晰锐利
- **本地存档**：浏览器 `localStorage` 自动保存进度；云存档接口已做本地模拟
- **纯静态零依赖**：无需安装 Node、无需构建、无需数据库，静态空间即可托管

---

## 🎮 玩法说明

| 操作 | 说明 |
| --- | --- |
| 选择面值 | 首页点击 2 / 5 / 10 / 20 / 30 / 50 / 100 金币标签切换档位 |
| 立即开刮 | 点击顶部金色大按钮购买并进入当前票面，扣除对应金币 |
| 刮开涂层 | 在银色区域**按住并滑动**刮开；进度到 **90%** 自动全部揭晓 |
| 一键刮开 | 刮奖页右下角「一键刮开」可直接揭晓（想慢慢刮也可以继续手刮） |
| 换票 | 刮奖页左下角切换到同档位的另一款票；未刮完的票会保留进度 |
| 双色球 | 首页「双色球」卡片进入，机选或手动选号，投入 2 金币开奖，命中球逐个动画展示 |
| 票柜 | 底部导航「票柜」查看 21 款图鉴与收集进度 |
| 战绩 | 底部导航「战绩」查看统计与历史记录；右上角「清空数据」可一键恢复初始进度 |
| 每日红包 | 首页右上角红包入口，每天可领取 2,000 金币 |

**结算规则**：奖池按票种独立抽取，中奖率约 38%～44%（因票种而异），单张中奖金额以票面规则为准。

---

## 🚀 本地运行

本项目是纯静态站点，**不能直接双击 `index.html` 用 `file://` 打开**（浏览器会拦截 `fetch` 加载脚本）。请用任意静态服务器启动：

### 方式一：Python 自带服务器（推荐）

```bash
# 在项目根目录执行（需 Python 3）
python -m http.server 8080
```

然后打开：`http://localhost:8080/`

### 方式二：Node.js

```bash
npx serve .
# 或
npx http-server -p 8080
```

### 方式三：VS Code Live Server

右键 `index.html` → **Open with Live Server**。

> 提示：微信/抖音内置浏览器或部分手机浏览器对本地 `http://` 限制较多，建议用桌面版 Chrome / Edge 或手机局域网访问电脑 IP。

---

## ☁️ 部署到 GitHub Pages（详细步骤）

### 1. 创建仓库

1. 登录 [GitHub](https://github.com/) → 右上角 **+** → **New repository**
2. 仓库名建议填写：`jiebang-caipiaozhan`（可自定义，后面地址里的仓库名跟着改即可）
3. 可见性选择 **Public**（GitHub Pages 免费版要求公开仓库）
4. 不要勾选 “Add a README file”，直接点击 **Create repository**

### 2. 上传文件

**方式 A：网页上传（适合不熟悉命令行的朋友）**

1. 找到本项目压缩包 `解压彩票站-GitHub发布包.zip`，先解压
2. 打开解压出来的 `jiebang-caipiaozhan` 文件夹
3. **选中文件夹里的所有文件和子文件夹**（不是把整个文件夹拖进去！）
4. 在 GitHub 仓库页面点击 **Add file** → **Upload files**，把选中的内容拖进去
5. 等待上传完成（文件约 30MB，取决于网速），下方填写提交说明，点击 **Commit changes**
6. ⚠️ 确认仓库根目录能直接看到 `index.html` 和 `README.md`——如果它们被放进了某个子文件夹，页面会 404

**方式 B：Git 命令行**

```bash
cd jiebang-caipiaozhan
git init
git add .
git commit -m "feat: 解压彩票站网页版"
git branch -M main
git remote add origin https://github.com/<你的GitHub用户名>/jiebang-caipiaozhan.git
git push -u origin main
```

**方式 C：GitHub Desktop**

在 GitHub Desktop 中选择 **Add Local Repository**，指向 `jiebang-caipiaozhan` 文件夹，填写提交说明后点击 **Publish repository** 即可。

### 3. 开启 GitHub Pages

1. 进入仓库 → **Settings**（设置）
2. 左侧菜单找到 **Pages**
3. **Build and deployment** → **Source** 选择 **Deploy from a branch**
4. **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**
5. 等待约 1～2 分钟（可在 **Actions** 标签页查看部署进度）
6. 访问：`https://<你的GitHub用户名>.github.io/jiebang-caipiaozhan/`

> 小提示：
> - 如果页面显示 404，请确认仓库根目录有 `index.html`，并且分支/目录选择正确；
> - 首次部署或更新后可能有几分钟缓存，可强制刷新（`Ctrl + F5`）；
> - 在仓库 **Settings → Social preview** 可上传 `docs/cover.jpg` 作为分享卡片封面；
> - 如果改了仓库名，在线地址中的仓库名也要同步修改；
> - 手机端可以「添加到主屏幕」当作独立小游戏全屏打开。

---

## 📁 项目结构

```text
jiebang-caipiaozhan/
├── index.html                  # 网页入口（模拟抖音宿主接口，加载游戏脚本）
├── game.js                     # 抖音小站运行时（网页版不直接执行，由适配层复用）
├── game.json                   # 抖音小站配置（网页版不参与，保留原包结构）
├── project.config.json         # 抖音小站工程配置
├── dy-build-meta.json          # 构建元信息
├── dy-web-env.js               # 运行时环境桥
├── dy-web-game.js              # 运行时引导
├── dy-web-chunks/
│   ├── index.js                # 入口、场景切换、云存档、资源加载
│   └── chunk-TVZRCTI2.js       # 票面数据、奖池、UI 布局与 Canvas 绘制
├── detail/                     # 详情场景分包：完整玩法、双色球、结果动画
│   ├── game.js
│   └── dy-web-chunks/
│       └── detail-LYNJQPY6.js
├── assets/                     # 图片、音频、图集等美术资源
│   ├── ui/                     # 页面与票面图片
│   ├── sfx/                    # 音效（mp3）
│   └── *.jpg / *.png           # 图集与金币等
├── fonts/                      # 中文字体子集与展示字体（ttf）
├── docs/
│   ├── cover.jpg               # 9:16 封面图
│   └── screenshots/            # README 截图
├── README.md                   # 项目说明（本文件）
├── LICENSE                     # MIT 许可证
├── .nojekyll                   # 告诉 GitHub Pages 跳过 Jekyll 处理
└── .gitignore
```

> 网页版与抖音小站版共用同一套游戏逻辑：`index.html` 里模拟了 `dy.*` 宿主接口（云存档改为 `localStorage`、音频用浏览器 `Audio`、字体用 `FontFace`、震动用 `navigator.vibrate`），从而让原本为抖音小站打包的游戏直接在普通浏览器运行。

---

## 🔧 技术说明

| 项目 | 说明 |
| --- | --- |
| 渲染方式 | Canvas 2D，设计稿 720 × 1560，竖屏 390 × 844 等比适配 |
| 渲染精度 | 按设备像素比渲染，最高 3x，总像素预算 4,800,000 兜底 |
| 入口 | `index.html`（约 8KB，内联模拟层 + 极简 CommonJS 加载器，无外部依赖） |
| 存档 | 浏览器 `localStorage`，键名 `jyyzc-preview-archive` |
| 存档压缩 | 未刮完票的手指轨迹自动取整、抽稀并限制容量，避免超出 500KB 云存档上限 |
| 音频 | HTML5 `Audio`，首次点击后播放；静音/音量/震动均可在「战绩」页调整 |
| 字体 | 本地 `ttf` 预加载（`FontFace`），中文不会出现方框 |
| 兼容性 | 现代浏览器（Chrome / Edge / Safari / Firefox）及手机 WebView |
| 包体 | 约 35MB（其中约 31MB 为 3x 高清图片/音频素材，首次加载请耐心等待） |

---

## ❓ 常见问题（FAQ）

**Q：打开页面显示一直「加载中」或白屏？**
检查是否通过 `http://` / `https://` 访问，而不是直接双击 `index.html`（`file://`）。若部署在 GitHub Pages，确认 `index.html` 在仓库根目录且 Pages 已开启、等待 1～2 分钟生效。

**Q：为什么手机打开有点慢？**
游戏包含约 31MB 的高清美术与音频资源，首次加载取决于网络速度；浏览器会缓存，第二次打开会快很多。

**Q：游戏进度保存在哪？换设备会同步吗？**
保存在当前浏览器的 `localStorage` 中，**只存在本机浏览器**，换设备/清缓存不会同步。网页版的「云存档」是本地模拟，不连接服务器。

**Q：怎么清空存档重新开始？**
进入底部导航「战绩」，点击右上角「清空数据」→「确认清空」即可恢复初始 1,000 金币。

**Q：没有声音 / 没有震动？**
浏览器要求首次交互后才能播放声音，点一下屏幕/按钮即可；震动仅部分安卓浏览器支持，iOS Safari 不支持震动。

**Q：部署后手机能玩，电脑也能玩吗？**
可以，网页版在桌面浏览器同样可玩，只是为竖屏手机设计的画面，在电脑上会居中显示为竖向游戏区。

**Q：抖音小站和这个 GitHub 版本有什么区别？**
GitHub 版本是可直接在浏览器打开的静态网页版；抖音小站版本使用官方 `dy` SDK 云存档等能力，需要通过抖音小站 CLI 校验打包后投稿。两者游戏内容与玩法一致。

**Q：如何更新游戏？**
修改仓库文件并重新 Commit，GitHub Pages 会自动重新部署（约 1～2 分钟生效）。

---

## 🗺️ 优化计划（Roadmap）

- [ ] 大背景图改为按需加载 / 2x 与 3x 分级，降低低端机内存压力与首包体积
- [ ] 页面切换时释放上一页图片缓存，进一步降低长时间游玩的内存占用
- [ ] 音量/震动设置增加更细的档位与自定义背景音乐
- [ ] 增加每日任务、成就系统与更多票面
- [ ] 支持 PWA 离线缓存，可安装到手机桌面

---

## ⚖️ 声明

- 本项目为**休闲解压类虚拟游戏**，所有金币、票面与奖励均为虚拟数值，**不可兑换任何真实货币或实物**；
- 项目不含充值、提现、广告或任何真实博彩功能，请勿用于任何形式的真实赌博；
- 游戏内美术、字体、音效素材仅用于本项目展示与学习交流，如有侵权请联系删除或替换；
- 如果你要将其用于商业用途，请确保已获得相关素材与字体的合法授权。

---

## 📄 许可证

本项目代码基于 [MIT License](LICENSE) 开源，欢迎学习、修改与二次创作；转载或分享请注明出处。
