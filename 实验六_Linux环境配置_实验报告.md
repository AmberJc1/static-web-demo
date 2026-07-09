# 实验六 Linux环境配置 — 实验报告

> **说明**：请将文件名改为 `实验六_你的姓名_学号.md`，并将截图保存到 `./images/exp6/` 目录下，按下方占位符替换对应图片路径。

---

## 1、实验目的

本次实验旨在在 Ubuntu Server 虚拟机中熟练使用 Linux 命令行进行系统基础操作，了解并简单管理常用系统配置文件（如 `/etc/passwd`、`/etc/group`、`/etc/profile` 等）和用户配置文件（如 `~/.bashrc`、`~/.profile` 等），掌握环境变量的查看、设置与管理方法，为后续远程登录、软件部署等实验打下 Linux 操作基础。

## 2、实验环境

- **操作系统（宿主机）**：Windows 10/11
- **Linux 环境**：WSL2（Windows Subsystem for Linux 2）
- **Linux 发行版**：Ubuntu 26.04 LTS（Codename: resolute）
- **内核版本**：Linux 6.6.87.2-microsoft-standard-WSL2
- **架构**：x86_64
- **当前用户**：amber
- **主机名**：jxy
- **网络 IP**：172.28.120.209（eth0）

## 3、实验过程（图文并茂）

### 步骤一：登录虚拟机并查看系统信息

打开 WSL2 终端，输入用户名和密码登录 Ubuntu 系统。登录成功后，依次执行以下命令查看当前用户和系统信息：

```bash
whoami
uname -a
lsb_release -a
hostname
pwd
```

各命令输出结果如下：

| 命令 | 输出结果 | 说明 |
| :--- | :------- | :--- |
| `whoami` | `amber` | 当前登录用户为 amber |
| `uname -a` | `Linux jxy 6.6.87.2-microsoft-standard-WSL2 ... x86_64 GNU/Linux` | 内核为 WSL2 专用内核，主机名为 jxy |
| `lsb_release -a` | Ubuntu 26.04 LTS（Codename: resolute） | 发行版为 Ubuntu 26.04 长期支持版 |
| `hostname` | `jxy` | 系统主机名 |
| `pwd` | `/mnt/c/Users/10406` | 当前位于 Windows 用户目录的 WSL 挂载路径 |

![系统信息查看](./images/exp6/step1_system_info.png)
*图1：登录后执行系统信息查看命令的结果*

### 步骤二：文件与目录的基本操作

切换到主目录，创建测试目录和文件，练习复制、移动、删除等基本操作：

```bash
cd ~
mkdir test_dir
touch test.txt
cp test.txt test_copy.txt
mv test.txt /tmp/
rm -f test.txt
ls -lh
```

操作结果说明：

| 操作 | 命令 | 结果 |
| :--- | :--- | :--- |
| 切换主目录 | `cd ~` | 从 `/mnt/c/Users/10406` 切换到 `/home/amber` |
| 创建目录 | `mkdir test_dir` | 成功创建 `test_dir` 目录 |
| 创建文件 | `touch test.txt` | 成功创建空文件 `test.txt` |
| 复制文件 | `cp test.txt test_copy.txt` | 生成副本 `test_copy.txt` |
| 移动文件 | `mv test.txt /tmp/` | 原文件移至 `/tmp/` 目录 |
| 删除文件 | `rm -f test.txt` | 当前目录已无 `test.txt`（已移走） |
| 查看结果 | `ls -lh` | 剩余 `test_copy.txt`（0 字节）和 `test_dir`（4.0K） |

最终 `ls -lh` 输出：

```
-rw-r--r-- 1 amber amber    0 Jul  8 19:07 test_copy.txt
drwxr-xr-x 2 amber amber 4.0K Jul  8 19:07 test_dir
```

![文件目录操作](./images/exp6/step2_file_ops.png)
*图2：文件与目录基本操作演示*

### 步骤三：查看系统资源状态

使用以下命令查看内存、磁盘、进程占用和目录大小：

```bash
free -h
df -h
top
du -sh *
```

各命令输出结果如下：

**内存使用情况（`free -h`）：**

