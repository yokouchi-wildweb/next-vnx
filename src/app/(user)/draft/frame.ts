// 草案のページはボトムナビを隠す。書式: src/app/_layout/frame/README.md
import type { FrameDeclaration } from "@/app/_layout/frame";

export const frame = {
  page: { hide: { bottomNav: { sp: true, pc: true } } },
} satisfies FrameDeclaration;
