# Fake-Think

[繁體中文](README.md) | [简体中文](README.zh-CN.md) | **English**

Caught by your boss scrolling on your phone at your desk? Does your boss think you haven't written a line of code all day?
Your savior for the AI era is here! This Claude CLI mod keeps your Claude CLI forever cycling through thinking -> running -> checking, so you always look busy and your boss never has a reason to doubt you!

A Claude Code mod: type `/fake` and your screen starts playing an animation that mimics Claude CLI working on a task; type `/fake` again to turn it off.

![Demo (illustration)](assets/demo.gif)

## Features

- Clears the conversation on screen when turned on (only hidden; everything comes back when you turn it off)
- Stacks fake tool calls one by one at the bottom of the conversation, such as `Bash(npm run build)` and `Read(src/index.ts)`, showing `⎿  Running…` while "running" and fake results when done
- Shows the star-shaped thinking animation above the prompt: `✻ Thinking… (12s · ↓ 1.2k tokens · esc to interrupt)`
- **Runs entirely on your machine: no model calls, zero tokens used**

## Install

In Claude Code CLI, run:

```
/plugin marketplace add codeWeiHow/Claude-CLI-Fake-Think
/plugin install fake-think@fake-think
```

Or clone this repo and load it with `--plugin-dir`:

```bash
git clone https://github.com/codeWeiHow/Claude-CLI-Fake-Think.git ~/fake-think
claude --plugin-dir ~/fake-think
```

Requires a Claude Code version that supports mods (hooks modules).

## Usage

| Command | What it does |
| --- | --- |
| `/fake` | Turn Fake mode on / off |

## Customize

The fake steps live in the `SCRIPT` array in `hooks/register.tsx`; replace them with your own messages, commands and results. Adjust the speed with `TICK` (animation interval, in ms) and `STEP_TICKS` (how many ticks each step lasts).

## License

MIT
