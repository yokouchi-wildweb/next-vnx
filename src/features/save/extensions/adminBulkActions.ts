// 生成物・編集不可: pnpm generate extensions が src/features/save/extensionPoints.ts から生成する
// adminBulkActions: src/features/save/adminBulkActions/<名前>.ts(x) か <名前>/index.ts(x) の export const bulkAction(並びはファイル名の順)

import type { SaveAdminBulkActionItem } from "@/features/save/types/adminBulkAction";

const adminBulkActionsList: SaveAdminBulkActionItem[] = [];
export const adminBulkActions: Readonly<Record<string, SaveAdminBulkActionItem>> = Object.assign(Object.create(null), Object.fromEntries(adminBulkActionsList.map((item) => [String(item.key), item])));
if (Object.keys(adminBulkActions).length !== adminBulkActionsList.length) throw new Error("adminBulkActions: key が重複している項目がある");