| 类型 | 总量 | 已用 | 可用 |
| :--- | :--- | :--- | :--- |
| 内存（Mem） | 6.6 GiB | 627 MiB | 6.0 GiB |
| 交换分区（Swap） | 2.0 GiB | 0 B | 2.0 GiB |

**磁盘使用情况（`df -h`）：**

| 挂载点 | 容量 | 已用 | 可用 | 使用率 |
| :--- | :--- | :--- | :--- | :--- |
| `/`（根分区） | 1007G | 1.3G | 955G | 1% |
| `/mnt/c`（Windows C 盘） | 201G | 184G | 17G | 92% |
| `/mnt/e` | 98G | 39G | 59G | 40% |

**进程状态（`top`）：** 系统运行 16 分钟，负载极低（0.03），CPU 空闲率 99.9%，共 24 个进程，其中 23 个处于 sleeping 状态。

**目录大小（`du -sh *`）：** `test_copy.txt` 为 0，`test_dir` 为 4.0K。

![系统资源查看](./images/exp6/step3_resources.png)
*图3：内存、磁盘、进程及目录大小查看结果*

### 步骤四：查看用户与组配置文件

查看 Linux 用户和组的核心配置文件：

```bash
cat /etc/passwd
sudo cat /etc/shadow
cat /etc/group
id
```

各命令输出结果说明：

**`/etc/passwd`（用户账户信息）：**

当前用户 `amber` 的记录为：

```
amber:x:1000:1000::/home/amber:/bin/bash
```

格式为：`用户名:密码占位符:UID:GID:用户描述:主目录:登录Shell`

**`/etc/shadow`（加密密码信息，需 sudo 权限）：**

`amber` 用户的密码以加密哈希形式存储（`$6$...` 开头），普通用户无法直接读取该文件。

**`/etc/group`（用户组信息）：**

`amber` 用户所属的主要组包括：

| 组名 | GID | 说明 |
| :--- | :-- | :--- |
| `amber` | 1000 | 主组 |
| `adm` | 4 | 系统管理日志访问 |
| `sudo` | 27 | 管理员权限组 |
| `plugdev` | 46 | 可插拔设备管理 |
| `users` | 100 | 普通用户组 |

**`id`（当前用户 ID 信息）：**

```
uid=1000(amber) gid=1000(amber) groups=1000(amber),4(adm),24(cdrom),27(sudo),30(dip),46(plugdev),100(users)
```

说明当前用户 `amber` 的 UID 为 1000，主组 GID 为 1000，并同时属于 `sudo` 等多个附加组，具备 sudo 提权能力。

![用户组配置文件](./images/exp6/step4_passwd_group.png)
*图4：/etc/passwd、/etc/shadow、/etc/group 及 id 命令输出*

### 步骤五：创建和管理用户

以管理员身份创建测试用户，赋予 sudo 权限，切换验证，最后删除用户：

```bash
sudo adduser testuser
sudo usermod -aG sudo testuser
groups testuser
su - testuser
whoami
exit
sudo deluser --remove-home testuser
```

操作结果说明：

| 操作 | 命令 | 结果 |
| :--- | :--- | :--- |
| 创建用户 | `sudo adduser testuser` | 成功创建，密码设置完成 |
| 赋予 sudo 权限 | `sudo usermod -aG sudo testuser` | 用户加入 sudo 组 |
| 查看所属组 | `groups testuser` | `testuser : testuser sudo users` |
| 切换用户 | `su - testuser` | 提示符变为 `testuser@jxy:~$` |
| 删除用户 | `sudo deluser --remove-home testuser` | 删除用户及主目录 |

> **注意**：Ubuntu 中 `deluser -r` 会报错 `Option r is ambiguous`，应使用完整参数 `--remove-home` 或 `--remove-all-files`。

![创建与管理用户](./images/exp6/step5_adduser.png)
*图5：创建 testuser、加入 sudo 组、切换用户及删除用户*

### 步骤六：文件权限管理

创建测试文件，练习数字法、符号法修改权限，以及修改所有者和所属组：

```bash
touch test.txt
chmod 755 test.txt
ls -l test.txt
chmod u+x test.txt
chmod g-w test.txt
sudo chown root:root test.txt
sudo chgrp www-data test.txt
ls -l test.txt
```

