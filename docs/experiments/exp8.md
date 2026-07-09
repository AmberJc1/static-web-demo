---
title: 实验八 软件部署综合实训
outline: deep
---

# 实验八 软件部署综合实训

<div class="exp-meta">
  <span class="exp-meta-item">📅 实验日期：2024-2025学年</span>
  <span class="exp-meta-item">🖥️ 平台：Windows 11 + VirtualBox</span>
  <span class="exp-meta-item">⚙️ 核心：Hexo · GitHub Actions · Nginx</span>
</div>

## 1. 实验目的

本次实验旨在综合运用前期所学工具搭建完整网络环境，完成 **Web 静态站点从本地开发到虚拟机服务器部署**的完整流程。实操掌握 Hexo 本地构建、SCP 文件传输、Nginx 站点配置等运维操作，直观理解静态网站上线全链路，同时初步建立 **CI/CD** 基础认知。

## 2. 实验环境

| 项目 | 配置 |
|------|------|
| 操作系统 | Windows 11 |
| 软件工具 | Git Bash 2.55.0, VS Code |
| 虚拟机 | VirtualBox 7.2.12, Ubuntu Server 22.04 LTS |
| Web 服务器 | Nginx |
| 网络 | Host-Only 网络，192.168.56.0/24 |
| 远程仓库 | GitHub |

## 3. 实验过程

### 步骤一：准备工作

确认 Hexo 博客正常运行：

```bash
D:
cd \YwxBlog\my-blog
hexo server
# 访问 http://localhost:4000
```

确认 Git 配置：

```bash
git config --global user.name
git config --global user.email
```

### 步骤二：创建两个 GitHub 仓库

| 仓库 | 名称 | 可见性 | 用途 |
|------|------|--------|------|
| 源码仓库 | my-blog | Private | 存放 Hexo 源码 |
| 部署仓库 | 用户名.github.io | Public | 托管静态页面 |

### 步骤三：本地 Hexo 项目关联源码仓库

```bash
git init
git remote add origin https://github.com/Y2a2n8g/my-blog.git

# 创建 .gitignore
echo node_modules/ > .gitignore
echo .DS_Store >> .gitignore
echo public/ >> .gitignore
echo .deploy_git/ >> .gitignore

# 提交并推送
git add .
git commit -m "初始化Hexo博客源码"
git branch -M main
git push -u origin main
```

### 步骤四：配置 GitHub Actions（CI/CD）

创建 `.github/workflows/deploy.yml` 工作流配置，实现：
- 代码推送后自动触发构建
- 自动执行 `hexo generate` 生成静态文件
- 自动推送静态文件至部署仓库

```bash
mkdir .github\workflows
type nul > .github\workflows\deploy.yml
# 用 VS Code 编辑 deploy.yml

git add .github/workflows/deploy.yml
git commit -m "添加GitHub Actions自动部署"
git push
```

### 步骤五：生成并配置 Personal Access Token

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. 创建 Token：Note = `hexo-deploy`，权限勾选 `repo` 全组
3. 将 Token 存入源码仓库的 Secrets：`PERSONAL_TOKEN`

### 步骤六：配置 GitHub Pages

部署仓库 → Settings → Pages：
- Source：`Deploy from a branch`
- Branch：`main`，文件夹：`/(root)`

访问 `https://Y2a2n8g.github.io` 查看博客。

### 步骤七：安装和配置 Nginx

在虚拟机 node1 中：

```bash
sudo apt update
sudo apt install nginx -y
sudo systemctl start nginx
sudo systemctl enable nginx

# 创建博客站点目录
sudo mkdir -p /var/www/blog
sudo chown -R $USER:$USER /var/www/blog

# 新建 Nginx 站点配置
sudo nano /etc/nginx/sites-available/blog
```

Nginx 站点配置内容：

```nginx
server {
    listen 80;
    server_name _;
    root /var/www/blog;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

```bash
# 启用站点
sudo ln -s /etc/nginx/sites-available/blog /etc/nginx/sites-enabled/
sudo nginx -t                # 检测配置语法
sudo systemctl reload nginx  # 重载生效
```

### 步骤八：使用 SCP 部署到虚拟机

```bash
# 本地生成静态文件
cd /d/YwxBlog/my-blog
hexo clean
hexo generate

