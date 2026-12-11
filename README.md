<p align="center">
  <img src="icon.png" width="88" alt="聆听档案图标">
</p>

<h1 align="center">聆听档案 · Listening Archive</h1>

<p align="center">
  把 YesPlayMusic 的听歌记录，做成一份可以在浏览器里慢慢翻看的聆听档案。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.2.0-6c5ce7?style=flat-square" alt="version">
  <img src="https://img.shields.io/badge/YesPlayMusic-%E2%89%A5%203.1.0-ff6b9d?style=flat-square" alt="YesPlayMusic">
  <img src="https://img.shields.io/badge/server-none-22b8a8?style=flat-square" alt="no server">
  <img src="https://img.shields.io/badge/data-local-6c5ce7?style=flat-square" alt="local data">
</p>

![聆听档案概览](docs/preview-dashboard.png)

## 这是什么

这是一个 **YesPlayMusic 插件**。它只统计真正播放的时间，并在本地生成一套可以独立打开的静态统计站点：

- 今日 / 本周 / 本月 / 全部四个时间范围
- 专辑、歌曲、歌手排行
- 最近 30 天趋势、连续记录天数
- 歌曲 / 专辑 / 歌手 / 日期详情页
- 已播放歌曲的歌词缓存与逐行高亮

站点没有后台服务，不启动本地 HTTP 服务器，也不会切换音乐源或清空当前播放队列。点击插件设置里的「获取」，浏览器就会打开生成的 `dashboard.html`。

> README 截图使用演示数据，不包含真实听歌记录。

## 功能

### 只记录真正播放的时间

在播放中每 5 秒结算一次，暂停、切歌、拖动进度条都不会增加时长。异常退出最多丢失约 10 秒。

播放次数则使用 YesPlayMusic 的 `scrobble` 事件，和收听时长分开统计。数据从安装 / 启用插件后开始记录，无法补录之前的历史。

### 一套真正能翻的站点

不是把所有内容塞进一个长页面，而是有独立页面和真实跳转：

- 顶部导航（手机端为底部导航）在概览、专辑、歌曲、歌手、最近之间切换
- 从任意歌曲、专辑、歌手、日期或柱状图可以进入详情页
- 浏览器前进 / 后退可用
- 统计范围会同步到 URL hash
- 每个详情页都可以直接分享或收藏链接

### 专辑、歌曲、歌手

- **专辑**按「来源 + 专辑名 + 主歌手」聚合，同一张专辑里的不同歌曲会合并统计
- 旧版本已经记录的数据，会在插件加载时自动迁移进专辑榜，不需要重新开始
- 专辑详情包含累计时长、完整收听、排名、30 天趋势、专辑曲目与最近播放
- 歌曲详情里的专辑名、每日详情里的专辑区块都可以继续点进专辑页

### 歌词

歌曲详情页会显示已缓存的歌词：

- 衬线字体居中排版，当前行渐变高亮
- 播放时自动滚动跟随，可关闭跟随
- 有翻译时显示双行，可一键显示 / 隐藏
- 没有歌词时显示占位说明

由于 YesPlayMusic 的歌词接口只提供**当前播放歌曲**的歌词，插件会在播放时读取并缓存。没播放过的历史歌曲暂时没有歌词；播放一次后，歌词会出现在详情页。

### 本地优先

- 不需要登录，不需要网络权限
- 不加载外部脚本或字体，离线也能打开
- 浅色 / 深色主题，默认跟随系统
- 支持 `prefers-reduced-motion`
- 键盘可操作，图片加载失败时显示名称首字

## 页面

| 页面 | 文件 | 内容 |
| --- | --- | --- |
| 概览 | `dashboard.html` | 今日 / 本周 / 本月 / 全部、当前播放、关键数据、30 天趋势、专辑 / 歌手 / 歌曲排行、最近播放 |
| 专辑榜 | `albums.html` | 专辑排行、搜索、排序、前三名 |
| 歌曲榜 | `songs.html` | 歌曲排行、搜索、排序、前三名 |
| 歌手榜 | `artists.html` | 歌手排行、搜索、排序、前三名 |
| 最近播放 | `recent.html` | 按日期分组的时间线 |
| 详情 | `detail.html` | `?type=song&key=...`、`?type=album&key=...`、`?type=artist&key=...`、`?type=day&date=...` |

## 更多预览

| 专辑榜 | 歌词 |
| --- | --- |
| ![专辑榜](docs/preview-albums.png) | ![歌词](docs/preview-lyrics.png) |

## 安装

### 下载后放入插件目录

1. 下载本仓库的 ZIP，或克隆仓库。
2. 把文件夹放到 YesPlayMusic 的插件目录。

Linux 默认路径：

```text
~/.local/share/YesPlayMusic/plugins/listening-time/
```

