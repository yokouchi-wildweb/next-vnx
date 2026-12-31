// src/app/lab/loading.tsx
//
// 守りの範囲の境界の fallback(範囲の Guard と、遷移に共有される段の loader の待ち、D76)。文字を持たない(殻に入るため)

import { ScreenLoader } from "@/components/Overlays/Loading";

export default function Loading() {
  return (
    <ScreenLoader
      mode="fullscreen"
      className="bg-muted"
      spinnerClassName="h-12 w-12 text-primary"
    />
  );
}
