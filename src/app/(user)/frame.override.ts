// 枠の宣言の上書き(ルートを作ったリポ = 上流の frame.ts の上に重なる)。書式: src/app/_layout/frame/README.md
// layout: 利用者の枠の下の全ページでヘッダーを隠す(旧 user-header.config.ts の HEADER_ENABLED = false を移したもの)
import type { FrameDeclaration } from "@/app/_layout/frame";

export const override = {
  layout: { hide: { header: { sp: true, pc: true } } },
} satisfies FrameDeclaration;
