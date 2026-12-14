import { defineTeekConfig } from 'vitepress-theme-teek/config'
import { withMermaid } from 'vitepress-plugin-mermaid'

const REPO_BASE = '/agent-engineering/'
const REPO_URL = 'https://github.com/lsSuperman/agent-engineering'

// defineTeekConfig 的顶层字段最终都会进入 themeConfig：
// 其中标准 VitePress 字段（nav/sidebar/search/outline…）由其继承的默认主题消费，
// 其余字段由 teek 主题消费（author/footerInfo/teekHome…）。
export default withMermaid(
  defineTeekConfig({
    lang: 'zh-CN',
    title: 'Agent 工程实践',
    description: '生产级 Agent 服务的架构设计与工程方法论',
    base: REPO_BASE,
    lastUpdated: true,

    head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${REPO_BASE}logo.svg` }]],

    // —— 首页布局：保留 VP 标准首页（hero/features），关闭 teek Banner 首页 ——
    teekHome: false,
    vpHome: true,

    // —— 标准 VitePress themeConfig ——
    nav: [
      { text: '首页', link: '/' },
      {
        text: '架构系列',
        items: [
          { text: '总纲：完整生命周期与架构蓝图', link: '/arch/00-lifecycle-blueprint' },
          { text: '人机协同：挂起与恢复', link: '/arch/05-hitl-suspend-resume' },
          { text: '可靠性工程', link: '/arch/06-reliability-engineering' },
          { text: '交付一致性', link: '/arch/07-delivery-consistency' }
        ]
      }
    ],

    sidebar: {
      '/arch/': [
        {
          text: '生产级 Agent 架构设计',
          collapsed: false,
          items: [
            { text: '00 · 总纲：完整生命周期与架构蓝图', link: '/arch/00-lifecycle-blueprint' },
            { text: '05 · 人机协同：挂起与恢复', link: '/arch/05-hitl-suspend-resume' },
            { text: '06 · 可靠性工程：崩溃恢复与跨副本', link: '/arch/06-reliability-engineering' },
            { text: '07 · 交付一致性：时长协议与证据引用', link: '/arch/07-delivery-consistency' }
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

    // —— teek 主题自有配置 ——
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
    ],

    // mermaid 渲染配置（withMermaid 会链式保留 teek 的 markdown.config）
    mermaid: {
      theme: 'neutral'
    },

    markdown: {
      lineNumbers: false
    }
  })
)
