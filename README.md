# Fake-Think

**繁體中文** | [简体中文](README.zh-CN.md) | [English](README.en.md)

坐在電腦前玩手機被主管關注嗎？ 主管覺得你整天都沒在開發什麼事都不做？ 
AI時代的救星來了！ 這個 Claude CLI mod 可以讓你的 Claude CLI 永遠保持在思考中->運行中->檢查中，永遠保持工作狀態讓主管不再對你產生疑慮！

Claude Code mod:輸入 `/fake`,畫面就會開始播放仿 Claude CLI 正在處理需求的動畫;再輸入一次 `/fake` 關閉。

![示意動畫](assets/demo.gif)

## 功能

- 開啟時清空畫面上的對話(只是隱藏,關閉後會全部回來)
- 在對話底部一步步堆疊假的工具呼叫,例如 `Bash(npm run build)`、`Read(src/index.ts)`,執行中顯示 `⎿  Running…`,完成後列出假結果
- 輸入框上方顯示星形思考動畫:`✻ Thinking… (12s · ↓ 1.2k tokens · esc to interrupt)`
- **完全在本機執行,不呼叫模型,不消耗任何 token**

## 安裝

在 Claude Code CLI 裡執行:

```
/plugin marketplace add codeWeiHow/Claude-CLI-Fake-Think
/plugin install fake-think@fake-think
```


或者複製這個 repo,用 `--plugin-dir` 載入:

```bash
git clone https://github.com/codeWeiHow/Claude-CLI-Fake-Think.git ~/fake-think
claude --plugin-dir ~/fake-think
```

需要支援 mod(hooks 模組)的 Claude Code 版本。

## 使用

| 指令 | 作用 |
| --- | --- |
| `/fake` | 開啟 / 關閉 Fake 模式 |

## 自訂

假的步驟寫在 `hooks/register.tsx` 的 `SCRIPT` 陣列,可以換成你自己的訊息、指令和結果。`TICK`(動畫間隔,毫秒)和 `STEP_TICKS`(每一步持續幾個 tick)可以調整速度。

## 授權

MIT
