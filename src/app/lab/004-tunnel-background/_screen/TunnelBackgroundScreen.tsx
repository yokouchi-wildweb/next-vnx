// src/app/lab/004-tunnel-background/_screen/TunnelBackgroundScreen.tsx
// lab の Screen。loader(access の評価)を待ってから、クライアントの実験用モック(TunnelBackgroundView)を描く。

import { createScreen } from "@/wiring/screen";

import { loadTunnelBackgroundScreen } from "./loader";
import { TunnelBackgroundView } from "./TunnelBackgroundView";

export const { Screen: TunnelBackgroundScreen, generateMetadata } = createScreen({
  load: loadTunnelBackgroundScreen,
  render: () => <TunnelBackgroundView />,
});
