# 刘晓艳行动 · lxyaction.cn

参考 hoshivetw.cn 的信息结构完成的产品站复刻，页面内容、品牌与素材已替换为《刘晓艳行动》。

## 文件说明

- `index.html`：首页（Hero、玩法、行动模式、FAQ、下载 CTA、平台弹窗）
- `privacy.html` / `terms.html` / `contact.html`：隐私政策、用户协议、联系我们
- `assets/css/styles.css`：全站样式
- `assets/js/main.js`：导航、轮播、FAQ、下载弹窗
- `assets/images/shot-01.jpg` ~ `shot-06.jpg`：横屏游戏截图，已压缩为 JPG
- `assets/images/logo.png`、`favicon.png`、`apple-touch-icon.png`：品牌图标（PNG）
- `assets/images/og-cover.jpg`：社交分享图
- `site.webmanifest`、`robots.txt`、`sitemap.xml`、`CNAME`：站点基础配置
- `imagse/`：需求提供的原始截图与标识文件，保留作素材备份，未在页面中直接加载
- `preview/`：桌面端与移动端预览截图，不参与页面加载

## 下载入口

所有“免费开玩”/平台卡片统一指向占位地址：

```text
https://go.codfolio.com/?type=liuxiaoyanxingdon
```

上线时如需替换，搜索 `go.codfolio.com` 批量修改即可。

## 图片与性能

- 页面实际加载的 6 张横屏截图已压缩为约 44–64 KB/张，JPG 质量 74，尺寸 880×495。
- 图标为 PNG；没有 WebP。
- 首页首屏图片已预加载，其余轮播图同页加载。
- 页面无外部字体、无广告脚本、无第三方统计。

## 本地预览

```powershell
python -m http.server 8099 --bind 127.0.0.1
```

打开 <http://127.0.0.1:8099/>。

## 部署

将整个目录上传到静态托管即可。若使用 GitHub Pages，`CNAME` 已写入 `lxyaction.cn`；需要先在域名 DNS 中把 `lxyaction.cn` 指向托管地址并配置 HTTPS。

## 版权说明

《刘晓艳行动》为 Git源宝团队制作的开源粉丝作品，并非《三角洲行动》或刘晓艳本人官方产品。页面中的游戏截图、名称与相关素材用于作品介绍，权利归各自权利人所有。
