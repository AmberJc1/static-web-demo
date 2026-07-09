---
title: 实验二 Web软件开发环境
outline: deep
---

# 实验二 Web 软件开发环境

<div class="exp-meta">
  <span class="exp-meta-item">📅 实验日期：2024-2025学年</span>
  <span class="exp-meta-item">🖥️ 平台：Windows 11</span>
  <span class="exp-meta-item">⚙️ 工具：Node.js · npm · Git · Hexo</span>
</div>

## 1. 实验目的

本次实验旨在安装并运行 **Hexo 静态博客框架**，通过搭建个人博客网站，掌握 Node.js、npm、Git 等 Web 开发环境的基础安装与配置方法，理解 Web 软件的 **B/S 架构**特点以及静态站点与动态站点的区别。

## 2. 实验环境

| 组件 | 版本/配置 |
|------|-----------|
| 操作系统 | Windows 11 专业版 22H2 |
| Node.js | v20.11.0（LTS 版本） |
| npm | v10.2.4 |
| Git | 2.54.0.windows.1 |
| Hexo | 8.1.2 |
| 文本编辑器 | VS Code 1.89.0 |
| 本地预览 | http://localhost:4000 |

## 3. 实验过程

### 步骤一：安装 Node.js 与 npm

访问 Node.js 官网下载 LTS 版本安装包。安装过程中**务必勾选** "Automatically install the necessary tools" 和 "Add to PATH"。

```bash
# 验证安装
node -v   # v20.11.0
npm -v    # v10.2.4
```

### 步骤二：配置 npm 镜像源

```bash
npm config set registry https://registry.npmmirror.com
npm config get registry
```

### 步骤三：安装 Git for Windows

访问 Git 官网下载安装包，安装时选择 **"Git from the command line and also from 3rd-party software"**。

```bash
git --version           # 2.54.0
git config --global user.name "你的姓名"
git config --global user.email "你的邮箱@example.com"
```

### 步骤四：安装 Hexo CLI

```bash
npm install -g hexo-cli
hexo -v     # 验证安装：hexo-cli 8.1.2
```

### 步骤五：初始化博客项目

```bash
cd C:\Users\presscad\Desktop\hexo-blog
hexo init my-blog
cd my-blog
npm install
```

初始化后的目录结构：

```
my-blog/
├── _config.yml         # 站点主配置文件
├── package.json        # 项目依赖清单
├── scaffolds/          # 文章模板
├── source/
│   └── _posts/         # 文章存放目录
└── themes/             # 主题目录
```

### 步骤六：本地预览博客

```bash
hexo server
# INFO  Hexo is running at http://localhost:4000 . Press Ctrl+C to stop.
```

### 步骤七：创建并发布博客文章

```bash
hexo new "我的第一篇博客"
# 编辑 source/_posts/我的第一篇博客.md
hexo generate
hexo server
```

### 步骤八：更换主题（NexT）

```bash
git clone https://github.com/theme-next/hexo-theme-next themes/next
# 修改 _config.yml: theme: next
hexo clean
hexo generate
hexo server
```

### 步骤九：导出 PDF

使用 VS Code 的 **Markdown Preview Enhanced** 插件，通过 Chrome (Puppeteer) 导出为 PDF。

### 步骤十：配置自定义 CSS

通过 VS Code 命令面板 (`Ctrl+Shift+P`) → `Markdown Preview Enhanced: Customize CSS` 编辑 `style.less` 文件。

### 步骤十一：连接 Git 版本管理

在 VS Code 源代码管理面板中初始化仓库、暂存更改、提交并推送至远程仓库。

## 4. 实验结果

| 测试项 | 测试内容 | 结果 |
|--------|----------|------|
| Node.js 安装 | `node -v` | ✅ 成功（v20.11.0） |
| npm 安装 | `npm -v` | ✅ 成功（v10.2.4） |
| Git 安装 | `git --version` | ✅ 成功（2.54.0） |
| Hexo CLI 安装 | `hexo -v` | ✅ 成功（8.1.2） |
| 博客项目初始化 | `hexo init` | ✅ 成功 |
| 本地预览服务 | `hexo server` | ✅ 成功 |
| 博客文章创建 | `hexo new` | ✅ 成功 |
| 静态页面生成 | `hexo generate` | ✅ 成功 |

## 5. 知识总结

### 静态博客 vs 动态博客

| 类型 | 原理 | 特点 | 典型代表 |
|------|------|------|----------|
| 静态博客 | 本地将 Markdown 等源文件预编译为纯 HTML 页面 | 加载速度快、安全性高、无需数据库 | Hexo、Hugo、VuePress、Jekyll |
| 动态博客 | 每次用户访问时由服务器端程序动态生成页面 | 功能丰富、有后台管理界面、需要数据库 | WordPress、Typecho、Halo |

### Web 开发环境核心组件

| 组件 | 作用 | 本实验工具 |
|------|------|-----------|
| 运行时环境 | 执行编程语言代码 | Node.js |
| 包管理器 | 管理项目依赖库 | npm |
| 版本控制 | 代码管理与协作 | Git |
| 构建工具 | 源文件转换为可部署网站 | Hexo CLI |
| 本地服务器 | 开发时预览网站效果 | Hexo Server |

### Hexo 常用命令

| 命令 | 作用 |
|------|------|
| `hexo new "文章标题"` | 创建新文章 |
| `hexo generate` / `hexo g` | 生成静态页面 |
| `hexo server` / `hexo s` | 启动本地预览服务 |
| `hexo clean` | 清理缓存和生成的静态文件 |
| `hexo deploy` | 部署到远程服务器 |

## 6. 常见问题

| 问题现象 | 原因 | 解决方法 |
|----------|------|----------|
| `'node'` 不是内部或外部命令 | Node.js 未正确安装或未添加到 PATH | 重新安装，确保勾选 "Add to PATH" |
| `npm install` 速度极慢 | 默认使用国外镜像源 | 切换国内镜像源 |
| `hexo -v` 报错 | Hexo CLI 未全局安装 | `npm install -g hexo-cli` |
| `hexo server` 端口被占用 | 4000 端口已被占用 | `hexo server -p 4001` |
| 博客文章乱码 | `.md` 文件编码非 UTF-8 | 另存为 UTF-8 编码 |

## 7. 心得体会

通过本次实验，成功搭建了 Hexo 静态博客，完整经历了一个 Web 项目的开发与预览流程。在技术层面掌握了 Node.js、npm 的基本使用和 Git 版本管理；在思政层面认识到开源社区（Hexo、Node.js、VS Code 均为开源软件）的共享与协作精神。
