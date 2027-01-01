// src/app/lab/layout.tsx
//
// 方針(管理者カテゴリ + debugger、それ以外は 404)は隣の guard.ts。枠は持たない。

import type { ReactNode } from "react";

import { Guard, guardMetadata } from "./guard";
import { ScreenWait } from "@/app/_layout/ScreenWait";

// 先に守りを通してから metadata を返す(断られた訪問者の応答に配下のページの題名を出さない。断りは投げて解決ごと止める)。
// 許された時は robots noindex・nofollow を配下の全ページが継承する。断りは notFound なので、その応答の索引避けは
// Next が 404 の画面に付ける meta robots noindex(/lab は proxy の飾り noindex.ts の範囲の外)
export const generateMetadata = guardMetadata({ robots: { index: false, follow: false } });

export default function LabLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <Guard fallback={<ScreenWait />}>{children}</Guard>;
}
