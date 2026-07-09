---
title: 实验七 远程登录管理
outline: deep
---

# 实验七 远程登录管理（SSH）

<div class="exp-meta">
  <span class="exp-meta-item">📅 实验日期：2024-2025学年</span>
  <span class="exp-meta-item">🖥️ 平台：Ubuntu Server 22.04 + VMware</span>
  <span class="exp-meta-item">⚙️ 核心：SSH · 密钥认证 · SCP · rsync</span>
</div>

## 1. 实验目的

安装和配置 OpenSSH 服务，实现 VMware 虚拟机集群之间的远程登录管理。通过配置 **SSH 密钥认证**实现免密登录，理解多机开发环境下的账户管理方法，并掌握使用 **SCP** 和 **rsync** 进行跨机文件传输与同步的技能。

## 2. 实验环境

| 项目 | 配置 |
|------|------|
| 操作系统 | Ubuntu Server 22.04 LTS（VMware Workstation Pro 17） |
| node1 | IP 192.168.56.102（SSH 客户端） |
| node2 | IP 192.168.56.103（SSH 服务器） |
| node3 | IP 192.168.56.104（SSH 服务器） |
| 网络 | Host-Only 网络（VMnet1），192.168.56.0/24 |

## 3. 实验过程

### 步骤一：检查与安装 OpenSSH 服务

在 node2 上执行：

```bash
sudo systemctl status ssh
# 若未安装
sudo apt update
sudo apt install openssh-server -y
sudo systemctl enable ssh
```

### 步骤二：生成 SSH 密钥对（node1）

```bash
ssh-keygen -t ed25519 -C "majielei@example.com"
ls -l ~/.ssh/
# id_ed25519（私钥） + id_ed25519.pub（公钥）
```

### 步骤三：将公钥复制到远程服务器

```bash
ssh-copy-id majielei@192.168.56.103   # node2
ssh-copy-id majielei@192.168.56.104   # node3
```

### 步骤四：测试免密登录

```bash
ssh majielei@192.168.56.103  # 无需密码直接登录
ssh majielei@192.168.56.104
exit  # 退出
```

### 步骤五：使用 SCP 传输文件

```bash
# 上传文件
echo "Hello from node1" > test.txt
scp test.txt majielei@192.168.56.103:/home/majielei/

# 上传目录
mkdir project
echo "file1" > project/file1.txt
echo "file2" > project/file2.txt
scp -r project/ majielei@192.168.56.103:/home/majielei/
```

### 步骤六：使用 rsync 同步文件

```bash
# 确保远程已安装 rsync
sudo apt install rsync -y  # 在 node2 上执行

# 推送文件到远程（完整同步，删除多余文件）
rsync -avz --delete -e ssh /home/majielei/project/ \
  majielei@192.168.56.103:/home/majielei/project/

# 从远程拉取文件
rsync -avz -e ssh majielei@192.168.56.103:/home/majielei/logs/ ./logs/
```

### 步骤七：多机互通最终验证

```bash
for node in node1 node2 node3; do
    echo "=== Testing $node ==="
    ssh $node "hostname && hostname -I"
done
```

## 4. 实验结果

| 测试项 | 源 | 目标 | 结果 |
|--------|-----|------|------|
| SSH 服务状态 | — | node2 / node3 | ✅ 运行中 |
| 密钥认证登录 | node1 | node2 (192.168.56.103) | ✅ 免密成功 |
| 密钥认证登录 | node1 | node3 (192.168.56.104) | ✅ 免密成功 |
| SCP 文件上传 | node1 | node2 | ✅ 成功 |
| SCP 目录上传 | node1 | node2 | ✅ 成功 |
| rsync 远程推送 | node1 | node2 | ✅ 成功 |
| rsync 远程拉取 | node2 | node1 | ✅ 成功 |

## 5. 知识总结

### SSH 核心命令

| 命令 | 用途 |
|------|------|
| `ssh user@host` | 远程登录主机 |
| `ssh-keygen -t ed25519` | 生成 ED25519 密钥对 |
| `ssh-copy-id user@host` | 将公钥复制到远程主机 |
| `scp file user@host:/path/` | 上传文件 |
| `scp user@host:/path/file ./` | 下载文件 |
| `scp -r dir/ user@host:/path/` | 上传目录 |
| `rsync -avz -e ssh /src/ user@host:/dst/` | 增量同步目录 |

### SSH 关键配置参数

| 配置项 | 作用 | 推荐值 |
|--------|------|--------|
| `Port` | SSH 服务端口 | 22（默认） |
| `PermitRootLogin` | 允许 root 登录 | no |
| `PubkeyAuthentication` | 允许公钥认证 | yes |
| `PasswordAuthentication` | 允许密码认证 | no（生产环境） |

### 三种文件传输方式对比

| 工具 | 特点 | 适用场景 |
|------|------|---------|
| **SCP** | 基于 SSH 简单复制，全量传输 | 一次性少量文件传输 |
| **rsync** | 增量同步，只传输变化部分 | 目录同步、定期备份 |
| **SFTP** | 交互式文件传输，支持浏览远程目录 | 需要交互操作时 |

### SSH 密钥认证流程

```
node1 (客户端)                      node2 (服务器)
    |                                      |
    |-- 1. ssh-keygen 生成密钥对 -->       |
    |    (id_ed25519 + id_ed25519.pub)     |
    |                                      |
    |-- 2. ssh-copy-id --------------->    |
    |    公钥追加到 ~/.ssh/authorized_keys |
    |                                      |
    |-- 3. ssh node2 ----------------->    |
    |    私钥签名认证                      |
    |    <--------------------------       |
    |    认证成功，建立会话                |
```

## 6. 出现问题

**问题**：rsync 推送时报错 `rsync: command not found`

- **原因**：远程主机未安装 rsync
- **解决**：`sudo apt install rsync -y`

## 7. 心得体会

通过本次实验，深入掌握了 SSH 远程管理这一 Linux 运维核心技能。从 SSH 服务安装配置到密钥认证免密登录，再到 SCP 和 rsync 的文件传输，完成了从"单机操作"到"集群管理"的重要跨越。
