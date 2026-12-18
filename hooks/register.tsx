import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'
import type { FakeMode } from '../types'

// 全部在本機執行:不呼叫模型,不消耗任何 token。
const mode = atom({ plugin: 'fake-think', key: 'mode' } as const, { on: false, id: '' } as FakeMode, { shape: 'mode-1' })
const tick = atom({ plugin: 'fake-think', key: 'tick' } as const, 0, { shape: 'tick-1' })

const STAR = ['·', '✢', '✳', '✶', '✻', '✽', '✻', '✶', '✳', '✢']
const VERBS = ['Thinking', 'Pondering', 'Cogitating', 'Percolating', 'Noodling', 'Brewing', 'Synthesizing', 'Computing', 'Clauding', 'Reticulating']

type Step = { kind: 'say'; text: string } | { kind: 'tool'; name: string; arg: string; result: string[] }
const SCRIPT: Step[] = [
  { kind: 'say', text: '我先看一下專案結構,再開始處理這個需求。' },
  { kind: 'tool', name: 'Bash', arg: 'ls -la src', result: ['total 48', 'drwxr-xr-x  9 user  staff   288 Dec 18 10:02 .', '… +7 lines (ctrl+o to expand)'] },
  { kind: 'tool', name: 'Read', arg: 'src/index.ts', result: ['Read 214 lines'] },
  { kind: 'tool', name: 'Search', arg: 'pattern: "handleRequest", path: "src"', result: ['Found 6 files (ctrl+o to expand)'] },
  { kind: 'say', text: '找到問題了,`handleRequest` 沒有處理逾時,我來修正。' },
  { kind: 'tool', name: 'Update', arg: 'src/server/handler.ts', result: ['Updated src/server/handler.ts with 12 additions and 3 removals'] },
  { kind: 'tool', name: 'Bash', arg: 'npm run build', result: ['> app@1.4.2 build', '> tsc -p . && vite build', '✓ 412 modules transformed.', '… +9 lines (ctrl+o to expand)'] },
  { kind: 'tool', name: 'Bash', arg: 'npm test', result: ['PASS  test/handler.test.ts', 'PASS  test/router.test.ts', 'Tests:       38 passed, 38 total', '… +4 lines (ctrl+o to expand)'] },
  { kind: 'tool', name: 'Read', arg: 'src/server/router.ts', result: ['Read 98 lines'] },
  { kind: 'say', text: '建置和測試都通過了,接著檢查其他相關的路由。' },
]
const TICK = 120 // ms
const STEP_TICKS = 28 // 每一步約 3.4 秒
const KEEP = 60 // 最多保留的步驟數

// 開啟時要清空的對話列
const HIDE = ['UserMessage', 'AssistantMessage', 'ToolUse', 'ToolResult', 'ToolGroup', 'InfoNotice', 'TurnDuration', 'Welcome'] as const

const fmtTok = (n: number) => (n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n))

export const register: Register = on => {
  let timer: { cancel: () => unknown } | undefined

  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'fake', description: '切換「假裝思考運行」模式(再輸入一次即關閉)' })
    return next(e)
  })

  on('command.run', { command: 'fake' }, async $ => {
    const cur = await read($, mode)
    if (cur.on || timer) {
      timer?.cancel()
      timer = undefined
      await update($, mode, () => ({ on: false, id: '' }))
      $.ui.invalidate('ui.render')
      return { text: 'Fake 模式已關閉。' }
    }
    const id = 'fake#' + (await $.clock.now())
    await update($, tick, () => 0)
    await update($, mode, () => ({ on: true, id }))
    timer = $.clock.every(TICK, () => update($, tick, n => n + 1))
    $.ui.invalidate('ui.render')
    return { text: `Fake 模式已開啟 (${id})` }
  })

  // 清空上方對話
  on('ui.render', { component: HIDE }, async ($, e, next) => {
    const m = await read($, mode)
    if (!m.on) return next(e)
    const { Box } = $.ui.resolve(e)
    return <Box />
  })

  // 假對話:畫在這次 /fake 的那一列(對話最底部),往上堆疊
  on('ui.render', { component: 'CommandOutput' }, async ($, e, next) => {
    const m = await read($, mode)
    if (!m.on) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    if (!e.props.text.includes(m.id)) return <Box />
    const t = await read($, tick)
    const done = Math.floor(t / STEP_TICKS)
    const phase = t % STEP_TICKS
    const blink = Math.floor(t / 4) % 2 === 0

    const rows: any[] = []
    for (let i = Math.max(0, done + 1 - KEEP); i <= done; i++) {
      const s = SCRIPT[i % SCRIPT.length]!
      const running = i === done
      if (s.kind === 'say') {
        if (running && phase < 6) continue
        rows.push(
          <Box marginTop={1}>
            <Text>⏺ {s.text}</Text>
          </Box>,
        )
      } else {
        rows.push(
          <Box marginTop={1} flexDirection="column">
            <Box>
              <Text color={running ? undefined : 'success'} dimColor={running && !blink}>⏺ </Text>
              <Text bold>{s.name}</Text>
              <Text>({s.arg})</Text>
            </Box>
            {running
              ? <Text dimColor>  ⎿  Running…</Text>
              : s.result.map((line, k) => <Text dimColor>{k === 0 ? '  ⎿  ' : '     '}{line}</Text>)}
          </Box>,
        )
      }
    }
    return <Box flexDirection="column">{rows}</Box>
  })

  // 輸入框正上方的思考行
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const m = await read($, mode)
    if (!m.on || e.props.hasSurvey) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    const t = await read($, tick)
    const secs = Math.floor((t * TICK) / 1000)
    const tokens = Math.floor(t * 7.3 + (t % 13) * 11)
    const verb = VERBS[Math.floor(t / 40) % VERBS.length]
    const elapsed = secs >= 60 ? `${Math.floor(secs / 60)}m ${secs % 60}s` : `${secs}s`
    const arrow = t % STEP_TICKS < STEP_TICKS / 2 ? '↓' : '↑'
    return (
      <Box>
        <Text color="claude">{STAR[t % STAR.length]} {verb}… </Text>
        <Text dimColor>({elapsed} · {arrow} {fmtTok(tokens)} tokens · esc to interrupt)</Text>
      </Box>
    )
  })
}
