/**
 * PixiApplication
 *
 * @pixi/react の Application を安全に出すための薄い包み。props はそのまま渡す
 * - エンジンとラボの画面は Application を直に置かず、これを使う
 *
 * なぜ要るか:
 * 開発時の StrictMode は、出した直後に effect を「実行 → 片付け → 実行」と 2 度走らせる。
 * @pixi/react は片付けの時点で PixiJS の初期化が済んでいると、使用中の app を本当に破棄する
 * (済んでいなければ破棄を取り消せる)。2 度目以降の表示は初期化が速く、描画が真っ白になる。
 *
 * layout effect の中の setState は同期で描画され、その effect の 2 度の実行も同じ流れで終わる。
 * 非同期の初期化が間に入れないので、破棄はいつも取り消せる。
 * key を変えて作り直す形では直らない(作り直した Application にも同じ 2 度の実行が起きる)
 */
"use client"

import { useLayoutEffect, useState, type ComponentProps } from "react"
import { Application } from "@pixi/react"

type PixiApplicationProps = ComponentProps<typeof Application>

export default function PixiApplication(props: PixiApplicationProps) {
  const [mounted, setMounted] = useState(false)

  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Application を同期のコミットで出すため(上の説明)
    setMounted(true)
  }, [])

  return mounted ? <Application {...props} /> : null
}
