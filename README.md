# Agent 工程实践

> 生产级 Agent 服务的架构设计与工程方法论 —— 以真实生产落地经验为素材，按 Agent 完整生命周期整理的架构设计指南。

**[在线阅读](https://lsSuperman.github.io/agent-engineering/)** · [从总纲开始](https://lsSuperman.github.io/agent-engineering/arch/00-lifecycle-blueprint) · [发布清单](docs/publishing-checklist.md)

## 这是什么

一个纯静态文档站（VitePress），内容聚焦「从 Demo 到生产」的架构维度：请求接入、编排配置、执行管线、工具沙箱、人机协同、可靠性、交付一致性、观测、治理。

所有文章以**通用化架构语言**写作：不绑定任何具体产品或框架（两层脱敏门禁强制保证），只讲可迁移的设计决策、备选方案对比与生产教训。

## 内容导航

| 栏目 | 内容 | 状态 |
| --- | --- | --- |
| [arch/](docs/arch/00-lifecycle-blueprint.md) | 《生产级 Agent 建设手册》11 章：00 总纲 + 01 接入 → 10 演进路线图，每章含决策点 / 落地清单 / 验收标准 / 常见坑 | ✅ 已发布 |
| [cases/](docs/cases/index.md) | 实战案例复盘 | 🚧 筹备中 |
| [research/](docs/research/index.md) | 行业产品与框架调研（唯一允许出现第三方产品名的栏目） | 🚧 筹备中 |
| [pitfalls/](docs/pitfalls/index.md) | 生产事故根因分析 | 🚧 筹备中 |

**建议读法**：首读按推荐建设顺序 00 → 01 → 02 → 03 → 04 → 08 → 09 → 10（横切章 05/06/07 在阶段 2-3 精读）；查阅时用 [第 10 章总索引](docs/arch/10-roadmap.md)回跳。

## 本地开发

环境要求：Node 22+、pnpm。

```bash
pnpm install          # 安装依赖
pnpm docs:dev         # 本地开发（http://localhost:5173/agent-engineering/）
pnpm docs:build       # 构建到 docs/.vitepress/dist
pnpm docs:preview     # 预览构建产物
```

## 质量门禁

| 命令 | 作用 |
| --- | --- |
| `pnpm lint:sensitive` | **脱敏硬门禁**：扫描 `docs/` 全部 Markdown，命中禁词即非零退出 |
| `pnpm check:mermaid` | 逐块渲染全部 Mermaid 图，任一渲染失败即非零退出（首次运行经 npx 拉取 mermaid-cli，需本机有 Chrome） |

脱敏词表分两层：

- **PRODUCT 层**（`scripts/lint-sensitive.mjs` 内置，随仓库发布）：具体 SDK / 框架 / 中间件产品名，除 `docs/research/` 外全部禁止。
- **LOCAL 层**（`scripts/sensitive-terms.local.json`，**已 gitignore，不入库**）：内部品牌 / 人名 / 内部标识符，本机存在即生效，CI 自动跳过。新增内部禁词编辑该文件的 `internal` 数组。

发布前完整自查见 [发布清单](docs/publishing-checklist.md)，包括 frontmatter 规范（`title / date / tags / series / chapter / order`）与首页路线图、侧栏的联动更新。

## 部署

推送到 `main` 后由 GitHub Actions 自动执行：敏感词门禁 → 构建 → 发布到 GitHub Pages（base 为 `/agent-engineering/`）。工作流见 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)。

## 目录结构

```
docs/
├── .vitepress/config.mts   # 站点配置（teek 主题 + mermaid；站点级字段需在导出处显式补齐）
├── arch/                   # 《生产级 Agent 建设手册》11 章
├── cases/ research/ pitfalls/  # 筹备中栏目
├── publishing-checklist.md # 发布清单（脱敏 + 内容质量 + 流程）
└── index.md                # 首页（hero / features / 路线图表）
scripts/
├── lint-sensitive.mjs      # 脱敏门禁（PRODUCT 层内置 + LOCAL 层外置）
├── check-mermaid.mjs       # Mermaid 渲染校验
└── sensitive-terms.local.json  # 本地内部禁词（不入库）
```
