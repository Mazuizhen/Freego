# 产品需求文档 (PRD) - Project RetroStar

| 文档版本 | 修改日期 | 修改人 | 备注 |
| --- | --- | --- | --- |
| v1.0 | 2026-01-29 | Gemini | 整合所有核心功能与商业逻辑 |

## 1. 项目概述 (Executive Summary)

**Project RetroStar** 是一款结合“复古专业主义”视觉风格与现代 AI 生成技术的占星 Web App。

产品旨在为用户提供深度的个人星盘解析，通过“硬核”的输入体验和独特的“墨水生长”动画建立专业感。商业模式采用“单次付费报告 + 月度订阅 + 玄学饰品电商”的混合模式。

### 1.1 核心价值主张

- **专业感**：复刻 90 年代 Astrolabe 风格，强调数据的精准录入。
- **仪式感**：通过独特的星盘生成动画，提升用户付费意愿。
- **分层变现**：免费预览钩住用户 -> 付费解锁深度内容 -> 订阅维持粘性 -> 饰品挖掘长尾价值。

## 2. 用户流程 (User Flow)

1. **Landing**：用户访问首页，感受复古氛围，填写详细出生信息。
2. **Processing**：点击生成，观看“墨水生长”星盘动画（等待 AI 生成）。
3. **Preview**：看到生成的星盘图 + 基础解析（上升/日/月） + 简短运势。
4. **Paywall**：欲查看“详细命盘”及“3-5 年大运”，需选择付费方案。
5. **Fulfillment**：
   - 支付成功后，网页即时解锁全部内容。
   - 系统同步生成 PDF 报告发送至用户 Email。
   - （若是订阅用户）获得饰品折扣码。
6. **Shop**：用户浏览玄学饰品 Tab，使用折扣码购买。

## 3. 功能需求详情 (Functional Requirements)

### 3.1 首页与数据录入 (Home & Input)

**页面风格**：Web 1.0 复古风（高密度文字、衬线体、边框），不论 PC 还是 Mobile，均使用 Tailwind CSS 适配。

**输入表单字段 (Form Fields)**：

- **Name** (String, Required)：用户称呼。
- **Email** (String, Required)：用于接收 PDF 及创建账户标识。
- **Address** (String, Optional)：物理地址。
- **Date** (Date Picker, Required)：出生日期。
- **Time** (Time Picker, Required)：出生时间。
  - 注：UI 需标注 `Use 12:00 PM if unknown`。
- **Place** (String, Required)：出生城市/地点。
- **Latitude** (Float, Optional)：纬度。
- **Longitude** (Float, Optional)：经度。
  - UI 显示：这两个字段需展示在页面上，增加专业感。
  - 逻辑：若用户留空，后端需根据 `Place` 调用 Map API 自动补全；若用户填写，则以用户填写为准。
- **Time Zone** (Dropdown, Required)：时区（可根据 Place 自动联想，但允许修改）。

**交互逻辑**：

- 点击 `Calculate` 按钮后，前端校验必填项。
- 校验通过 -> 触发转场动画。

### 3.2 动画与过渡 (Transition System)

- **视觉效果**：星盘线条如同墨水在羊皮纸上晕染、生长（Ink spreading effect）。
- **持续时间**：2-3 秒（掩盖后端 API 请求时间）。
- **状态保持**：动画结束后，生成的星盘图定格在页面顶部。

### 3.3 结果页与分层内容 (Result & Content Logic)

#### A. 免费预览层 (Free Layer)

- **星盘图**：完整显示。
- **核心参数**：列出 Sun, Moon, Rising Sign。
- **基础解读**：
  1. **上升星座 (Rising)**：详细解析（人格面具）。
  2. **日/月落点 (Sun/Moon)**：简短分析（核心自我/内在需求）。
  3. **当前运势概述 (General Overview)**：简短的近期状态描述。

#### B. 付费锁定层 (Locked Layer)

