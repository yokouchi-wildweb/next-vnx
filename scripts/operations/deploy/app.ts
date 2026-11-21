// scripts/operations/deploy/app.ts
//
// アプリだけのデプロイ (pnpm live = pnpm live:app)。Vercel に出す。ルームサーバーには触れない
// (ルームサーバーも = pnpm live:all、ルームサーバーだけ = pnpm live:room)。
//
// 事前検査: pnpm check cron（食い違えばデプロイせず止まる）
// 引数はそのまま vercel CLI へ渡す。無指定なら --prod。
//   pnpm live                          # vercel --prod
//   pnpm live -- --target=preview      # プレビュー(vercel CLI に --preview は無い)
// ※ ルームサーバーのプロトコルを変えた変更は pnpm live:all で出す(Worker → アプリの順で揃える)
// 本番ならセーフポイントの上でだけ出す(違えば止める。--allow-unsafe=<理由> で通す。lib.ts guardSafePoint)

import { argsOf, checkCron, deployApp, guardSafePoint, isProductionVercel, takeAllowUnsafe } from "./lib";

console.log("=== live:app (app) ===\n");
const allowUnsafe = takeAllowUnsafe();
guardSafePoint(isProductionVercel(argsOf(process.argv.slice(2))), allowUnsafe);
checkCron();
deployApp(argsOf(process.argv.slice(2)));
console.log("\n✓ デプロイ完了 (app)");
