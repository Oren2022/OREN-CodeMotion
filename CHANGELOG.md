# Changelog / 更新记录

All notable changes to OREN CodeMotion are documented here.
OREN CodeMotion 的重要变更记录于此。

## [1.0.0] — 2026-12-06

First public release（首个公开发布版本）。

### Added / 新增

- URDF single-file / folder / ZIP import with mesh resources
  URDF 单文件 / 文件夹 / ZIP 导入（含 mesh 资源）
- OREN Script control (lightweight, on UI thread)
  OREN Script 控制（轻量、主线程）
- Python 3.12 control in isolated Pyodide WASM + Web Worker
  隔离 Pyodide WASM + Web Worker 中的 Python 3.12 控制
- Kinematic visualization and Rapier rigid-body dynamics modes
  运动学可视化与 Rapier 刚体动力学模式
- Multi-robot coexistence with independent physics worlds
  多机器人共存（独立物理世界）
- Self-contained ZIP project save/restore
  自包含 ZIP 项目保存 / 恢复
- Electron desktop app with secure IPC bridge + browser build
  带安全 IPC 桥接的 Electron 桌面端 + 浏览器版本
- Structured diagnostics for malformed models
  针对畸形模型的结构化诊断

### Fixed (R1) / 修复

- Physics closed loop: rigid-body poses now drive the 3D view in dynamic mode
  物理闭环：动力学模式下由刚体位姿驱动三维视图
- Transform tree, full inertia tensor (ixy/ixz/iyz), collision from `<collision>`, fixed-base handling
  变换树、完整惯性张量、从 `<collision>` 建碰撞体、固定基座处理
- Joint type constraints (fixed/revolute/continuous/prismatic), unified fixed-step clock
  关节类型约束、统一固定步长时钟
- `read()` returns real simulation state snapshot instead of a constant
  `read()` 返回真实仿真状态快照而非固定值
- Resource path safety and directory allowlist for desktop file APIs
  资源路径安全与桌面文件 API 目录白名单

### Verified / 已验证

- 95 tests / 17 files passing
  95 个测试 / 17 个文件全部通过
- TypeScript check + Vite production build passing
  TypeScript 检查 + Vite 生产构建通过
- Linux deb installer built
  Linux deb 安装包构建成功
