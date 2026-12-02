import { RefObject, useCallback, useLayoutEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * 문서를 새로 불러올 때마다 바뀌는 값.
 * React Router는 처음 불러온 기록 항목의 key를 항상 "default"로 둔다. 그대로 쓰면 다른 때 새로 들어온 /shop이
 * 예전에 저장한 위치로 복원되므로, 그 항목만 이 값을 붙여 구분한다 (뒤로 가기로 같은 항목에 돌아오면 같은 값).
 */
const documentLoadId = Math.random().toString(36).slice(2)
const keyFor = (locationKey: string) =>
  `alfuniture:scroll:${locationKey === "default" ? `default-${documentLoadId}` : locationKey}`

/**
 * 안쪽 스크롤 상자의 위치를 기억했다가, 같은 기록(뒤로 가기)으로 돌아오면 되돌린다.
 *
 * 이 앱의 목록은 페이지가 아니라 높이를 정한 상자 안에서 스크롤되어서 브라우저의 기본 스크롤 복원이 동작하지 않는다.
 * 기록 항목마다 고유한 location.key로 저장하므로, 새로 들어온 경우(다른 key)에는 맨 위에서 시작한다.
 *
 *   const ref = useRef<HTMLDivElement>(null)
 *   const onScroll = useScrollRestoration(ref)
 *   <Box ref={ref} onScroll={onScroll} sx={{ overflow: "auto" }}>
 *
 * 내용 높이가 처음 그릴 때 정해져 있어야 정확히 돌아간다 (이미지는 aspect-ratio로 자리를 잡아 둔다).
 */
export function useScrollRestoration(ref: RefObject<HTMLElement | null>) {
  const { key } = useLocation()

  useLayoutEffect(() => {
    let saved: string | null = null
    try {
      saved = window.sessionStorage.getItem(keyFor(key))
    } catch {
      // 저장소를 쓸 수 없는 환경: 복원 없이 맨 위에서 시작
    }
    if (ref.current && saved) ref.current.scrollTop = Number(saved) || 0
  }, [key, ref])

  // 화면을 떠난 뒤에는 상자가 문서에서 빠져 scrollTop을 읽을 수 없으므로 스크롤할 때마다 저장한다
  return useCallback(() => {
    if (!ref.current) return
    try {
      window.sessionStorage.setItem(keyFor(key), String(Math.round(ref.current.scrollTop)))
    } catch {
      // 저장 실패는 무시 (복원만 안 될 뿐)
    }
  }, [key, ref])
}
