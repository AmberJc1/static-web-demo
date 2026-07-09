---
title: 实验六 Linux环境配置
outline: deep
---

# 实验六 Linux 环境配置

<div class="exp-meta">
  <span class="exp-meta-item">📅 实验日期：2024-2025学年</span>
  <span class="exp-meta-item">🖥️ 平台：WSL2 Ubuntu 26.04 LTS</span>
  <span class="exp-meta-item">⚙️ 核心：Shell · 权限 · 环境变量</span>
</div>

## 1. 实验目的

在 Ubuntu Server 虚拟机中熟练使用 Linux 命令行进行系统基础操作，了解并管理常用系统配置文件（`/etc/passwd`、`/etc/group`、`/etc/profile` 等）和用户配置文件（`~/.bashrc`、`~/.profile` 等），掌握环境变量的查看、设置与管理方法。

## 2. 实验环境

| 项目 | 配置 |
|------|------|
| Linux 环境 | WSL2（Windows Subsystem for Linux 2） |
| Linux 发行版 | Ubuntu 26.04 LTS（resolute） |
| 内核版本 | Linux 6.6.87.2-microsoft-standard-WSL2 |
| 当前用户 | amber |
| 主机名 | jxy |

## 3. 实验过程

### 步骤一：登录并查看系统信息

```bash
whoami           # amber
uname -a         # 系统内核信息
lsb_release -a   # Ubuntu 26.04 LTS
hostname         # jxy
pwd              # 当前工作目录
```

### 步骤二：文件与目录基本操作

```bash
cd ~
mkdir test_dir
touch test.txt
cp test.txt test_copy.txt
mv test.txt /tmp/
rm -f test.txt
ls -lh
```

### 步骤三：查看系统资源状态

```bash
free -h          # 内存使用情况
df -h            # 磁盘使用情况
top              # 进程状态
du -sh *         # 目录大小
```

### 步骤四：查看用户与组配置文件

```bash
cat /etc/passwd        # 用户账户信息
sudo cat /etc/shadow   # 加密密码信息
cat /etc/group         # 用户组信息
id                     # 当前用户 ID 信息
```

`/etc/passwd` 中 amber 用户记录：

```
amber:x:1000:1000::/home/amber:/bin/bash
```

格式：`用户名:密码占位符:UID:GID:描述:主目录:登录Shell`

### 步骤五：创建和管理用户

```bash
sudo adduser testuser              # 创建用户
sudo usermod -aG sudo testuser     # 赋予 sudo 权限
groups testuser                    # 查看所属组
su - testuser                      # 切换用户
whoami                             # 验证：testuser
exit                               # 退出
sudo deluser --remove-home testuser # 删除用户
```

### 步骤六：文件权限管理

```bash
touch test.txt
chmod 755 test.txt      # 数字法：rwxr-xr-x
ls -l test.txt
chmod u+x test.txt      # 符号法：所有者加执行权限
chmod g-w test.txt      # 符号法：组去掉写权限
sudo chown root:root test.txt     # 修改所有者
sudo chgrp www-data test.txt      # 修改所属组
```

### 步骤七：查看环境变量

```bash
env               # 查看所有环境变量
echo $PATH        # 可执行文件搜索路径
echo $HOME        # /home/amber
```

### 步骤八：临时设置环境变量

```bash
export PATH=$PATH:/home/dev/mybin
export MY_VAR="Hello World"
echo $MY_VAR     # Hello World
# 仅当前终端有效
```

### 步骤九：永久设置环境变量（用户级）

在 `~/.bashrc` 末尾添加：

```bash
export PATH=$PATH:/home/dev/mybin
export MY_CUSTOM_VAR="自定义变量"
alias ll='ls -alF'
```

```bash
source ~/.bashrc    # 立即生效
```

### 步骤十：永久设置环境变量（系统级）

```bash
sudo nano /etc/profile.d/myenv.sh
# 添加：export MY_GLOBAL_VAR="全局变量"
source /etc/profile.d/myenv.sh
echo $MY_GLOBAL_VAR    # 全局变量
```

## 4. 实验结果

| 测试项 | 操作/命令 | 结果 |
|--------|-----------|------|
| 系统信息查看 | `whoami`, `uname -a` | ✅ |
| 文件目录操作 | `mkdir`, `touch`, `cp`, `mv`, `rm` | ✅ |
| 系统资源查看 | `free -h`, `df -h`, `top` | ✅ |
| 用户配置文件 | `cat /etc/passwd`, `id` | ✅ |
| 用户创建/删除 | `adduser`, `deluser` | ✅ |
| 文件权限修改 | `chmod 755 test.txt` | ✅ |
| 临时环境变量 | `export MY_VAR="Hello World"` | ✅ |
| 用户级永久变量 | 编辑 `~/.bashrc` + `source` | ✅ |
| 系统级永久变量 | `/etc/profile.d/myenv.sh` | ✅ |

## 5. 知识总结

### 文件权限数字对照

| 数字 | 权限 | 含义 |
|------|------|------|
| 7 | rwx | 读 + 写 + 执行 |
| 6 | rw- | 读 + 写 |
| 5 | r-x | 读 + 执行 |
| 4 | r-- | 只读 |

`chmod 755` = 所有者 rwx + 组 r-x + 其他人 r-x

### 核心配置文件对比

| 配置文件 | 作用 | 作用范围 | 加载时机 |
|----------|------|----------|----------|
| `/etc/passwd` | 用户账户信息 | 全系统 | 系统读取 |
| `/etc/group` | 用户组信息 | 全系统 | 系统读取 |
| `/etc/profile.d/*.sh` | 模块化全局变量 | 所有用户 | 用户登录时 |
| `~/.bashrc` | 用户别名与变量 | 当前用户 | 每次打开新终端 |
| `~/.profile` | 用户登录环境 | 当前用户 | 用户登录时 |

### 环境变量生效方式

| 设置方式 | 生效范围 | 持久性 | 立即生效方法 |
|----------|----------|--------|-------------|
| `export VAR=value` | 当前会话 | 否 | 无需额外操作 |
| 写入 `~/.bashrc` | 当前用户 | 是 | `source ~/.bashrc` |
| 写入 `/etc/profile.d/*.sh` | 所有用户 | 是 | `source /etc/profile.d/xxx.sh` |
| 写入 `/etc/environment` | 所有用户 | 是 | 需重新登录 |

## 6. 常见问题

| 问题现象 | 原因 | 解决方法 |
|----------|------|----------|
| `sudo: command not found` | 用户不在 sudo 组 | root 登录或将用户加入 sudo 组 |
| `Permission denied` | 权限不足 | 命令前加 `sudo` |
| 修改 `~/.bashrc` 后不生效 | 未重新加载 | `source ~/.bashrc` |
| `deluser -r` 报错 ambiguous | `-r` 参数不明确 | 改用 `--remove-home` |

## 7. 心得体会

通过本次实验，掌握了 Linux 命令行基本操作，理解了用户、组、权限三者之间的关系，以及不同配置文件中的环境变量加载机制。Linux 作为开源操作系统的代表，全球开发者共同维护，体现了开源社区的共享与协作精神。
