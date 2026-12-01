/// <reference types="vite/client" />

// SVG (vite.config.mts의 svgr 설정)
//   import { ReactComponent as Icon } from "./icon.svg"   React 컴포넌트 (CRA와 같은 사용법)
//   import url from "./icon.svg?url"                      파일 URL (CRA의 기본 export 대신 ?url)
declare module "*.svg" {
  import * as React from "react"
  export const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement> & { title?: string }>
}
