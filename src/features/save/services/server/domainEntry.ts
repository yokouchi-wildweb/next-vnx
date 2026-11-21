// src/features/save/services/server/domainEntry.ts
// pnpm generate domain が domain.json から生成する。手で直すときは domain.json の generate を false にする（そのドメインは生成しなくなる）。
// 登録表 src/registry/serviceRegistry.ts はこのファイルから pnpm generate registry が作る（pnpm generate domain の最後に自動で走る）。
// access = 汎用 API（/api/<domain>/**）と管理データ操作（truncateAll / export / import）の認可。詳細: src/lib/domain/README.md

import type { DomainEntries } from "@/lib/domain/types";
import { ADMIN_ONLY, ADMIN_RULE } from "@/config/app/domain-api-access.config";

export const domainEntries = {
  save: {
    service: () => import("./saveService").then((m) => m.saveService),
    table: "saves",
    idColumn: "id",
    access: {
      ...ADMIN_ONLY,
      operations: {
        truncateAll: ADMIN_RULE,
        export: "none",
        import: "none",
      },
    },
  },
} satisfies DomainEntries;
