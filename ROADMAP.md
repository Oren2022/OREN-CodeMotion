# Development Roadmap / 开发路线图

> This roadmap reflects planned work. Items are not promises of delivery dates.
> 本路线图反映计划中的工作，不构成交付时间承诺。

## v1.0 — Released / 已发布

- URDF parsing with structured diagnostics（带结构化诊断的 URDF 解析）
- Kinematic visualization + Rapier rigid-body dynamics（运动学可视化 + Rapier 刚体动力学）
- OREN Script + isolated Python 3.12 control（OREN Script + 隔离 Python 控制）
- Multi-robot coexistence（多机器人共存）
- Self-contained ZIP project format（自包含 ZIP 项目格式）
- Electron desktop + browser builds（桌面 + 浏览器版本）
- Linux deb installer（Linux deb 安装包）

## Next / 下一步

- [ ] Hardware adapter layer: ROS 2 / Modbus / vendor SDK, separated from the simulation interface
       硬件适配层：ROS 2 / Modbus / 厂商 SDK，与仿真接口分离
- [ ] Richer Python control API: velocity / torque control, sensor reading, trajectory planning
       更完整的 Python 控制 API：速度 / 力矩控制、传感器读取、轨迹规划
- [ ] Mesh material and texture restoration; full `package://` mapping
       Mesh 材质与纹理还原；完整 `package://` 映射
- [ ] Inverse kinematics, motion planning, collision-visualization
       逆运动学、运动规划、碰撞可视化
- [ ] Multi-program editing UI with breakpoints
       多程序编辑界面与断点调试
- [ ] Windows / macOS official installers via CI
       Windows / macOS 官方安装包 CI

## Under consideration / 评估中

- Hardware-in-the-loop testing workflow
  硬件在环测试流程
- Plugin / extension interface
  插件 / 扩展接口
