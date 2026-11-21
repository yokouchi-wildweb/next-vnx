// src/features/save/seed.ts — save のシード(pnpm ops db seed、書き方: src/lib/seed/README.md)
// デモの利用者のスロット 1 のセーブデータ。中身はサンプルシナリオの slot1.json をそのまま使う。
// 何度打っても同じ(user_id + scenario_id + slot_number で探す = 表の複合ユニークと同じ列)。
import "server-only";

import { defineSeed, ref } from "@/lib/seed";

import slot1 from "../../../public/game/scenarios/_sample/saves/slot1.json";

export const seed = defineSeed({
  after: ["user"],
  tables: {
    saves: [
      {
        $key: "slot1",
        $unique: ["user_id", "scenario_id", "slot_number"],
        user_id: ref("user", "demoUser"),
        scenario_id: slot1.scenarioId,
        slot_number: slot1.slotNumber,
        playhead: slot1.playhead,
        play_state: slot1.playState,
        thumbnail: slot1.thumbnail,
        play_time: slot1.playTime,
      },
    ],
  },
});
