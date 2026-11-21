// src/config/lib/gradient.config.ts
// グラデーションの設定の上書き(@lib-config/gradient)。キーと既定: src/lib/gradient/config.ts
// 例: export default { customGradients: [{ key: "tier-s", label: "Sランク", group: "ランク", stops: ["oklch(0.85 0.18 95)", "oklch(0.7 0.2 40)"], text: true }] } satisfies GradientOverride;
// 足したら `pnpm generate styles` で src/styles/gradient.css を書き直してコミットする
import type { GradientOverride } from "@/lib/gradient/config";

export default {
  // next-vnx 固有。TypingText 等のテキストグラデーション用
  customGradients: [
    {
      // neon: マゼンタ → パープル → シアン
      key: "neon",
      label: "ネオン",
      group: "テキスト演出",
      text: true,
      stops: ["oklch(0.70 0.25 330)", "oklch(0.65 0.20 280)", "oklch(0.75 0.18 195)"],
    },
    {
      // mono: グレースケール
      key: "mono",
      label: "モノ",
      group: "テキスト演出",
      text: true,
      stops: ["oklch(0.45 0 0)", "oklch(0.55 0 0)", "oklch(0.65 0 0)"],
    },
  ],
} satisfies GradientOverride;