操作结果说明：

| 操作 | 命令 | 结果 |
| :--- | :--- | :--- |
| 数字法设权限 | `chmod 755 test.txt` | 权限变为 `rwxr-xr-x` |
| 查看权限 | `ls -l test.txt` | `-rwxr-xr-x 1 testuser testuser 0 Jul 8 22:33 test.txt` |
| 符号法加权限 | `chmod u+x test.txt` | 所有者增加执行权限（已有，无变化） |
| 符号法减权限 | `chmod g-w test.txt` | 组去掉写权限（原本无写权限，无变化） |
| 修改所有者 | `sudo chown root:root test.txt` | 所有者改为 root |
| 修改所属组 | `sudo chgrp www-data test.txt` | 所属组改为 www-data |

权限数字对照：`7=rwx`，`5=r-x`，因此 `755` 表示所有者读写执行、组和其他人读执行。

![文件权限修改](./images/exp6/step6_chmod.png)
*图6：使用 chmod、chown、chgrp 修改文件权限与归属*

### 步骤七：查看环境变量

查看当前 Shell 环境变量，重点关注 `PATH`、`HOME` 等：

```bash
env
echo $PATH
echo $HOME
```

各命令输出结果说明：

| 变量 | 值 | 说明 |
| :--- | :--- | :--- |
| `USER` / `LOGNAME` | `amber` | 当前登录用户名 |
| `HOME` | `/home/amber` | 用户主目录 |
| `SHELL` | `/bin/bash` | 默认 Shell 为 bash |
| `WSL_DISTRO_NAME` | `Ubuntu` | 运行在 WSL Ubuntu 环境 |
| `PWD` | `/home/amber` | 当前工作目录 |
| `LANG` | `C.UTF-8` | 系统语言编码 |

**`PATH` 变量特点：** 包含 Linux 标准路径（如 `/usr/local/bin`、`/usr/bin`）以及 Windows 挂载路径（如 `/mnt/e/...`），其中集成了 Node.js、Git、Python、VS Code 等开发工具的可执行文件目录，体现了 WSL 跨平台开发环境的特点。

![查看环境变量](./images/exp6/step7_env.png)
*图7：env 及 PATH、HOME 环境变量查看结果*

### 步骤八：临时设置环境变量

使用 `export` 临时创建环境变量并修改 PATH，仅在当前终端会话中生效：

```bash
export PATH=$PATH:/home/dev/mybin
export MY_VAR="Hello World"
echo $MY_VAR
```

操作结果说明：

| 操作 | 命令 | 结果 |
| :--- | :--- | :--- |
| 扩展 PATH | `export PATH=$PATH:/home/dev/mybin` | 将 `/home/dev/mybin` 追加到 PATH 末尾 |
| 创建变量 | `export MY_VAR="Hello World"` | 临时变量创建成功 |
| 验证变量 | `echo $MY_VAR` | 输出 `Hello World` |

> **说明**：通过 `export` 设置的变量仅在当前终端有效，关闭终端后将失效。如需永久生效，需写入 `~/.bashrc` 等配置文件。

![临时环境变量](./images/exp6/step8_export.png)
*图8：临时设置 MY_VAR 和 PATH*

### 步骤九：永久设置环境变量（用户级）

编辑 `~/.bashrc`，在文件末尾添加自定义变量、PATH 和别名，保存后验证：

```bash
nano ~/.bashrc
source ~/.bashrc
tail -5 ~/.bashrc
echo $MY_CUSTOM_VAR
ll
```

在 `~/.bashrc` 末尾添加的内容：

```bash
export PATH=$PATH:/home/dev/mybin
export MY_CUSTOM_VAR="自定义变量"
alias ll='ls -alF'
```

使用 `tail -5 ~/.bashrc` 验证文件末尾内容：

```
fi
export PATH=$PATH:/home/dev/mybin
export MY_CUSTOM_VAR="自定义变量"
alias ll='ls -alF'
```

说明：`~/.bashrc` 在每次打开新终端时自动加载，通过 `source ~/.bashrc` 可在当前终端立即生效，无需重启。

![编辑bashrc](./images/exp6/step9_bashrc.png)
*图9：~/.bashrc 末尾配置内容及验证*

