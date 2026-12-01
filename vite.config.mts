/// <reference types="vitest/config" />
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import svgr from "vite-plugin-svgr"

/**
 * Vite 설정 (2026-12-01 CRA에서 이전, docs/IMPROVEMENTS.md 14번)
 *
 *   npm start       개발 서버 (http://localhost:3000)
 *   npm run build   타입 검사 + 프로덕션 빌드 → build/
 *   npm test        Vitest (단위·화면 테스트)
 */
export default defineConfig({
  plugins: [
    react(),
    // CRA와 같은 사용법 유지: import { ReactComponent as Icon } from "./icon.svg"
    // 파일 URL이 필요하면 ?url: import url from "./icon.svg?url"
    svgr({
      include: "**/*.svg",
      svgrOptions: { exportType: "named", namedExport: "ReactComponent" },
    }),
  ],
  server: { port: 3000 },
  preview: { port: 4173 },
  build: {
    // CRA와 같은 출력 폴더: Netlify 배포 설정, scripts/serve-build.js, E2E가 build/를 쓴다
    outDir: "build",
    // 이미지를 base64로 JS에 넣지 않는다 (기본값 4KB 미만 인라인 → 썸네일 50개가 메인 청크에 들어가 gzip 282KB가 됨).
    // CRA도 webp는 인라인하지 않았다. 이미지는 별도 파일로 받아 지연 로딩·캐시한다.
    assetsInlineLimit: 0,
    // 청크 묶기: 기본 자동 분할은 MUI 공용 코드를 작은 파일 수십 개로 나눠서 /shop 첫 로드에 JS 요청이 26개가 됐다
    // (Slow 4G에서 요청마다 왕복 시간이 들어 CRA보다 LCP가 약 300ms 느려짐).
    // - initial: 첫 화면에 필요한 코드 (진입 파일과 같은 내용, 홈은 이 파일 하나만 받는다)
    // - shared: 첫 화면에는 없고 페이지 2개 이상이 함께 쓰는 코드를 한 파일로 (MUI Tabs·Drawer 등)
    // 측정 결과는 docs/IMPROVEMENTS.md 14번
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "initial", tags: ["$initial"], priority: 2 },
            { name: "shared", minShareCount: 2, priority: 1 },
          ],
        },
      },
    },
    // 첫 화면 코드(약 525KB, gzip 194KB)가 기본 경고 기준(500KB)을 넘는다. CRA의 main.js와 같은 크기라 기준만 맞춘다
    chunkSizeWarningLimit: 600,
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
    include: ["src/**/*.test.{ts,tsx}"],
    css: false,
  },
})
