import { withMermaid } from 'vitepress-plugin-mermaid'
import { defineTeekConfig } from 'vitepress-theme-teek/config'

const REPO_BASE = '/agent-engineering/'
const REPO_URL = 'https://github.com/lsSuperman/agent-engineering'

// defineTeekConfig 只接收「themeConfig 级」字段（teek 自有项 + 默认主题项），
// 其返回值不含 base/lang/title 等站点级字段 —— 必须在导出处显式补齐。
const teek = defineTeekConfig({
  // —— 首页布局：保留 VP 标准首页（hero/features），关闭 teek Banner 首页 ——
  teekHome: false,
  vpHome: true,

  // —— 默认主题 themeConfig 项 ——
  nav: [
    { text: '首页', link: '/' },
    { text: '建设手册', link: '/arch/00-lifecycle-blueprint' }
  ],

  sidebar: {
    '/arch/': [
      {
        text: '生产级 Agent 建设手册',
        collapsed: false,
        items: [
          { text: '00 · 总纲：完整生命周期与架构蓝图', link: '/arch/00-lifecycle-blueprint' },
          { text: '01 · 会话接入层', link: '/arch/01-session-admission' },
          { text: '02 · 编排与配置层', link: '/arch/02-orchestration-config' },
          { text: '03 · 执行层', link: '/arch/03-execution-pipeline' },
          { text: '04 · 工具与沙箱体系', link: '/arch/04-tools-sandbox' },
          { text: '05 · 人机协同：挂起与恢复', link: '/arch/05-hitl-suspend-resume' },
          { text: '06 · 可靠性工程', link: '/arch/06-reliability-engineering' },
          { text: '07 · 交付一致性', link: '/arch/07-delivery-consistency' },
          { text: '08 · 可观测性', link: '/arch/08-observability' },
          { text: '09 · 治理与安全', link: '/arch/09-governance-security' },
          { text: '10 · 演进路线图', link: '/arch/10-roadmap' },
          { text: '11 · 能力面：有据问答、提示词体系与多模态输入', link: '/arch/11-grounded-capability' }
        ]
      }
    ],
    '/cases/': [{ text: '实战案例（筹备中）', items: [] }],
    '/research/': [{ text: '技术调研（筹备中）', items: [] }],
    '/pitfalls/': [{ text: '踩坑经验（筹备中）', items: [] }]
  },

  search: {
    provider: 'local',
    options: {
      translations: {
        button: { buttonText: '搜索文章', buttonAriaLabel: '搜索文章' },
        modal: {
          noResultsText: '没有找到结果',
          resetButtonTitle: '清空条件',
          footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
        }
      }
    }
  },

  socialLinks: [{ icon: 'github', link: REPO_URL }],

  editLink: {
    pattern: `${REPO_URL}/edit/main/docs/:path`,
    text: '在 GitHub 上编辑此页'
  },

  outline: { level: [2, 3], label: '本页目录' },
  docFooter: { prev: '上一篇', next: '下一篇' },
  lastUpdatedText: '最后更新',
  returnToTopLabel: '回到顶部',
  sidebarMenuLabel: '目录',
  darkModeSwitchLabel: '主题',
  lightModeSwitchTitle: '切换到浅色模式',
  darkModeSwitchTitle: '切换到深色模式',

  // —— teek 主题自有项 ——
  author: { name: 'lsSuperman', link: REPO_URL },

  footerInfo: {
    copyright: { show: true, createYear: 2026, suffix: 'lsSuperman · Agent 工程实践' }
  },

  footerGroup: [
    {
      title: '系列导航',
      links: [
        { name: '总纲：生命周期与蓝图', link: '/arch/00-lifecycle-blueprint' },
        { name: '人机协同', link: '/arch/05-hitl-suspend-resume' },
        { name: '可靠性工程', link: '/arch/06-reliability-engineering' },
        { name: '交付一致性', link: '/arch/07-delivery-consistency' }
      ]
    },
    {
      title: '更多',
      links: [
        { name: 'GitHub 仓库', link: REPO_URL },
        { name: '发布规范', link: '/publishing-checklist' }
      ]
    }
  ]
})

export default withMermaid({
  // —— teek 提供：ignoreDeadLinks / metaChunk / vite 插件 / markdown 插件 / themeConfig ——
  ...teek,

  // —— 站点级字段（defineTeekConfig 不携带，必须在此显式声明） ——
  lang: 'zh-CN',
  title: 'Agent 工程实践',
  description: '生产级 Agent 服务的架构设计与工程方法论',
  base: REPO_BASE,
  lastUpdated: true,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${REPO_BASE}logo.svg` }]],

  // markdown：teek 的 config 插件链 + 本站行号偏好
  markdown: {
    ...teek.markdown,
    lineNumbers: false
  },

  // mermaid 渲染配置（withMermaid 会原地追加 vite 插件并链式保留 markdown.config）
  mermaid: {
    theme: 'neutral'
  }
})
