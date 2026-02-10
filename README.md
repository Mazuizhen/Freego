# Freego

Project RetroStar 的可运行原型（Next.js + Tailwind）现已就绪。

## 文档
- 产品需求文档：`docs/Project-RetroStar-PRD.md`

## 本地运行
1. 安装依赖：`npm install`
2. 启动开发环境：`npm run dev`
3. 打开：`http://localhost:3000`

## 当前实现范围
- 复古风录入表单（含 Place + Lat/Long + Timezone）
- Lat/Long 缺失时的 mock geocode 自动补全
- 2.4s“墨水生长”过渡 + 星盘 SVG 显示
- 免费内容与付费内容分层展示
- 单次付费/订阅按钮（模拟解锁）
- Shop Tab 与订阅优惠码演示

> 说明：支付、PDF 邮件、真实占星计算引擎与真实地图 API 仍需在此基础上接入。
