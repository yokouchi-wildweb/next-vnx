// src/app/lab/003-save-load/_screen/SaveLoadScreen.tsx
// lab の Screen。loader(access の評価)を待ってから、クライアントの実験用モック(SaveLoadView)を描く。

import { createScreen } from "@/wiring/screen";

import { loadSaveLoadScreen } from "./loader";
import { SaveLoadView } from "./SaveLoadView";

export const { Screen: SaveLoadScreen, generateMetadata } = createScreen({
  load: loadSaveLoadScreen,
  render: () => <SaveLoadView />,
});
