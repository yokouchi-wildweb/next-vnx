// src/app/lab/layout.tsx
//
// 方針(管理者カテゴリ + debugger、それ以外は 404)は隣の guard.ts。枠は持たない。

import type { Metadata } from "next";
import type { ReactNode } from "react";

import { guard } from "./guard";

// 検索エンジンに載せない(robots noindex・nofollow、配下の全ページが継承する)。守られた範囲は、cacheComponents では
// 未ログインでも本文の中の転送で 200 になりうる(中身は出ない)ので、その応答を索引させない
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function LabLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  await guard();

  return <>{children}</>;
}
