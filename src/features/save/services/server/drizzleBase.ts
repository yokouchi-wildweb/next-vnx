// src/features/save/services/server/drizzleBase.ts

import { normalizeDomainJsonConfig } from "@/lib/domain/definition/normalizeDomainJsonConfig";
import type { DomainConfigOptionals } from "@/lib/domain/types/domainConfigOptionals";
import rawConf from "@/features/save/domain.json";
import { SaveTable } from "@/features/save/entities/drizzle";
import { UserTable } from "@/features/user/entities/drizzle";
import { SaveCreateSchema, SaveUpdateSchema } from "@/features/save/entities/schema";
import { createCrudService } from "@/lib/crud/drizzle";
import type { DrizzleCrudServiceOptions } from "@/lib/crud/drizzle/types";
import type { IdType, OrderBySpec, SearchRankSpec } from "@/lib/crud/types";
import type { AnyPgColumn } from "drizzle-orm/pg-core";
import type { z } from "zod";

const conf = normalizeDomainJsonConfig(rawConf) as typeof rawConf & DomainConfigOptionals;

// sortOrderField が設定されている場合、対応するカラムを取得
const sortOrderColumn = conf.sortOrderField
  ? ((SaveTable as unknown as Record<string, unknown>)[conf.sortOrderField] as AnyPgColumn)
  : undefined;

export const baseOptions = {
  idType: conf.idType as IdType,
  useCreatedAt: conf.useCreatedAt,
  useUpdatedAt: conf.useUpdatedAt,
  useSoftDelete: conf.useSoftDelete,
  defaultSearchFields: conf.searchFields,
  // 関連度ランキング（searchRank: true 時のフィールド重み。未宣言なら searchFields 等重み）
  defaultSearchRank: conf.searchRank as SearchRankSpec | undefined,
  defaultOrderBy: conf.defaultOrderBy as OrderBySpec,
  // systemUpdate / systemBulkUpdateByQuery（特権書き込み）の allowlist（未宣言なら無効）
  systemColumns: conf.systemColumns,
  belongsToRelations: [
    {
      field: "user",
      foreignKey: "user_id",
      table: UserTable,
      useSoftDelete: true,
      deletedAtColumn: UserTable.deletedAt,
    }
  ],

} satisfies DrizzleCrudServiceOptions<
  z.infer<typeof SaveCreateSchema>
>;

// 互換性のためエイリアスもエクスポート
export const saveServiceOptions = baseOptions;

// NOTE: drizzleBase ではスキーマの parse/validation のみに責務を限定すること。
// ドメイン固有のロジック（外部サービス連携や判定処理など）は
// src/features/save/services/server/wrappers/ 以下にラップを作成して差し替えること。

export const base = createCrudService(SaveTable, {
  ...baseOptions,
  sortOrderColumn,
  parseCreate: (data) => SaveCreateSchema.parse(data),
  parseUpdate: (data) => SaveUpdateSchema.parse(data),
  parseUpsert: (data) => SaveCreateSchema.parse(data),
});