# SCP 上传到虚拟机
scp -r public vboxuser@192.168.56.102:/home/vboxuser/

# 在虚拟机中移动文件到网站目录
sudo mv ~/public/* /var/www/blog/
```

浏览器访问 `http://192.168.56.102` 查看部署结果。

## 4. 实验结果

| 测试项目 | 测试方式 | 结果 |
|----------|----------|------|
| 本地 Hexo 预览 | `hexo server` 访问 localhost:4000 | ✅ 成功 |
| Git 源码推送 | push 至私有 my-blog 仓库 | ✅ 成功 |
| GitHub Actions 构建 | push 代码触发 workflow | ✅ 无报错 |
| GitHub Pages 访问 | `https://用户名.github.io` | ✅ 正常加载 |
| Nginx 服务启动 | `systemctl status nginx` | ✅ 80 端口监听 |
| SCP 文件同步 | 上传 public 至 /var/www/blog | ✅ 文件完整 |
| 虚拟机站点访问 | `http://192.168.56.102` | ✅ 正常展示 |

## 5. 知识总结

### CI/CD 核心概念

| 名词 | 全称 | 核心作用 | 本实验实现 |
|------|------|----------|-----------|
| **CI** | 持续集成 | 代码更新后自动构建、校验 | push 代码自动执行 `hexo generate` |
| **CD** | 持续部署 | 构建完成自动发布到线上 | 自动推送至 GitHub Pages 仓库 |

### 关键工具与命令

| 工具/命令 | 功能 |
|-----------|------|
| `hexo clean` | 清理 Hexo 缓存 |
| `hexo generate` | Markdown 编译为静态 HTML |
| `git init` / `git remote add` | 初始化本地仓库，绑定远程 |
| **GitHub Actions** | 云原生自动化工作流 |
| `scp -r` | SSH 加密传输文件夹 |
| `ln -s` | 创建软链接，启用 Nginx 站点 |
| `nginx -t` | 检测 Nginx 配置语法 |
| `systemctl reload nginx` | 平滑重启 Nginx |
| **Nginx** | Web 静态资源服务器 |

### 核心配置文件

| 文件路径 | 用途 | 生效时机 |
|----------|------|----------|
| `.github/workflows/deploy.yml` | CI/CD 自动化流水线配置 | 代码推送 main 分支 |
| `/etc/nginx/sites-available/blog` | Nginx 站点虚拟主机配置 | 重载 Nginx 后 |
| `.gitignore` | Git 忽略不需要提交的文件 | `git add` 时自动过滤 |

## 6. 常见问题

| 问题现象 | 原因 | 解决方法 |
|----------|------|----------|
| Git Bash 无法进入 D 盘 | 盘符路径格式错误 | 使用完整路径 `cd /d/YwxBlog/my-blog` |
| `hexo generate` 输出 0 files | Hexo 缓存异常 | `hexo clean` 后重新生成 |
| rsync: command not found | Git Bash 未内置 rsync | 改用 scp 命令 |
| https 访问被拒绝 | Nginx 无 SSL 证书 | 使用 `http://` 访问 |
| 访问 IP 显示默认页 | default 站点优先级更高 | 删除 default 软链接，重载 Nginx |

## 7. 心得体会

通过本次综合实训，系统掌握了从本地开发到服务器部署的完整链路：

**技术层面**：Linux 命令行操作从生疏到熟练，能独立完成用户权限管理、软件包安装、网络配置等日常运维任务；通过 SSH 免密登录配置，理解了非对称加密原理在实际场景中的应用；Git 版本控制和 GitHub Actions 让代码管理从混乱走向规范。

**思政层面**：Hexo、VS Code、Git、Nginx 等开源软件降低了技术实践门槛，全球开发者协作共享的模式令人印象深刻。作为软件工程专业学生，今后会多动手实操、积累排错经验，积极学习开源技术，为国内基础软件生态建设贡献力量。