macOS / Windows 请使用 YesPlayMusic 对应的插件目录。最终目录里应该能直接看到 `plugin.json`、`index.js` 和 `dashboard.js`。

也可以直接克隆：

```bash
cd ~/.local/share/YesPlayMusic/plugins
git clone https://github.com/Utlyr/YesPlayMusic-listening-time.git listening-time
```

### 启用

1. 打开 YesPlayMusic 的 **设置 → 插件**。
2. 点击 **重新加载**（或重启应用）。
3. 如果提示新增权限，请允许读取 **当前播放状态** 和 **歌词**。
4. 找到「听歌时长」，点击设置里的 **获取**，浏览器会打开统计站点。

## 打开统计站点

站点入口是：

```text
~/.local/share/YesPlayMusic/plugin-data/utlyr.listening-time/files/dashboard.html
```

`plugin.json` 里写死了这个路径。如果你的 YesPlayMusic 数据目录不在默认位置，请把 `plugin.json` 中 `settings[0].link` 改成实际的 `files/dashboard.html` 路径，或者直接打开该文件。

插件加载后，在插件卡片的 **⋯ → 诊断** 中也能看到实际的 `listening-time: dashboard file:///...` 地址。

## 统计口径

- 每 5 秒结算一次，单次最多计入 15 秒。
- 暂停、切歌、拖动进度条都不计入收听时长。
- 歌曲播放次数来自 YesPlayMusic 的 `scrobble` 事件，和时长分开计算。
- 默认保留 90 天每日明细，可在插件设置中改成 60 / 90 / 180 天。
- 清理每日明细不会影响累计时长和总排行。
- 详情页趋势和每日明细只覆盖最近 30 天；更早的数据仍计入累计统计。
- 专辑按「来源 + 专辑名 + 主歌手」聚合，同名专辑由不同歌手演唱时会分开统计。
- 为保持页面轻量，排行榜最多展示前 100 张专辑 / 150 首歌曲 / 100 位歌手，最近播放最多 120 条。
- 歌词最多缓存 220 首，并限制总大小；超出后优先清理最久未更新的歌词。

## 数据与隐私

所有数据只保存在本机：

```text
~/.local/share/YesPlayMusic/plugin-data/utlyr.listening-time/
├── storage.json     统计状态
└── files/
    ├── dashboard.html
    ├── albums.html
    ├── songs.html
    ├── artists.html
    ├── recent.html
    ├── detail.html
    ├── app.css
    ├── app.js
    └── stats.js     页面读取的统计数据
```

插件不上传听歌记录，也不请求网络。想清空统计，退出 YesPlayMusic 后删除 `plugin-data/utlyr.listening-time/` 即可。

## 常见问题

**打开页面后没有数据？**  
先确认插件已经 **重新加载**，然后刷新页面。插件运行时每 60 秒更新一次 `stats.js`，页面会原地刷新数据。

**排行榜里没有专辑？**  
如果是从旧版本升级，第一次加载会自动迁移历史记录。如果仍然为空，播放一首歌并等待一次结算。

**歌词不显示？**  
歌词只会为实际播放过的歌曲缓存。播放一次这首歌，等待几秒后刷新详情页；如果歌曲没有歌词，会一直显示占位说明。

**`获取` 打开的链接不对？**  
修改 `plugin.json` 里的 `link`，或者直接打开插件数据目录下的 `files/dashboard.html`。

**手机能看吗？**  
站点是响应式的，手机浏览器也能打开；手机端使用底部导航。前提是能把生成的 HTML 文件传到手机或通过本地文件共享访问。

## 项目结构

```text
listening-time/
├── plugin.json         插件清单、设置与权限
├── index.js            统计、存储、迁移、生成站点数据
├── dashboard.js        多页面 HTML / CSS / JS 模板
├── icon.png            插件图标
├── locales/            界面文本（zh-CN / zh / en）
├── docs/               README 预览图
└── README.md
```

## 兼容性

- YesPlayMusic **3.1.0+**，歌词功能需要 `host.player.lyrics()` 与 `lyricsChanged`
- 在 YesPlayMusic **3.1.1 / Linux** 上测试
- 不需要本地服务、不需要 Node.js 运行插件
- 不修改播放队列，不切换音乐源

## 更新日志

### 1.2.0

- 新增专辑统计、专辑榜与专辑详情
- 新增歌曲详情页歌词缓存、逐行高亮、翻译与跟随开关
- 旧版数据自动迁移到专辑维度
- 新增 `player.lyrics` 权限
- 优化窄屏导航、详情数据布局与实时进度估算

## 说明

这是一个非官方的 YesPlayMusic 插件，与 YesPlayMusic 项目及其作者没有隶属关系。YesPlayMusic 本身是一个优秀的开源音乐播放器，感谢它的插件 API 让这个统计页面成为可能。

本项目目前未添加开源许可证。截图使用演示数据，封面图来自演示歌曲的原始图片地址。
