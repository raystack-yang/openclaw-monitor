# OpenClaw Monitor 🚀

![OpenClaw Dashboard](https://github.com/user-attachments/assets/your-image-url-here) <!-- Replace with actual screenshot URL -->

[English](#english) | [中文](#chinese)

---

<a name="english"></a>
## 🇬🇧 English

OpenClaw Monitor is a custom, modern, and visually stunning local monitoring dashboard designed specifically for the OpenClaw AI Agent ecosystem. Built with React, Vite, and TailwindCSS, it provides real-time insights into your agent's performance, context window, and communication layers through an elegant, light-themed glassmorphic interface.

### ✨ Features

*   **Modern Light Theme**: A clean, professional UI featuring frosted-glass panels (`glassmorphism`) and crisp typography for maximum readability.
*   **Dynamic Background**: Interactive neural-network particle effects powered by `@tsparticles`.
*   **Token & Context Monitoring**: Real-time context window usage with visual progress bars and capacity warnings (`>= 80%`).
*   **Cost Estimation**: Live tracking of estimated API costs ($ USD).
*   **Historical Trend Charts**: Visualized token consumption over time using smooth area charts (`recharts`).
*   **Execution Trace Feed**: A custom-built, auto-scrolling terminal simulating the agent's real-time action logs and stdout.
*   **Gateway & Channels Tracker**: Specialized sidebar monitoring API Gateway latency and connection status for external channels (Discord, Telegram, WhatsApp, etc.).
*   **Agent Context Profiler**: Displays active plugins, LLM engine details, and the agent's current working memory.

### 🛠️ Tech Stack

*   **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **Styling**: Vanilla [TailwindCSS v3](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Charts**: [Recharts](https://recharts.org/)
*   **Effects**: [tsParticles](https://particles.js.org/)

### 🚀 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/openclaw-monitor.git
    cd openclaw-monitor
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```

4.  **Build for production:**
    ```bash
    npm run build
    ```

### 🔒 Privacy & Security

This dashboard is designed to run locally. No personal data or API keys are hardcoded into the repository. **Please ensure you do not commit any `.env` files containing your real OpenClaw API keys or private webhooks when pushing your own modifications.**

---

<a name="chinese"></a>
## 🇨🇳 中文

OpenClaw Monitor 是一款专为 OpenClaw AI Agent 生态量身定制的现代化、高颜值本地监控面板。该项目基于 React、Vite 和 TailwindCSS 构建，通过优雅的浅色主题和毛玻璃（Glassmorphism） UI 设计，为您提供 Agent 性能、上下文窗口和通信层的实时洞察。

### ✨ 核心特性

*   **现代化浅色主题**：干净、专业的界面，采用毛玻璃面板设计和清晰的排版，提供极致的阅读体验。
*   **动态粒子背景**：集成了基于 `@tsparticles` 的交互式神经网络粒子特效。
*   **Token 与上下文监控**：实时追踪上下文窗口使用率，配备可视化进度条和高负载预警（`>= 80%`）。
*   **成本估算**：实时追踪预估的 API 接口消耗成本。
*   **历史趋势图表**：使用 `recharts` 渲染的平滑折线/面积图，直观展示 Token 的历史消耗趋势。
*   **执行链路追踪**：自定义的自动滚动终端组件，实时模拟输出 Agent 的思考日志和标准输出（stdout）。
*   **网关与渠道状态**：专属的侧边栏模块，用于监控 API 网关延迟以及外部通信渠道（如 Discord、Telegram、WhatsApp 等）的连接状态。
*   **Agent 状态画像**：清晰展示当前挂载的插件、LLM 模型详情以及 Agent 的短期工作记忆。

### 🛠️ 技术栈

*   **核心框架**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **样式方案**: [TailwindCSS v3](https://tailwindcss.com/)
*   **图标库**: [Lucide React](https://lucide.dev/)
*   **动画引擎**: [Framer Motion](https://www.framer.com/motion/)
*   **数据可视化**: [Recharts](https://recharts.org/)
*   **视觉特效**: [tsParticles](https://particles.js.org/)

### 🚀 快速开始

1.  **克隆代码仓库:**
    ```bash
    git clone https://github.com/yourusername/openclaw-monitor.git
    cd openclaw-monitor
    ```

2.  **安装依赖:**
    ```bash
    npm install
    # 或者使用 yarn
    yarn install
    ```

3.  **启动开发服务器:**
    ```bash
    npm run dev
    # 或者使用 yarn dev
    ```

4.  **构建生产版本:**
    ```bash
    npm run build
    ```

### 🔒 隐私与安全声明

本监控面板被设计为在本地运行。代码库中没有硬编码任何个人数据或真实的 API 密钥。**在推送您自己的代码修改时，请务必确保不要提交任何包含您真实的 OpenClaw 密钥或私有 Webhook 地址的 `.env` 配置文件。**

---
⌨️ Built with ❤️ for the OpenClaw Community.
