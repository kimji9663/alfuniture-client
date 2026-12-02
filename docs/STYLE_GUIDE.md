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
- **`palette.nearGray.*`는 새 코드에 쓰지 않습니다.** 예전 코드에 있던, 위 회색과 거의 같은 색입니다. 화면을 그대로 두려고 남겨 두었고, 디자인 확인 후 합칠 예정입니다.
- **예외: 한 곳에서만 쓰는 장식용 크기**(큰 숫자 40~55px 등)는 그 자리에 직접 적어도 됩니다. 두 곳 이상에서 쓰게 되면 토큰으로 옮깁니다.
- **상품 색상 견본**(`src/data`의 `colors` 배열)은 디자인 값이 아니라 상품 정보라서 토큰에 넣지 않습니다.

## 2. 어디에 쓰나

(3단계 정리 PR에서 채웁니다: `sx` / MUI `styled` / 인라인 `style` 구분)

## 3. 화면이 바뀌지 않았는지 확인

스타일 코드를 정리할 때는 `npm run test:visual`로 화면이 픽셀까지 같은지 확인합니다. 화면을 의도적으로 바꿨다면 `npm run test:visual:update`로 기준 이미지를 새로 만들고, PR에 바뀐 이미지를 함께 올립니다.
