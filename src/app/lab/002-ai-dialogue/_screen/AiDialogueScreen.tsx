// src/app/lab/002-ai-dialogue/_screen/AiDialogueScreen.tsx
// lab の Screen。loader(access の評価)を待ってから、クライアントの実験用モック(AiDialogueView)を描く。

import { createScreen } from "@/wiring/screen";

import { loadAiDialogueScreen } from "./loader";
import { AiDialogueView } from "./AiDialogueView";

export const { Screen: AiDialogueScreen, generateMetadata } = createScreen({
  load: loadAiDialogueScreen,
  render: () => <AiDialogueView />,
});
