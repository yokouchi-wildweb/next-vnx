// 枠の宣言の上書き(ルートを作ったリポ = 上流の宣言の上に重なる)。書式: src/app/_layout/frame/README.md
import type { FrameDeclaration } from "@/app/_layout/frame";

export const override = {
  page: { hide: { bottomNav: { sp: true, pc: true } } },
} satisfies FrameDeclaration;
