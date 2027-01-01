// src/app/lab/001-basic-scene/_screen/BasicSceneScreen.tsx
// lab の Screen。loader(access の評価)を待ってから、クライアントの実験用モック(BasicSceneView)を描く。

import { createScreen } from "@/wiring/screen";

import { loadBasicSceneScreen } from "./loader";
import { BasicSceneView } from "./BasicSceneView";

export const { Screen: BasicSceneScreen, generateMetadata } = createScreen({
  load: loadBasicSceneScreen,
  render: () => <BasicSceneView />,
});
