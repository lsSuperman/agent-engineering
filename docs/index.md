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
    details: 按 Agent 完整生命周期组织的架构设计方法论：接入、编排、执行、工具与沙箱、人机协同、可靠性、交付、观测、治理。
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

## 架构系列路线图

旗舰系列《生产级 Agent 架构设计》按 Agent 完整生命周期组织为 11 章，已发布章节可直接点击阅读：

| 章节 | 主题 | 状态 |
| --- | --- | --- |
| [00 · 总纲](/arch/00-lifecycle-blueprint) | Agent 完整生命周期与架构蓝图 | ✅ 已发布 |
| 01 · 会话接入层 | 多租户身份、受理语义与并发护栏 | 筹备中 |
| 02 · 编排与配置层 | Agent 定义、配置正交分层与声明式治理 | 筹备中 |
| 03 · 执行层 | 单轮执行管线与可插拔中间件设计 | 筹备中 |
| 04 · 工具与沙箱体系 | 工具网关、暴露面裁剪、沙箱池与资产化供给 | 筹备中 |
| [05 · 人机协同](/arch/05-hitl-suspend-resume) | HITL 挂起与恢复全链路 | ✅ 已发布 |
| [06 · 可靠性工程](/arch/06-reliability-engineering) | 崩溃恢复、跨副本一致性与资源池治理 | ✅ 已发布 |
| [07 · 交付一致性](/arch/07-delivery-consistency) | 流式回放、权威时钟协议与证据引用 | ✅ 已发布 |
| 08 · 可观测性 | 全链路 Trace 体系与审计 | 筹备中 |
| 09 · 治理与安全 | 配额预算、出站门禁与证据溯源 | 筹备中 |
| 10 · 演进路线图 | 从 MVP 到生产级的分阶段建设路径 | 筹备中 |

## 关于本站

本站文章均以**通用化架构语言**写作：不绑定任何具体产品或框架，聚焦可迁移的设计决策、备选方案对比与生产教训。写作规范见[发布清单](/publishing-checklist.md)。
