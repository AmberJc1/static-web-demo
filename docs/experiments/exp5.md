---
title: 实验五 虚拟机安装与使用
outline: deep
---

# 实验五 虚拟机安装与使用

<div class="exp-meta">
  <span class="exp-meta-item">📅 实验日期：2024-2025学年</span>
  <span class="exp-meta-item">🖥️ 平台：Windows 11 + VirtualBox 7.0</span>
  <span class="exp-meta-item">⚙️ 系统：Ubuntu Server 22.04 LTS</span>
</div>

## 1. 实验目的

使用 VirtualBox 虚拟机工具安装 Linux 系统（Ubuntu Server 22.04 LTS），通过**克隆技术**构建多机虚拟化环境，掌握虚拟机网络的三种核心模式（**NAT、桥接、仅主机**）以及多机互联环境的搭建方法。

## 2. 实验环境

| 项目 | 配置 |
|------|------|
| 操作系统 | Windows 11 专业版 23H2 |
| 虚拟机软件 | Oracle VirtualBox 7.0.x |
| 虚拟机系统 | Ubuntu Server 22.04 LTS (64-bit) |
| 硬件配置 | CPU 支持 VT-x/AMD-V；内存 ≥ 8GB；硬盘 ≥ 50GB |
| ISO 镜像 | Ubuntu Server 22.04 LTS ISO |

## 3. 实验过程

### 步骤一：下载与安装 VirtualBox

访问 https://www.virtualbox.org/ 下载 Windows 版本安装包，保持默认选项完成安装后**重启电脑**。

### 步骤二：下载 Ubuntu Server ISO 镜像

访问 https://ubuntu.com/download/server 下载 Ubuntu Server 22.04 LTS 版本 ISO 镜像。

### 步骤三：创建第一台虚拟机（模板机）

**基本配置：**
- 名称：`ubuntu-template`
- 类型：Linux / Ubuntu (64-bit)
- 内存：2048 MB
- 硬盘：20 GB（VDI，动态分配）

**双网卡配置：**

| 适配器 | 连接方式 | 用途 |
|--------|----------|------|
| 适配器 1 | NAT | 上网和下载软件 |
| 适配器 2 | 仅主机（Host-Only） | 多机互联 |

### 步骤四：安装 Ubuntu Server

1. 启动虚拟机，选择 **"Try or Install Ubuntu Server"**
2. 选择语言和键盘布局
3. 网络配置：保持默认 DHCP
4. 存储配置：选择 **"Use an entire disk"**
5. 设置用户名和密码
6. **务必勾选 "Install OpenSSH server"**
7. 等待安装完成后重启

### 步骤五：配置静态 IP 地址

```bash
sudo nano /etc/netplan/50-cloud-init.yaml
```

```yaml
network:
  version: 2
  renderer: networkd
  ethernets:
    enp0s3:              # NAT 网卡
      dhcp4: yes
    enp0s8:              # 仅主机网卡
      dhcp4: no
      addresses:
        - 192.168.56.101/24
      nameservers:
        addresses: [8.8.8.8, 114.114.114.114]
```

```bash
sudo netplan apply
ip addr    # 验证配置
```

### 步骤六：配置主机名与 hosts 解析

```bash
sudo hostnamectl set-hostname template
sudo nano /etc/hosts
```

```
192.168.56.101 template
192.168.56.102 node1
192.168.56.103 node2
192.168.56.104 node3
```

### 步骤七：克隆虚拟机

1. 关闭模板机：`sudo shutdown now`
2. 在 VirtualBox 中右键 `ubuntu-template` → "克隆"
3. 选择 **"完全克隆"**
4. 分别克隆出 `node1`、`node2`、`node3`

### 步骤八：修改克隆机的主机名和 IP

每台克隆机分别执行：

```bash
# node1 为例
sudo hostnamectl set-hostname node1
sudo nano /etc/netplan/50-cloud-init.yaml
# 修改 addresses 为 192.168.56.102/24
sudo netplan apply
```

### 步骤九：验证多机环境

```bash
ping -c 3 8.8.8.8           # 外网测试
ping -c 3 192.168.56.1       # 宿主机测试
ping -c 3 node2              # 节点间测试
ping -c 3 node3
```

## 4. 实验结果

### 虚拟机创建结果

| 虚拟机名称 | 角色 | 仅主机网卡 IP | 状态 |
|------------|------|---------------|------|
| ubuntu-template | 模板机 | 192.168.56.101/24 | 已关闭（模板） |
| node1 | 节点 1 | 192.168.56.102/24 | 运行中 |
| node2 | 节点 2 | 192.168.56.103/24 | 运行中 |
| node3 | 节点 3 | 192.168.56.104/24 | 运行中 |

### 网络连通性测试结果

| 测试项 | 源 | 目标 | 结果 |
|--------|-----|------|------|
| 外网连通性 | node1 | 8.8.8.8 | ✅ 成功 |
| 宿主机连通性 | node1 | 192.168.56.1 | ✅ 成功 |
| 节点间连通性 | node1 | node2 | ✅ 成功 |
| 节点间连通性 | node1 | node3 | ✅ 成功 |

## 5. 知识总结

### 虚拟化技术核心概念

| 概念 | 说明 |
|------|------|
| **虚拟化技术** | 一台物理计算机上同时运行多个独立的操作系统 |
| **宿主机** | 运行虚拟机软件的物理计算机 |
| **模板机** | 预先配置好的标准虚拟机，用于快速克隆 |
| **克隆** | 基于已有虚拟机创建副本，分"链接克隆"和"完全克隆" |

### 虚拟机网络模式

| 网络模式 | 特点 | 典型用途 |
|----------|------|----------|
| **NAT** | 通过宿主机上网，外部不可直达虚拟机 | 日常上网、安装软件 |
| **桥接** | 虚拟机直接接入宿主机所在局域网 | 需要被其他设备直接访问 |
| **仅主机** | 宿主机与虚拟机形成隔离私网 | 搭建内网互通实验环境 |

### 最终环境拓扑

```
            宿主机 (Windows) - 192.168.56.1 (Host-Only)
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   node1               node2              node3
   192.168.56.102      192.168.56.103     192.168.56.104
```

## 6. 常见问题

| 问题现象 | 原因 | 解决方法 |
|----------|------|----------|
| VT-x/AMD-V 未启用 | BIOS 中虚拟化关闭 | 进 BIOS 开启 Virtualization Technology |
| 虚拟机无法上网 | NAT 网卡配置错误 | 检查 Netplan 中 `dhcp4: yes` |
| 虚拟机之间 ping 不通 | IP 不在同一网段 | 检查 enp0s8 IP 是否在 192.168.56.x/24 |
| 克隆后网络异常 | MAC 地址冲突 | VirtualBox 设置中重新生成 MAC 地址 |

## 7. 心得体会

通过本次实验，深入理解了虚拟化技术的核心价值。VirtualBox 作为开源虚拟化软件，让单台物理机能搭建完整的多机实验环境。双网卡方案（NAT + Host-Only）巧妙解决了上网通信与内网隔离的矛盾。克隆技术体现了 "一次配置，多次复用" 的高效性，这也是云计算镜像技术的核心思想。
