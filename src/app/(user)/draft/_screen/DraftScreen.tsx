// src/app/(user)/draft/_screen/DraftScreen.tsx
// トップページ案(ドラフト)の Screen。page.tsx は 1 行スイッチでここを参照する。

import { UserPage } from "@/app/(user)/_layout/UserPage";
import { createScreen } from "@/wiring/screen";
import { TunnelBackground } from "../_components/TunnelBackground";
import { HeroSection } from "../HeroSection";
import { ServiceAboutSection } from "../ServiceAboutSection";
import { HudFrameSection } from "../HudFrameSection";
import { AboutSection } from "../AboutSection";
import { CyberGridSection } from "../CyberGridSection";
import { FeatureCarousel } from "../FeatureCarousel";
import { loadDraftScreen } from "./loader";

export const { Screen: DraftScreen, generateMetadata } = createScreen({
  load: loadDraftScreen,
  render: () => (
    <>
      {/* フレームの BackgroundLayer(fixed, z-index:-1, 不透明)より手前に出すため同じ -1 を指定(後に描かれる側が上) */}
      <TunnelBackground preset="unicorn" zIndex={-1} />
      <UserPage containerType="wideShowcase" paddingInline="none" className="pt-0 sm:pt-4">
        <div className="w-[72rem] mx-auto max-w-full">
          <HeroSection />
          <ServiceAboutSection />
          {/*<HudFrameSection />*/}
          {/*<AboutSection />*/}
          {/*<CyberGridSection />*/}
          <FeatureCarousel />

        </div>
      </UserPage>
    </>
  ),
});
