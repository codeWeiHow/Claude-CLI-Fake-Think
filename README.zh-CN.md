# Fake-Think

[繁體中文](README.md) | **简体中文** | [English](README.en.md)

坐在电脑前玩手机被主管关注吗？主管觉得你整天都没在开发、什么事都不做？
AI 时代的救星来了！这个 Claude CLI mod 可以让你的 Claude CLI 永远保持在思考中->运行中->检查中，永远保持工作状态，让主管不再对你产生疑虑！

Claude Code mod：输入 `/fake`，画面就会开始播放仿 Claude CLI 正在处理需求的动画；再输入一次 `/fake` 关闭。

![示意动画](assets/demo.gif)

## 功能

- 开启时清空画面上的对话（只是隐藏，关闭后会全部回来）
- 在对话底部一步步堆叠假的工具调用，例如 `Bash(npm run build)`、`Read(src/index.ts)`，执行中显示 `⎿  Running…`，完成后列出假结果
- 输入框上方显示星形思考动画：`✻ Thinking… (12s · ↓ 1.2k tokens · esc to interrupt)`
- **完全在本地运行，不调用模型，不消耗任何 token**

## 安装

在 Claude Code CLI 里执行：

```
/plugin marketplace add codeWeiHow/Claude-CLI-Fake-Think
/plugin install fake-think@fake-think
```

或者克隆这个 repo，用 `--plugin-dir` 加载：

```bash
git clone https://github.com/codeWeiHow/Claude-CLI-Fake-Think.git ~/fake-think
claude --plugin-dir ~/fake-think
```

需要支持 mod（hooks 模块）的 Claude Code 版本。

## 使用

| 命令 | 作用 |
| --- | --- |
| `/fake` | 开启 / 关闭 Fake 模式 |

## 自定义

假的步骤写在 `hooks/register.tsx` 的 `SCRIPT` 数组里，可以换成你自己的消息、命令和结果。`TICK`（动画间隔，毫秒）和 `STEP_TICKS`（每一步持续几个 tick）可以调整速度。

## 许可证

MIT
