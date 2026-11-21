// src/app/admin/(protected)/saves/[id]/edit/_screen/loader.ts
// このファイルは pnpm generate domain が生成する(再生成で上書きされるため手で編集しない)。
// /admin/saves/[id]/edit の loader。範囲 admin/(protected) の createLoader に管理画面の共通部品の組(編集)を渡す 1 行
// (access = serviceRegistry の get。レコードが無ければ 404。関連選択肢は関連先ごとの list の access を取得前に評価する)。

import "server-only";

import type { Save } from "@/features/save/entities/model";
import domainConfig from "@/features/save/domain.json";
import { createLoader } from "@/app/admin/(protected)/guard";
import { adminEditParts } from "@/wiring/adminScreenParts";

export const loadAdminSaveEditScreen = createLoader(
  adminEditParts<Save>("save", { fallbackPath: "/admin/saves", relations: domainConfig }),
);
