# Injective Dashboard

基于 React、TypeScript 与 Vite 打造的 Injective 生态门户，提供生态项目浏览、社区入口与数据终端三大模块。

![alt text](./images/image-7.png)

## 功能
- **Portal 首页**：三合一入口，快速跳转到 Dashboard、Community、Data Hub。
- **Ecosystem Dashboard**：按分类筛选（DeFi / DEX / NFT / Infra），项目卡片展示描述、实时 TVL（来自 DeFiLlama）、最近更新、站点/X 快捷访问。
- **Community Connect**：收录并验证的官方/生态链接，突出分类与简介，减少钓鱼风险。
- **Data Hub**：CoinGecko 7 日 INJ 价格折线图、Explorer 搜索终端（Tx / 地址 / 区块），以及官方/第三方数据面板快捷入口。
- **动态体验**：Framer Motion 动效、Tailwind 4 样式、自动获取网站 favicon（Google S2）、时序显示最近发布状态。

[这里看页面效果](PAGES.md)


## 技术栈
- React 19 + TypeScript + Vite 7
- Tailwind CSS 4、Framer Motion、Recharts
- React Router 7、lucide-react
- 公共数据源：CoinGecko（价格）、DeFiLlama（TVL）、injscan/Mintscan/Blockscout 等浏览器

## 目录结构
```
Injective_Dashboard/
├─ public/
│  ├─ sounds/          <-- 点击音效文件夹
│  │  └─ click.mp3     <-- 点击音效
│  ├─ images/          <-- 图片资源
│  └─ injective-logo.png
├─ src/
│  ├─ components/      <-- Header、Hero、ProjectCard、Portal、图表、页脚等
│  ├─ pages/           <-- Dashboard、Community、DataHub 页面
│  ├─ data/            <-- 项目列表与元数据
│  ├─ utils/           <-- favicon 获取、时间计算等工具
│  └─ assets/          <-- 设计资源
└─ ...
```

## 本地运行
要求 Node.js ≥ 18。

```bash
npm install
npm run dev
```
在浏览器打开开发服务器提示的地址（默认 http://localhost:5173）。

## 常用脚本
- `npm run dev`：启动本地开发。
- `npm run build`：产出生产构建。
- `npm run preview`：本地预览生产包。
- `npm run lint`：运行 ESLint。

## 数据与网络说明
- 运行时会请求 CoinGecko（价格）与 DeFiLlama（TVL）等公共 API；需要外网访问。
- Explorer 搜索默认跳转到 `injscan.com`，输入 `inj1...` 地址或 Tx Hash 即可。

## 自定义
- 调整项目列表：`src/data/projects.ts`
- 主题样式：`src/index.css` 与组件内 Tailwind 类
- 路由与导航：`src/App.tsx`、`src/components/Header.tsx`
