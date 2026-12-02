/**
 * 디자인 토큰: 색·글자 크기·굵기를 정의하는 단 하나의 곳 (docs/STYLE_GUIDE.md)
 *
 *   import { palette, font } from "../styles/tokens"
 *   sx={{ color: palette.gray900, fontSize: font.size.titleSmall, fontWeight: font.weight.bold }}
 *   border: `1px solid ${palette.gray300}`
 *
 * 2026-12-01 코드 곳곳에 직접 쓰던 값을 그대로 옮겼다 (화면은 픽셀까지 같음, npm run test:visual로 확인).
 * 상품 색상 견본(src/data의 colors 배열)은 디자인 값이 아니라 상품 정보라서 여기 넣지 않는다.
 */

export const palette = {
  white: "#FFFFFF",
  black: "#000000",

  /** 아주 진한 배경·버튼 (따뜻한 검정) */
  ink: "#242223",

  // 회색 단계 (숫자가 클수록 진함)
  /** 기본 글자 */
  gray900: "#333333",
  gray800: "#666666",
  /** 보조 글자. 흰 배경 대비 4.95:1 (접근성 기준 4.5:1 이상) */
  gray700: "#707070",
  gray600: "#868686",
  /** 아이콘·체크 해제 표시. 흰 배경 대비 3.36:1 (비텍스트 기준 3:1 이상) */
  gray500: "#8C8C8C",
  gray400: "#BDBDBD",
  /** 구분선·테두리 */
  gray300: "#DADADA",
  gray250: "#E4E4E4",
  gray200: "#EEEEEE",
  gray100: "#F7F7F7",
  gray50: "#FAFAFA",

  /** 오류·강조 빨강. 흰 배경 대비 4.98:1 */
  error: "#D32F2F",

  // 한두 곳에서만 쓰는 강조색
  /** 회원가입 오류 문구 */
  signUpError: "#F11111",
  /** 링크형 파란 글자 (LabelMediumRoyalBlueTypography) */
  royalBlue: "#0066FF",
  /** 상단 탭 선택 표시 (layout) */
  skyBlue: "#0BB8FF",
  /** 리뷰 강조 */
  reviewAccent: "#F95029",
  /** 체크박스 강조 */
  checkAccent: "#FF6737",

  /** 반투명 (겹침 배경·그라데이션) */
  alpha: {
    black0: "rgba(0, 0, 0, 0)",
    black60: "rgba(0, 0, 0, 0.6)",
    black80: "rgba(0, 0, 0, 0.8)",
    white0: "rgba(255, 255, 255, 0)",
    white50: "rgba(255, 255, 255, 0.5)",
    white80: "rgba(255, 255, 255, 0.8)",
    // 원래 8자리 hex로 쓰던 값: 소수로 바꾸면 반올림 차이가 날 수 있어 hex 그대로 둔다
    /** 흰색 36% (0x5C) */
    white36: "#FFFFFF5C",
    /** 흰색 40% (0x66) */
    white40: "#FFFFFF66",
    /** 흰색 75% (0xBF) */
    white75: "#FFFFFFBF",
    /** 검정 26% (0x42) */
    black26: "#00000042",
    /** gray800(#666666)의 50% */
    gray800At50: "rgba(102, 102, 102, 0.5)",
  },

  /**
   * 기존 코드에 있던, 위 회색과 거의 같은 색. 화면을 그대로 두려고 값을 유지한다.
   * 디자인 확인 후 오른쪽 토큰으로 합치면 된다 (합치면 화면이 아주 조금 바뀜 → test:visual:update).
   */
  nearGray: {
    /** → gray900 (#333333) */
    x3D3D3D: "#3D3D3D",
    /** → gray800 (#666666) */
    x616161: "#616161",
    /** → gray500 (#8C8C8C) */
    x8F8F8F: "#8F8F8F",
    /** → gray500 (#8C8C8C). 예전 Gray7 값, 흰 배경 대비 2.84:1이라 글자에는 쓰지 않는다 */
    x999999: "#999999",
    /** → gray300 (#DADADA) */
    xD9D9D9: "#D9D9D9",
    /** → gray300 (#DADADA) */
    xDDDDDD: "#DDDDDD",
    /** → gray250 (#E4E4E4) */
    xE2E2E2: "#E2E2E2",
    /** → gray200 (#EEEEEE) */
    xF1F1F1: "#F1F1F1",
    /** → gray100 (#F7F7F7) */
    xF5F5F5: "#F5F5F5",
  },
} as const

/**
 * 글자 크기 (rem: 사용자가 브라우저 기본 글자 크기를 키우면 함께 커진다. 기본 16px 기준 px 병기)
 * 이름은 Typography.tsx에 적혀 있던 단계를 따른다.
 */
const size = {
  /** 10px */
  labelXSmall: ".625rem",
  /** 11px */
  labelSmall: ".6875rem",
  /** 12px */
  labelMedium: ".75rem",
  /** 14px */
  titleSmall: ".875rem",
  /** 16px */
  titleMedium: "1rem",
  /** 18px */
  titleMediumLarge: "1.125rem",
  /** 20px */
  titleLargeSmall: "1.25rem",
  /** 22px */
  titleLarge: "1.375rem",
  /** 24px */
  headlineSmall: "1.5rem",
  /** 32px */
  headlineLarge: "2rem",
} as const

const weight = {
  light: 200,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const

export const font = { size, weight } as const