- **深度命盘详解**：包含各宫位 (Houses) 解读、相位 (Aspects) 分析。
- **未来运势 (The Hook)**：**3-5 年长程运势预测 (3-5 Year Forecast)**。
- **展示方式**：标题可见，内容部分高斯模糊 (Blur) 或显示前两行后截断。

#### C. 支付选项 (Payment Options)

- **Option 1: Single Report**
  - 价格: $9.90
  - 权益: 解锁本份完整报告。
- **Option 2: Monthly Subscription**
  - 价格: 首月 $4.99，次月起 $9.99/mo。
  - 权益: 解锁本份完整报告 + 每月星象行动指南 + 商城 50% OFF Coupon。

### 3.4 交付系统 (Delivery System)

- **Web 端**：支付成功后，模糊内容移除，显示完整 Markdown 渲染文本。
- **Email 端**：
  - 触发器：支付成功 webhook。
  - 内容：将完整报告转换为 PDF 附件发送。
  - 邮件文案：包含饰品商城的引流链接。

### 3.5 玄学饰品商城 (Jewelry Shop)

- **入口**：独立 Tab。
- **商品结构**：
  - Name (名称)
  - Image (图片)
  - Price ($19.99 - $39.99)
  - Description (描述)
- **功能**：简单的购物车或直接结账流程。
- **优惠券逻辑**：支持输入订阅赠送的 Coupon Code 进行打折。

## 4. 后端与 AI 逻辑 (Backend & AI)

### 4.1 星盘计算引擎

- **输入**：Date, Time, Lat, Long, Timezone。
- **工具库**：使用精确的天文算法库（如 Python `kerykeion` 或 JS `astronomy-engine`）。
- **输出**：行星位置（Sign, Degree）、宫位系统（Placidus 或 Whole Sign）、相位表。

### 4.2 AI 内容生成 (Prompt Strategy)

- **模型**：GPT-4o 或 Claude 3.5 Sonnet (推荐 Claude，文笔更好)。
- **Prompt 结构**：
  - *Role*："你是一位严肃、传统的占星专家，语气专业、直白，不使用新时代的灵修黑话。"
  - *Context*：传入 4.1 计算出的星盘数据。
  - *Task*：
    1. 生成上升、日、月分析（用于免费段落）。
    2. 生成深度宫位分析（用于付费段落）。
    3. 生成 3-5 年运势预测（重点付费段落，需包含具体的年份和关键事件节点）。

## 5. 非功能性需求 (Non-Functional Requirements)

- **Mobile Adaptation**：使用 Tailwind CSS 实现完全响应式。虽不强调 Mobile First 设计理念，但必须保证手机端排版整齐，无横向滚动条。
- **Performance**：星盘 SVG 需轻量化，确保动画在低端手机流畅。
- **Security**：用户 PII（如 Email, Address）需加密存储。支付必须走 Stripe/PayPal SDK，不存储卡号。

## 6. 数据埋点 (Analytics)

需要追踪的关键指标：

1. **Form Completion Rate**：(点击 Calculate 人数 / 访问首页人数)。
2. **Conversion Rate**：(支付人数 / 生成报告人数)。
3. **Plan Split**：(选择 $9.90 与 $4.99 的比例)。
4. **Shop CTR**：(点击 Shop Tab 的人数)。

## 7. 待开发项目清单 (Development Checklist)

- [ ] **FE**：搭建 Next.js + Tailwind 项目框架。
- [ ] **FE**：实现星盘 SVG 绘制及“墨水”动画逻辑。
- [ ] **BE**：集成 Google Maps API (Geocoding)。
- [ ] **BE**：编写星盘计算算法接口。
- [ ] **AI**：调试 Prompt，确保输出字数和语气符合“复古专业”设定。
- [ ] **Pay**：接入 Stripe (One-time payment & Subscription product)。
- [ ] **Email**：配置 SendGrid/Mailgun 发送 PDF。
