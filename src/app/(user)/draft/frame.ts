// 枠の宣言(上流の既定 frame.default.ts の上に重なる)。書式: src/app/_layout/frame/README.md
import type { FrameDeclaration } from "@/app/_layout/frame";

export const frame = {
  page: { hide: { bottomNav: { sp: true, pc: true } } },
} satisfies FrameDeclaration;
