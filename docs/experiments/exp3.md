---
title: 实验三 VS Code安装与Markdown写作
outline: deep
---

# 实验三 代码编辑器（VS Code 安装与 Markdown 写作）

<div class="exp-meta">
  <span class="exp-meta-item">📅 实验日期：2024-2025学年</span>
  <span class="exp-meta-item">🖥️ 平台：Windows 11</span>
  <span class="exp-meta-item">⚙️ 工具：VS Code · Markdown Preview Enhanced</span>
</div>

## 1. 实验目的

本次实验旨在安装并配置 **Visual Studio Code（VS Code）** 代码编辑器，通过安装 Markdown 相关插件来掌握代码编辑器插件扩展机制，并熟练使用 Markdown 基础语法完成文档的编辑与实时预览。

## 2. 实验环境

| 组件 | 说明 |
|------|------|
| 操作系统 | Windows 11 |
| 软件版本 | Visual Studio Code（最新稳定版） |
| Markdown All in One | 语法增强与目录生成 |
| Markdown Preview Enhanced | 增强预览与导出 PDF |
| Paste Image | 剪切板图片粘贴 |
| markdownlint | 语法规范检查 |

## 3. 实验过程

### 步骤一：下载与安装 VS Code

访问 VS Code 官网下载 Windows 安装包，安装时勾选：
- **添加到 PATH**（必须勾选，否则无法使用 `code` 命令）
- 将 "通过 Code 打开" 添加到文件夹上下文菜单

### 步骤二：首次运行与界面熟悉

VS Code 主界面的五大核心区域：
- **活动栏**（左侧图标列）
- **侧边栏**（文件资源管理器）
- **编辑器区域**（代码编写区）
- **面板**（终端、输出、问题）
- **状态栏**（底部信息条）

### 步骤三：安装 Markdown 相关插件

按 `Ctrl+Shift+X` 打开扩展面板，搜索并安装：

1. **Markdown All in One** — 语法增强，自动目录生成
2. **Markdown Preview Enhanced** — 增强预览，支持导出 PDF
3. **Paste Image** — 剪切板图片粘贴
4. **markdownlint** — Markdown 语法规范检查

### 步骤四：优化写作环境配置

按 `Ctrl + ,` 打开设置：
- `files.autoSave` → `afterDelay`（自动保存）
- `editor.wordWrap` → `on`（自动换行）
- Paste Image 图片路径 → `relative`

### 步骤五：创建并编辑 Markdown 文件

```markdown
# 标题一
## 标题二
- 列表项1
- 列表项2
​```python
print("Hello World")
​```
```

按 `Ctrl+K V` 调出并排预览。

## 4. 实验结果

| 验证项 | 预期结果 | 实际结果 |
|--------|----------|----------|
| 终端 `code` 命令 | 识别为内部/外部命令 | ✅ 成功 |
| 插件安装状态 | 全部显示"已启用" | ✅ 成功 |
| Markdown 渲染 | 排版正常，无乱码 | ✅ 成功 |

## 5. 知识总结

| 概念/工具 | 核心特点 | 在本实验中的作用 |
|-----------|----------|-----------------|
| **代码编辑器 (VS Code)** | 轻量级、启动快、插件化扩展 | 编写 Markdown 源文件 |
| **IDE** | 功能全面、集成编译调试链 | 对比理解编辑器定位 |
| **Markdown 语法** | 纯文本、易读易写、转为 HTML | 结构化撰写实验报告 |
| **插件机制** | 动态增添功能，按需使用 | 实现预览、导出 PDF 等高级功能 |

## 6. 出现问题

- **问题**：Markdown 预览中的图片无法显示
  - **原因**：图片路径使用了绝对路径或路径错误
  - **解决**：改为相对路径（如 `./images/pic.png`），确保图片存放在正确目录

## 7. 心得体会

通过本次实验，不仅掌握了 VS Code 的使用，更深入理解了插件生态对提升开发效率的重要性。VS Code 作为开源社区的代表作之一，其开放、灵活的架构值得学习。