### 步骤十：永久设置环境变量（系统级）

使用 `/etc/profile.d/` 目录创建全局环境变量脚本（推荐方式）：

```bash
sudo nano /etc/profile.d/myenv.sh
source /etc/profile.d/myenv.sh
echo $MY_GLOBAL_VAR
```

在 `/etc/profile.d/myenv.sh` 中添加内容：

```bash
export MY_GLOBAL_VAR="全局变量"
```

操作结果说明：

| 操作 | 命令 | 结果 |
| :--- | :--- | :--- |
| 创建全局配置 | `sudo nano /etc/profile.d/myenv.sh` | 需输入 sudo 密码后编辑文件 |
| 立即生效 | `source /etc/profile.d/myenv.sh` | 当前终端加载全局变量 |
| 验证变量 | `echo $MY_GLOBAL_VAR` | 输出 `全局变量` |

说明：`/etc/profile.d/` 目录下的 `.sh` 脚本会在所有用户登录时自动加载，适合统一管理全局环境变量，比直接修改 `/etc/profile` 更模块化、更易维护。

![系统级环境变量](./images/exp6/step10_profile_d.png)
*图10：通过 /etc/profile.d/myenv.sh 设置并验证全局变量*

## 4、实验结果

本次实验在 WSL2 Ubuntu 26.04 环境中，成功完成了 Linux 命令行基础操作、用户管理、文件权限配置和环境变量设置，主要验证结果如下：

| 测试项           | 操作/命令                          | 预期结果           | 实际结果   |
| :--------------- | :--------------------------------- | :----------------- | :--------- |
| 系统信息查看     | `whoami`、`uname -a`               | 显示用户和系统信息 | ✅ 成功    |
| 文件目录操作     | `mkdir`、`touch`、`cp`、`mv`、`rm` | 文件创建/复制/移动 | ✅ 成功    |
| 系统资源查看     | `free -h`、`df -h`、`top`          | 显示内存/磁盘/进程 | ✅ 成功    |
| 用户配置文件     | `cat /etc/passwd`、`id`            | 显示用户与组信息   | ✅ 成功    |
| 用户创建         | `sudo adduser testuser`            | 新用户创建成功     | ✅ 成功    |
| sudo 权限赋予    | `sudo usermod -aG sudo testuser`   | 用户加入 sudo 组   | ✅ 成功    |
| 用户切换         | `su - testuser`                    | 成功切换用户       | ✅ 成功    |
| 文件权限修改     | `chmod 755 test.txt`               | 权限变为 rwxr-xr-x  | ✅ 成功    |
| 所有者/组修改    | `chown`、`chgrp`                   | 所有者和组变更     | ✅ 成功    |
| 临时环境变量     | `export MY_VAR="Hello World"`      | 变量可读取         | ✅ 成功    |
| 用户级永久变量   | 编辑 `~/.bashrc` + `source`        | 配置持久生效       | ✅ 成功    |
| 系统级永久变量   | `/etc/profile.d/myenv.sh`          | 输出 `全局变量`    | ✅ 成功    |

## 5、知识总结

### 5.1 常用 Linux 命令

| 命令            | 作用                     | 示例                    |
| :-------------- | :----------------------- | :---------------------- |
| `whoami`        | 查看当前用户             | `whoami`                |
| `ls -lh`        | 列出文件（详细信息）     | `ls -lh /etc`           |
| `chmod`         | 修改文件权限             | `chmod 755 file.txt`    |
| `chown`         | 修改文件所有者           | `sudo chown user:group file` |
| `adduser`       | 创建新用户               | `sudo adduser testuser` |
| `export`        | 设置环境变量             | `export VAR="value"`    |
| `source`        | 重新加载配置文件         | `source ~/.bashrc`      |

### 5.2 核心配置文件对比

