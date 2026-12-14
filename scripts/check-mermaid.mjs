#!/usr/bin/env node
/**
 * Mermaid 渲染校验：抽取 docs/ 下全部 ```mermaid 代码块，逐块用 mermaid-cli 渲染，
 * 任一块渲染失败即非零退出。首次运行会经 npx 拉取 mermaid-cli。
 * 本机若 puppeteer 自带 Chrome 不可用，请确认系统已安装 Chrome（脚本自动探测）。
 */
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import process from 'node:process'
import os from 'node:os'

const ROOT = join(process.cwd(), 'docs')
const TMP = join(os.tmpdir(), `mermaid-check-${process.pid}`)

const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium'
]

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) yield* walk(p)
    else if (name.endsWith('.md')) yield p
  }
}

const blocks = []
for (const file of walk(ROOT)) {
  const text = readFileSync(file, 'utf8')
  const re = /```mermaid\n([\s\S]*?)```/g
  let m
  while ((m = re.exec(text))) {
    const startLine = text.slice(0, m.index).split('\n').length
    blocks.push({ file: relative(process.cwd(), file).split(sep).join('/'), line: startLine, code: m[1] })
  }
}

if (blocks.length === 0) {
  console.log('未发现 mermaid 代码块，跳过校验。')
  process.exit(0)
}

mkdirSync(TMP, { recursive: true })
const chrome = CHROME_CANDIDATES.find(existsSync)
const pptrCfgPath = join(TMP, 'pptr.json')
if (chrome) {
  writeFileSync(pptrCfgPath, JSON.stringify({ executablePath: chrome, args: ['--no-sandbox'] }))
  console.log(`使用系统 Chrome：${chrome}`)
}

let failed = 0
blocks.forEach((b, i) => {
  const src = join(TMP, `b${i}.mmd`)
  const out = join(TMP, `b${i}.svg`)
  writeFileSync(src, b.code)
  const args = ['-i', src, '-o', out]
  if (chrome) args.push('-p', pptrCfgPath)
  try {
    execFileSync('npx', ['-y', '@mermaid-js/mermaid-cli', '-b', 'transparent', ...args], {
      stdio: 'pipe',
      timeout: 120_000
    })
    console.log(`✓ ${b.file}:${b.line} （第 ${i + 1} 块）`)
  } catch (err) {
    failed += 1
    console.error(`✗ ${b.file}:${b.line} （第 ${i + 1} 块）渲染失败`)
    const msg = String(err.stderr || err.message || '')
    console.error(msg.split('\n').slice(0, 12).join('\n'))
  }
})

rmSync(TMP, { recursive: true, force: true })
if (failed > 0) {
  console.error(`\n✗ ${failed}/${blocks.length} 块渲染失败，请修复后重试。`)
  process.exit(1)
}
console.log(`\n✓ 全部 ${blocks.length} 块 mermaid 渲染通过。`)
