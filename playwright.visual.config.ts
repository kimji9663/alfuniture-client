import { defineConfig } from "@playwright/test"
import base from "./playwright.config"

/**
 * 화면 스크린샷 비교 테스트 (visual/*.spec.ts)
 *
 *   npm run test:visual            빌드 후 기준 이미지와 비교 (픽셀 하나라도 다르면 실패)
 *   npm run test:visual:update     기준 이미지 새로 만들기 (화면을 의도적으로 바꿨을 때만)
 *
 * 스타일 정리(docs/IMPROVEMENTS.md 13번)처럼 "화면은 그대로, 코드만 바꾸는" 작업의 안전망이다.
 * 기준 이미지는 OS의 글꼴 렌더링에 따라 달라서 이 PC(Windows)에서 만든 것만 저장소에 있다.
 * 그래서 CI(Linux)에서는 돌리지 않는다. 다른 OS에서 쓰려면 그 OS에서 :update로 기준 이미지를 만든다.
 */
export default defineConfig({
  ...base,
  testDir: "./visual",
  // 실패 시 비교 이미지(기대·실제·차이)를 남긴다
  outputDir: "./test-results/visual",
  snapshotPathTemplate: "{testDir}/__screenshots__/{platform}/{arg}{ext}",
  expect: {
    toHaveScreenshot: {
      // 엄격 비교: 색이 1만 달라도(#DADADA → #D9D9D9) 실패
      threshold: 0,
      maxDiffPixels: 0,
      animations: "disabled",
      caret: "hide",
      scale: "css",
    },
  },
  fullyParallel: true,
  retries: 0,
})
