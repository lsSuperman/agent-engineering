#!/usr/bin/env node
/**
 * 脱敏自检：扫描 docs/ 下全部 Markdown，命中禁词即非零退出（CI 硬门禁）。
 *
 * 两级词表：
 *  - LOCAL  ：内部与公司相关信息（人员/品牌/内部标识符），存放在
 *             scripts/sensitive-terms.local.json（**不入库**，已 gitignore）。
 *             本机存在即生效；CI 环境无此文件时自动跳过该层。
 *  - PRODUCT：具体 SDK/框架/中间件产品名（入库，无敏感信息），除 docs/research/
 *             （调研栏目，未来可讨论公开第三方产品）外全部禁止。
 * 本地新增内部禁词：编辑 sensitive-terms.local.json 的 internal 数组。
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import process from 'node:process'

const ROOT = join(process.cwd(), 'docs')
const LOCAL_TERMS_PATH = join(process.cwd(), 'scripts', 'sensitive-terms.local.json')

// —— 栏目级禁词：具体 SDK / 框架 / 产品名（research/ 栏目放行） ——
const PRODUCT = [
  'agentscope',
  'langfuse',
  'ragflow',
  'litellm',
  'opensandbox',
  '\\be2b\\b',
  'agentcore',
  'strapi',
  'fastapi',
  'nuxt',
  'vercel',
  'skywalking',
  'apollo',
  '\\baws\\b',
  '\\bazure\\b',
  '\\bgcp\\b',
  'openai',
  'anthropic',
  'claude',
  '\\bgpt\\b',
  'langchain',
  'llamaindex',
  'dify',
  'coze'
]

// —— 本地层：内部与公司信息（文件不入库） ——
function loadInternalTerms() {
  if (!existsSync(LOCAL_TERMS_PATH)) return []
  try {
    const parsed = JSON.parse(readFileSync(LOCAL_TERMS_PATH, 'utf8'))
    return Array.isArray(parsed.internal) ? parsed.internal : []
  } catch (err) {
    console.error(`⚠ 读取 ${LOCAL_TERMS_PATH} 失败，本层词表未生效：${err.message}`)
    return []
  }
}
const INTERNAL = loadInternalTerms()

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) yield* walk(p)
    else if (name.endsWith('.md')) yield p
  }
}

function buildRe(term) {
  const isLatin = /^[a-z0-9_\\b]+$/i.test(term)
  return isLatin
    ? new RegExp(`(?<![\\w-])${term}(?![\\w-])`, 'i')
    : new RegExp(term, 'g')
}

const findings = []
let scanned = 0

for (const file of walk(ROOT)) {
  scanned += 1
  const rel = relative(process.cwd(), file).split(sep).join('/')
  const inResearch = rel.includes('/docs/research/')
  const terms = [...INTERNAL.map((t) => ['INTERNAL', t]), ...(!inResearch ? PRODUCT.map((t) => ['PRODUCT', t]) : [])]

  const lines = readFileSync(file, 'utf8').split('\n')
  lines.forEach((text, i) => {
    for (const [level, term] of terms) {
      const re = buildRe(term)
      if (re.test(text)) {
        findings.push({ level, term, file: rel, line: i + 1, snippet: text.trim().slice(0, 120) })
      }
    }
  })
}

if (findings.length > 0) {
  console.error(`\n✗ 脱敏自检未通过：${findings.length} 处命中（扫描 ${scanned} 个文件）\n`)
  for (const f of findings) {
    console.error(`  [${f.level}] ${f.file}:${f.line}  禁词「${f.term}」`)
    console.error(`      ${f.snippet}`)
  }
  console.error('\n处理：改写为通用称谓，或将确需保留的术语加入词表说明并经人工复核。')
  process.exit(1)
} else {
  console.log(`✓ 脱敏自检通过：扫描 ${scanned} 个文件，零命中。`)
}
