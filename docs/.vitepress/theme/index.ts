// 扩展自 vitepress-theme-teek（其内部已 extends VitePress 默认主题）
import type { Theme } from 'vitepress'
import TeekTheme from 'vitepress-theme-teek'
import 'vitepress-theme-teek/index.css'

// 如需在默认主题插槽上追加自定义组件，在此扩展 Theme.Layout / enhanceApp
export default TeekTheme satisfies Theme
