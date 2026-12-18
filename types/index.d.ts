export type FakeMode = { on: boolean; id: string }
declare module 'claude-code' {
  interface PluginState {
    'fake-think': { mode: Shaped<FakeMode>; tick: Shaped<number> }
  }
}
