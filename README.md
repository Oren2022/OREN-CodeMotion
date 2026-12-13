<div align="center">

# OREN CodeMotion

**Professional Robot Simulation, Testing & Debugging Platform**
专业机器人仿真、测试与调试平台

> BEYOND WHAT WAS

[![Status](https://img.shields.io/badge/status-v1.0%20released-blue.svg)](../../)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)](../../)
[![License](https://img.shields.io/badge/license-All%20rights%20reserved-red.svg)](COPYRIGHT.md)

**English** · [中文](#中文介绍)

</div>

---

## What is CodeMotion?

**OREN CodeMotion** is a desktop application for robot developers to **import real robot models, drive them with code, and simulate their motion in 3D** — all in one workspace.

It is a working piece of software, not a static mockup or a pre-baked animation. The robot's movement is produced by your program logic flowing through a unified control interface into a physics engine.

### The problem it solves

Robot development usually scatters across disconnected tools: a URDF viewer here, a physics simulator there, a code editor somewhere else. CodeMotion brings the three core steps into a single environment:

1. **Load** a real URDF robot (links, joints, inertials, meshes)
2. **Control** it with code (a lightweight scripting language or real Python)
3. **See** the result in a 3D scene backed by kinematics or rigid-body physics

### Who it is for

- Robot developers and integrators who want to validate URDF models quickly
- Educators and students learning robot kinematics and control
- Teams who need a lightweight local tool before moving to ROS 2 or hardware

---

## Features (verified in v1.0)

| Capability | Details |
|---|---|
| **URDF import** | Single file / folder / ZIP with mesh resources. Supports link, joint, parent-child, origin (xyz + rpy), axis, limit, inertial, visual, collision, material |
| **Joint types** | `fixed`, `revolute`, `continuous`, `prismatic`. `floating` / `planar` produce explicit errors rather than silent downgrades |
| **Mesh geometry** | box / cylinder / sphere restored directly; STL / OBJ / DAE via model folder or ZIP |
| **Two control languages** | **OREN Script** (lightweight, on UI thread) and **Python 3.12** running for real in an isolated Pyodide WASM + Web Worker sandbox |
| **Safe Python execution** | Whitelisted bridge (`robot.joint(i).move_to(v)`, `wait(s)`, `read()`), 30-second forced timeout, instant stop, real Python traceback surfaced |
| **Dual simulation modes** | Kinematic visualization (when mass/inertia data is missing) and rigid-body dynamics powered by Rapier (when inertials are present) |
| **Honest diagnostics** | Structured errors for malformed XML, duplicate links, missing joints, multiple parents, inverted limits, missing meshes, and more — no fake physics for models lacking parameters |
| **Multi-robot** | Multiple robots coexist with independent physics worlds and addressing |
| **Project persistence** | Self-contained ZIP project format (project.json + binary assets), no absolute-path dependency |
| **Desktop + browser** | Electron desktop app with a secure IPC bridge, plus a browser build using the File API |

### Verified quality

- `npm test`: **95 tests across 17 files, all passing** (URDF parsing, resource safety, physics with real Rapier WASM, Python bridge, project round-trip, stability, diagnostics)
- TypeScript type check and Vite production build: passing
- End-to-end browser check: example robot rendered in dynamic mode (5 rigid bodies / 4 joints) with diagnostics shown truthfully

See [CHANGELOG](CHANGELOG.md) for release notes.

---

## Screenshot

![OREN CodeMotion interface](assets/oren-codemotion-ui.png)

*The example robot "OREN Industrial Arm" loaded in dynamic mode. The diagnostics panel honestly reports missing `<collision>` geometry on example links.*

---

## Demo

A live interactive demo is available — no sign-in required. Open it in any browser:

**[Launch the live demo (GitHub Pages)](https://oren2022.github.io/OREN-CodeMotion/)**

This is the stable, long-term link hosted on GitHub Pages. An alternative mirror is also available: [WorkBuddy demo](https://af0665cfd2994ca09.app.workbuddy.host/?sharecode=ZT22CMGIRA) (keep the full URL including `?sharecode=...`, or it shows an "incomplete link" page).

The demo loads the example "OREN Industrial Arm" for you to inspect joints and drive motion in 3D.

---

## Getting started

The full source code is maintained in the private repository. This public repository is for product showcase, documentation and examples.

To run the desktop application, use the official installer or build from the private source tree. The example scripts below can be pasted into the in-app editor.

### Example: sweep three joints

```python
# OREN Script / Python — angles in degrees
robot.joint(1).move_to(35)
robot.joint(2).move_to(-45)
wait(0.5)
robot.joint(3).move_to(60)
robot.joint(1).move_to(0)
robot.joint(2).move_to(0)
robot.joint(3).move_to(0)
```

More examples: [examples/](examples/)

---

## Development status

| Area | Status |
|---|---|
| URDF parsing & diagnostics | Implemented & tested |
| Kinematics + Rapier dynamics | Implemented & tested |
| OREN Script control | Implemented & tested |
| Python isolated runtime | Implemented & tested (restricted API subset) |
| Project save/restore (ZIP) | Implemented & tested |
| Desktop (Electron) & browser builds | Implemented; Linux deb built in v1.0 |
| Windows / macOS installers | Build configs ready; produced on matching OS |

### Known limitations (v1.0)

- Mesh collision uses box/sphere/cylinder proxies; triangle-mesh collision is not supported
- `floating` / `planar` joints are explicitly unsupported
- Python bridge exposes only `move_to` / `wait` / `read`; no third-party scientific libraries bound to control
- Mesh textures/materials are not restored (geometry only)
- One active program at a time in the UI (multi-program storage is supported)

---

## Roadmap

See [ROADMAP.md](ROADMAP.md). Highlights: hardware adapter layer (ROS 2 / Modbus / vendor SDK), richer Python control API, mesh material/texture restoration, inverse kinematics & motion planning, multi-program debugging, and Windows/macOS CI.

---

## Contact

For product inquiries, partnership, or support:

**OREN official email: oren.robo@163.com**

Please do not send private or sensitive information to this address.

---

## Legal

Copyright © 2026 OREN. All rights reserved.

This repository is provided for **informational and showcase purposes only**. No source code license is granted here. See [COPYRIGHT.md](COPYRIGHT.md) for the full notice and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for third-party components.

---

<a name="中文介绍"></a>

## 中文介绍

### OREN CodeMotion 是什么

**OREN CodeMotion** 是一款面向机器人开发者的桌面应用，用于**导入真实机器人模型、用代码驱动机器人、并在三维场景中仿真其运动**，三者在同一工作区内完成。

它是可运行的软件，不是静态界面或预设动画。机器人的动作由程序逻辑经统一控制接口驱动仿真引擎产生。

### 它解决什么问题

机器人开发通常分散在互不连通的工具中：一个看 URDF，一个跑物理仿真，还有一个写代码。CodeMotion 把三个核心步骤整合到一个环境：

1. **载入**真实 URDF 机器人（连杆、关节、惯性参数、网格）
2. **控制**它（轻量脚本语言或真实 Python）
3. **查看**结果（由运动学或刚体物理支撑的三维场景）

### 目标用户

- 希望快速验证 URDF 模型的机器人开发者与集成商
- 学习机器人运动学与控制的教师和学生
- 在接入 ROS 2 或真实硬件前需要轻量本地工具的团队

### 已实现功能（v1.0 已验证）

- **URDF 导入**：单文件 / 文件夹 / ZIP（含 mesh），支持连杆、关节、父子关系、origin、axis、limit、inertial、visual、collision、material
- **关节类型**：`fixed` / `revolute` / `continuous` / `prismatic`；`floating` / `planar` 明确报错，不静默降级
- **网格几何**：box / cylinder / sphere 直接还原；STL / OBJ / DAE 通过模型文件夹或 ZIP 提供
- **两种控制语言**：**OREN Script**（轻量、主线程）与在隔离的 Pyodide WASM + Web Worker 中真实运行的 **Python 3.12**
- **安全的 Python 执行**：白名单桥接（`move_to` / `wait` / `read`）、30 秒强制超时、即时停止、真实 Python traceback 回传
- **双仿真模式**：缺少质量/惯性数据时用运动学可视化；具备惯性参数时用 Rapier 刚体动力学
- **诚实诊断**：对非法 XML、重复连杆、缺失关节、多父节点、limit 倒置、mesh 缺失等给出结构化错误；缺参数的模型不伪造物理结果
- **多机器人共存**：每台机器人有独立的物理世界与寻址
- **项目持久化**：自包含 ZIP 项目格式，无绝对路径依赖
- **桌面 + 浏览器**：带安全 IPC 桥接的 Electron 桌面端，以及使用 File API 的浏览器版本

### 实测质量

- `npm test`：**17 个文件共 95 个测试全部通过**
- TypeScript 类型检查与 Vite 生产构建：通过
- 浏览器端到端：示例机器人以动力学模式渲染（5 刚体 / 4 关节），诊断如实显示

### 开发状态与已知限制

URDF 解析、运动学 + 动力学、OREN Script、Python 隔离运行时、项目保存/恢复、桌面与浏览器构建均已实现并测试。v1.0 已在 Linux 构建 deb 安装包；Windows / macOS 构建配置就绪，需在对应系统产出。

已知限制：mesh 碰撞仅用几何代理、不支持三角网格；不支持 `floating` / `planar` 关节；Python 桥接仅开放 `move_to` / `wait` / `read`；不还原 mesh 贴图材质；界面一次只编辑一个程序。

### 在线演示

已提供**无需登录的在线交互演示**，用任意浏览器打开即可：

**[打开在线演示（GitHub Pages，长期稳定）](https://oren2022.github.io/OREN-CodeMotion/)**

这是托管在 GitHub Pages 上的长期稳定地址。另有备用镜像：[WorkBuddy 演示](https://af0665cfd2994ca09.app.workbuddy.host/?sharecode=ZT22CMGIRA)（请保留完整网址中的 `?sharecode=...` 参数，缺失会显示「链接不完整」提示页）。

演示默认载入示例机器人「OREN Industrial Arm」，可查看关节并在三维场景中驱动运动。

### 联系方式

产品咨询、合作或支持：**OREN 官方邮箱 oren.robo@163.com**。请勿向该地址发送私人或敏感信息。

### 版权

Copyright © 2026 OREN. All rights reserved.

本仓库仅用于**信息展示与产品说明**，不授予任何源代码许可。完整声明见 [COPYRIGHT.md](COPYRIGHT.md)，第三方组件见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