| 配置文件              | 作用               | 作用范围 | 加载时机           |
| :-------------------- | :----------------- | :------- | :----------------- |
| `/etc/passwd`         | 用户账户信息       | 全系统   | 系统读取           |
| `/etc/group`          | 用户组信息         | 全系统   | 系统读取           |
| `/etc/profile`        | 系统全局环境变量   | 所有用户 | 用户登录时         |
| `/etc/profile.d/*.sh` | 模块化全局变量脚本 | 所有用户 | 用户登录时         |
| `/etc/environment`    | 系统级环境变量     | 所有用户 | 系统启动/需重启    |
| `~/.bashrc`           | 用户别名与变量     | 当前用户 | 每次打开新终端     |
| `~/.profile`          | 用户登录环境       | 当前用户 | 用户登录时         |

### 5.3 文件权限数字对照

| 数字 | 权限 | 含义       |
| :--- | :--- | :--------- |
| 7    | rwx  | 读+写+执行 |
| 6    | rw-  | 读+写      |
| 5    | r-x  | 读+执行    |
| 4    | r--  | 只读       |
| 0    | ---  | 无权限     |

`chmod 755` 表示：所有者 rwx（7），组 r-x（5），其他人 r-x（5）。

### 5.4 环境变量生效方式

| 设置方式                        | 生效范围 | 是否持久 | 立即生效方法              |
| :------------------------------ | :------- | :------- | :------------------------ |
| `export VAR=value`（当前终端）  | 当前会话 | 否       | 无需额外操作              |
| 写入 `~/.bashrc`                | 当前用户 | 是       | `source ~/.bashrc`        |
| 写入 `/etc/profile.d/*.sh`      | 所有用户 | 是       | `source /etc/profile.d/xxx.sh` |
| 写入 `/etc/environment`         | 所有用户 | 是       | 需重新登录或重启          |

## 6、出现问题

| 问题现象                       | 原因分析                     | 解决方法                               |
| :----------------------------- | :--------------------------- | :------------------------------------- |
| `sudo: command not found`      | 当前用户不在 sudo 组         | 使用 root 登录或将用户加入 sudo 组     |
| `Permission denied`            | 权限不足                     | 在命令前加 `sudo` 提权                 |
| 修改 `~/.bashrc` 后不生效      | 未重新加载配置               | 执行 `source ~/.bashrc`                |
| `adduser: user exists`         | 用户名已存在                 | 换用户名或先 `sudo deluser` 删除       |
| 修改 `/etc/environment` 不生效 | 该文件需重启才完全生效       | 重新登录或重启虚拟机                   |
| `deluser -r` 报错 ambiguous  | `-r` 参数含义不明确          | 改用 `sudo deluser --remove-home 用户名` |

## 7、心得体会

通过本次实验，我在 WSL2 Ubuntu 环境中初步掌握了 Linux 命令行的基本操作，理解了用户、组、权限三者之间的关系，以及环境变量在不同配置文件中的加载机制。

**技术层面**：我学会了使用 `chmod`、`chown`、`chgrp` 管理文件权限，通过 `/etc/passwd`、`/etc/group` 理解用户体系，并区分了临时变量（`export`）、用户级配置（`~/.bashrc`）和系统级配置（`/etc/profile.d/`）三种环境变量设置方式。实验中遇到的 `deluser -r` 参数报错也提醒我：Linux 命令的参数需要准确使用，遇到报错应查阅帮助文档。

**思政层面**：Linux 作为开源操作系统的代表，其内核和 Ubuntu 等发行版均遵循开源协议，全球开发者共同维护，体现了开源社区的共享与协作精神。WSL 技术让 Windows 用户也能便捷地使用 Linux 开发环境，降低了学习门槛。作为未来的软件工程师，我应当扎实掌握这些基础工具，培养严谨的操作习惯（如谨慎使用 `rm -rf`、修改系统配置前先备份），并积极关注国产操作系统（如 openEuler、统信 UOS）的发展，为软件生态建设贡献力量。

---

**截图目录结构：**

```
short_term1/
├── 实验六_Linux环境配置_实验报告.md
└── images/
    └── exp6/
        ├── step1_system_info.png   ✅
        ├── step2_file_ops.png      ✅
        ├── step3_resources.png     ✅
        ├── step4_passwd_group.png  ✅
        ├── step5_adduser.png       ✅
        ├── step6_chmod.png         ✅
        ├── step7_env.png           ✅
        ├── step8_export.png        ✅
        ├── step9_bashrc.png        ✅
        └── step10_profile_d.png    ✅
```
