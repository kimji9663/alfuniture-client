# 스타일 가이드

2026-12-01 정리 시작 ([IMPROVEMENTS.md 13번](IMPROVEMENTS.md#13-스타일-통일-2026-12-01)). 새 코드는 이 규칙을 따릅니다.

## 1. 값은 토큰으로

색·글자 크기·굵기는 `src/styles/tokens.ts`에서 가져옵니다. 코드에 `#333`, `"14px"`, `"bold"`를 직접 쓰지 않습니다.

```tsx
import { palette, font } from "../styles/tokens"

<Box sx={{ color: palette.gray900, fontSize: font.size.titleSmall, fontWeight: font.weight.bold }} />
const Line = styled(Box)({ borderBottom: `1px solid ${palette.gray300}` })
```

| 토큰 | 값 | 쓰임 |
| --- | --- | --- |
| `palette.gray900` | #333333 | 기본 글자 |
| `palette.gray800` | #666666 | |
| `palette.gray700` | #707070 | 보조 글자 (흰 배경 대비 4.95:1) |
| `palette.gray500` | #8C8C8C | 아이콘·체크 해제 표시 (비텍스트 3:1) |
| `palette.gray300` | #DADADA | 구분선·테두리 |
| `palette.ink` | #242223 | 진한 배경·버튼 |
| `palette.error` | #D32F2F | 오류·강조 빨강 |
| `palette.alpha.*` | rgba | 반투명 배경·그라데이션 |
| `font.size.*` | rem | labelXSmall(10px) ~ headlineLarge(32px) |
| `font.weight.*` | 숫자 | light 200 · regular 400 · medium 500 · semibold 600 · bold 700 |

- **글자 크기는 rem**입니다. 사용자가 브라우저 기본 글자 크기를 키우면 함께 커집니다.
- **글자색은 대비 기준을 지킵니다.** 흰 배경 위 글자는 `gray700`보다 연하게 쓰지 않습니다 (4.5:1).
- **`palette.nearGray.*`는 새 코드에 쓰지 않습니다.** 예전 코드에 있던, 위 회색과 거의 같은 색입니다. 화면을 바꾸지 않으려고 그대로 두기로 했습니다 (2026-12-02 결정).
- **예외: 한 곳에서만 쓰는 장식용 크기**(큰 숫자 40~55px 등)는 그 자리에 직접 적어도 됩니다. 두 곳 이상에서 쓰게 되면 토큰으로 옮깁니다.
- **상품 색상 견본**(`src/data`의 `colors` 배열)은 디자인 값이 아니라 상품 정보라서 토큰에 넣지 않습니다.

## 2. 어디에 쓰나

| 경우 | 방법 | 예 |
| --- | --- | --- |
| 한 곳에서만 쓰는 스타일 | `sx` | `<Box sx={{ mt: 2, color: palette.gray700 }}>` |
| 여러 곳에서 다시 쓰는 스타일 | MUI `styled` (`@mui/material/styles`)로 컴포넌트를 만들어 `*.styles.ts`에 둔다 | `export const Line = styled(Box)({ ... })` |
| 페이지 전역 규칙 (MUI 모달 크기 등) | MUI `GlobalStyles` | 상품 상세의 `.MuiModal-root` 너비 |
| 리셋·기본 글꼴 | `src/index.css` | |

- **인라인 `style={{}}`은 쓰지 않습니다.** 렌더링 중 계산하는 값도 `sx`에 넣을 수 있습니다 (`sx={{ opacity: soldOut ? 0.5 : 1 }}`).
- **MUI가 아닌 요소에 스타일을 줄 때**는 `Box`의 `component`로 감쌉니다.
  - `<Box component="img" src={...} sx={{ width: "100%" }} />`
  - `<Box component={Link} to="/cart" sx={{ textDecoration: "none" }}>`
  - SVG 아이콘도 같은 방식입니다: `<Box component={IconX} sx={...} />`
- **예외: Swiper.** `Swiper`·`SwiperSlide`는 `style`을 그대로 씁니다. Swiper는 직접 자식이 `SwiperSlide` 컴포넌트인지 보고 슬라이드를 찾는데, `Box`로 감싸면 슬라이드를 찾지 못해 화면이 깨집니다 (2026-12-02 스크린샷 비교로 발견).
- **이미 있는 공용 스타일 컴포넌트를 먼저 찾아 씁니다.** 같은 모양을 화면마다 새로 만들지 않습니다.
  - `src/styles/buttons.styles.ts`: `PrimaryButton`, `SecondaryButton` 등
  - `src/styles/checkbox.styles.ts`: `CustomCheckbox`, `RectCheckbox`, `AgreeCheckbox`(약관 동의) 등
  - `src/styles/form.styles.ts`: `InputButtonRow`(입력칸 + 버튼 한 줄)
  - `src/components/Box.tsx`, `src/components/Typography.tsx`: 자주 쓰는 배치·글자 스타일
- **`@emotion/styled`, `@emotion/react`의 `css`·`Global`은 직접 쓰지 않습니다.** MUI가 내부에서 Emotion을 쓰므로 패키지는 남아 있지만, 코드에서는 MUI의 `styled`·`sx`·`GlobalStyles`만 씁니다.

### `sx`의 숫자는 `style`과 뜻이 다릅니다

`style`을 `sx`로 옮기거나 `sx`에 숫자를 쓸 때 주의합니다.

| 속성 | `style={{ ... }}` | `sx={{ ... }}` |
| --- | --- | --- |
| `margin: 2`, `p: 1` | 2px | **16px**, **8px** (테마 간격 ×8) |
| `width: 0.5` | 0.5px | **50%** (1 이하는 비율) |
| `borderRadius: 1` | 1px | **4px** (×4) |

헷갈리지 않도록 크기는 `"16px"`처럼 단위를 붙여 쓰거나, 간격은 의도적으로 테마 단위(`mt: 2` = 16px)를 씁니다.

## 3. 화면이 바뀌지 않았는지 확인

스타일 코드를 정리할 때는 `npm run test:visual`로 화면이 픽셀까지 같은지 확인합니다. 화면을 의도적으로 바꿨다면 `npm run test:visual:update`로 기준 이미지를 새로 만들고, PR에 바뀐 이미지를 함께 올립니다.
