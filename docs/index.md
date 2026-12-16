---
layout: home

title: Agent 工程实践
titleTemplate: 生产级 Agent 服务的架构设计与工程方法论

hero:
  name: Agent 工程实践
  text: 生产级 Agent 服务的架构设计与工程方法论
  tagline: 以真实生产落地经验为素材，按 Agent 完整生命周期整理的架构设计指南 —— 从请求接入到交付收口，从崩溃恢复到治理观测。
  actions:
    - theme: brand
      text: 从总纲开始阅读
      link: /arch/00-lifecycle-blueprint
    - theme: alt
      text: 可靠性工程
      link: /arch/06-reliability-engineering

features:
  - icon: 🏗️
    title: 生产级 Agent 架构设计（旗舰系列）
    details: 按 Agent 完整生命周期组织的架构设计方法论：接入、编排、执行、工具与沙箱、人机协同、可靠性、交付、观测、治理、能力面。
    link: /arch/00-lifecycle-blueprint
    linkText: 进入系列
  - icon: 🧪
    title: 实战案例
    details: 真实工程场景的完整案例复盘（筹备中）。
  - icon: 🔍
    title: 技术调研
    details: 行业产品与框架的架构拆解与选型对照（筹备中）。
  - icon: ⚠️
    title: 踩坑经验
    details: 生产事故与疑难问题的根因分析方法论（筹备中）。
---

## 建设手册路线图

旗舰系列《生产级 Agent 建设手册》按 Agent 完整生命周期组织为 12 章，每章含「阶段位置 → 关键决策点 → 落地清单 → 验收标准 → 常见坑 → 设计思想透视」。正文区分三级证据：已实现、需要在自有负载上实测的阈值、以及以「方案态（未上线）」标出的目标形态，可作为生产级 Agent 建设的指导手册从头读到尾：

| 章节 | 主题 | 状态 |
| --- | --- | --- |
| [00 · 总纲](/arch/00-lifecycle-blueprint) | Agent 完整生命周期与架构蓝图 | ✅ 已发布 |
| [01 · 会话接入层](/arch/01-session-admission) | 身份键、并发护栏与受理语义 | ✅ 已发布 |
| [02 · 编排与配置层](/arch/02-orchestration-config) | 配置分层、声明式治理与装配校验 | ✅ 已发布 |
| [03 · 执行层](/arch/03-execution-pipeline) | 单轮执行管线与可插拔中间件 | ✅ 已发布 |
| [04 · 工具与沙箱体系](/arch/04-tools-sandbox) | 结果契约、双轨权限与池化供给 | ✅ 已发布 |
| [05 · 人机协同](/arch/05-hitl-suspend-resume) | HITL 挂起与恢复全链路 | ✅ 已发布 |
| [06 · 可靠性工程](/arch/06-reliability-engineering) | 崩溃恢复、跨副本一致性与资源池治理 | ✅ 已发布 |
| [07 · 交付一致性](/arch/07-delivery-consistency) | 流式回放、权威时钟协议与证据引用 | ✅ 已发布 |
| [08 · 可观测性](/arch/08-observability) | 全链路 Trace 的落地与取舍 | ✅ 已发布 |
| [09 · 治理与安全](/arch/09-governance-security) | 预算建档、出站治理与最小暴露面 | ✅ 已发布 |
| [10 · 演进路线图](/arch/10-roadmap) | 六个建设阶段、验收集与部署顺序判定 | ✅ 已发布 |
| [11 · 能力面](/arch/11-grounded-capability) | 有据问答、提示词体系与多模态输入 | ✅ 已发布 |

**建议读法**：首读按章节顺序（即推荐建设顺序：00 → 01 → 02 → 03 → 04 → 08 → 09 → 10，横切章 05/06/07 在阶段 2-3 精读，专题 11 可在 04 之后随时插入）；查阅时用 [10 的总索引](/arch/10-roadmap)回跳。

## 关于本站

本站文章均以**通用化架构语言**写作：不绑定任何具体产品或框架，聚焦可迁移的设计决策、备选方案对比与生产教训。写作规范见[发布清单](/publishing-checklist.md)。
