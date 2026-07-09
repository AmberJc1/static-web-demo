---
title: 实验四 Hexo博客搭建与GitHub Pages部署
outline: deep
---

# 实验四 Hexo 博客搭建与 GitHub Pages 部署

<div class="exp-meta">
  <span class="exp-meta-item">📅 实验日期：2024-2025学年</span>
  <span class="exp-meta-item">🖥️ 平台：Windows 11</span>
  <span class="exp-meta-item">⚙️ 工具：Hexo · GitHub Pages · NexT 主题</span>
</div>

## 1. 实验目的

本次实验旨在利用静态站点生成工具 **Hexo**，在本地完成个人博客站点的搭建、文章撰写与主题更换。同时，通过 **GitHub Pages** 服务将博客部署至公网，体验从本地创建到互联网发布的全流程。

## 2. 实验环境

| 组件 | 版本 |
|------|------|
| 操作系统 | Windows 11 |
| Node.js | v24.18.0 |
| npm | 11.16.0 |
| Git | 2.55.0.windows.2 |
| hexo-cli | 4.3.2 |

## 3. 实验过程

### 步骤一：环境准备

```bash
node -v    # v24.18.0
npm -v     # 11.16.0
git --version  # 2.55.0
```

### 步骤二：安装 Hexo CLI

```bash
npm install -g hexo-cli
hexo -v    # hexo-cli: 4.3.2
```

### 步骤三：初始化博客项目

```bash
cd D:\Blog
hexo init my-blog
cd my-blog
npm install
```

### 步骤四：本地预览博客

```bash
hexo server
# 访问 http://localhost:4000
```

### 步骤五：创建并编写博客文章

```bash
hexo new "我的第一篇博客"
# 用 VS Code 编辑 source/_posts/ 下的 .md 文件
hexo generate
hexo server
```

### 步骤六：更换 NexT 主题

```bash
git clone https://github.com/theme-next/hexo-theme-next themes/next
# 修改 _config.yml: theme: next
hexo clean && hexo generate && hexo server
```

### 步骤七：部署到 GitHub Pages

```bash
npm install hexo-deployer-git
# 配置 _config.yml 部署信息
hexo clean
hexo generate
hexo deploy
```

访问 `https://用户名.github.io` 查看部署结果。

## 4. 实验结果

| 验证项目 | 验证方式 | 预期结果 | 实际结果 |
|----------|----------|----------|----------|
| 环境准备 | `node -v`, `npm -v`, `git --version` | 正常输出版本号 | ✅ Node.js v24.18.0 |
| Hexo 安装 | `hexo -v` | 正常输出版本信息 | ✅ hexo-cli 4.3.2 |
| 项目初始化 | `hexo init my-blog` | 项目文件生成 | ✅ "Start blogging with Hexo!" |
| 本地预览 | `hexo server`, localhost:4000 | 显示默认首页 | ✅ 成功 |
| 文章创建 | `hexo new "文章标题"` | 生成 .md 文件 | ✅ 成功 |
| 主题更换 | theme: next | 显示 NexT 主题样式 | ✅ 成功 |
| GitHub Pages 部署 | `hexo deploy` | 公网可访问 | ✅ 成功 |

## 5. 知识总结

### Hexo 工作流程

| 阶段 | 输入 | 处理 | 输出 |
|------|------|------|------|
| 编写 | `source/_posts/*.md` | 用户手动撰写 | 原始文章内容 |
| 生成 | Markdown + 主题模板 | `hexo generate` 渲染 | `public/` 目录静态 HTML |
| 预览 | `public/` 静态文件 | `hexo server` 本地服务 | `localhost:4000` |
| 部署 | `public/` 静态文件 | `hexo deploy` | GitHub Pages 公网 |

### 项目目录结构

| 目录/文件 | 作用 |
|-----------|------|
| `_config.yml` | 站点主配置文件 |
| `source/_posts/` | **核心写作目录** |
| `themes/<主题名>/` | 主题文件夹 |
| `public/` | 生成的静态网页目录 |
| `node_modules/` | 项目依赖包 |
| `package.json` | 项目元信息 |

### 部署机制

| 组件 | 说明 |
|------|------|
| 部署插件 | `hexo-deployer-git` |
| 推送内容 | 仅 `public/` 目录下的静态文件 |
| 推送目标 | GitHub 仓库指定分支 |
| 托管服务 | GitHub Pages 自动识别 `index.html` |

## 6. 出现问题

**问题**：首次执行 `hexo deploy` 时报错 `FATAL Something's wrong`，无法连接到 GitHub 仓库。

- **原因**：`_config.yml` 中配置的仓库地址格式错误
- **解决**：修改 deploy 部分的仓库地址格式，确保 `.git` 后缀正确

## 7. 心得体会

通过本次实验，对静态站点生成器的工作机制有了直观认识。掌握了 Hexo 命令行工具完成博客初始化、文章撰写、主题更换与本地预览，结合 Git 与 GitHub Pages 将本地静态站点部署至公网的完整技能。实验所使用的 Hexo、VS Code 等工具均为开源软件，体现了开源社区的共享精神。
