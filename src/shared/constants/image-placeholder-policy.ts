/**
 * blur 플레이스홀더를 **일부러 쓰지 않는** 자산과 그 이유.
 *
 * `next/image`의 `placeholder="blur"`는 `blurDataURL`을 컨테이너 전체에
 * `background-size: cover`로 깔고 흐리게 만든다. 그래서 판단 기준은
 * "투명 배경인가"가 아니라 **blur가 실제 이미지와 겹치는가**다.
 *
 * - **컨테이너 비율 = 이미지 비율이고 패딩이 없으면** 투명 컷아웃에도 쓴다.
 *   간판(856×263)이 그 경우다 — 쓰는 두 곳 모두 `aspect-[856/263]`이고
 *   패딩이 없어 blur가 이미지와 정확히 겹친다.
 * - **비율이 다르거나 패딩이 있으면** 쓰지 않는다. cover로 깔린 blur가
 *   이미지 밖으로 삐져나와 후광이 생긴다.
 *
 * 여기 적힌 자산은 `bg-muted-softer` 박스가 스켈레톤 역할을 한다.
 * `image-placeholders.test.ts`가 이유 없이 추가되는 것을 막는다.
 */
export const NO_BLUR_PLACEHOLDER: Readonly<Record<string, string>> = {
  "/photos/dish-hero.png":
    "646×963(2:3) 컷아웃인데 컨테이너가 aspect-[4/3]/[4/5]/[2/3]로 제각각이고 p-4/p-6 패딩까지 있다 — blur가 어긋나 후광이 생긴다. 홈에서는 priority라 플레이스홀더가 보일 틈도 없다",
};
