// src/business/business.ts — このプロジェクトの事業の素性(fork の物。フォルダごと fork が書く)
// own = この値を @/business が返す(全部の欄が必須)。例の値は src/lib/business/examples/business.ts(変更履歴は examples/CHANGELOG.md)。形: src/lib/business/README.md
import type { BusinessFile } from "@/lib/business";

export default {
  source: "own",
  values: {
    serviceName: "next-starter",
    serviceNameShort: "next-starter",
    description: "next-starter is a Wildweb creation.",
    descriptionShort: "a Wildweb creation.",
    domain: "example.com",
    url: "https://example.com",
    launchedAt: "20XX年X月X日",
    company: {
      name: "Wildweb Tokyo",
      representative: "代表者名",
      postalCode: "〒000-0000",
      address: "東京都○○区○○1-2-3",
      phone: "03-0000-0000",
      email: "support@example.com"
    },
    logo: {
      variants: {
        default: "logos/default.png",
        light: "logos/light.png",
        dark: "logos/dark.png",
        primary: "logos/primary.png",
        secondary: "logos/secondary.png",
        mono: "logos/mono.png"
      },
      defaultVariant: "default"
    },
    htmlLang: "ja",
    seo: {
      defaultOgImage: "/og-default.png",
      ogImageSize: {
        width: 1200,
        height: 630
      },
      locale: "ja_JP",
      twitterHandle: ""
    },
    mail: {
      defaultFrom: "noreply@example.com",
      defaultFromName: "next-starter"
    }
  }
} satisfies BusinessFile;
