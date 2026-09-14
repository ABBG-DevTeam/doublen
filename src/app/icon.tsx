import { ImageResponse } from "next/og";
import { OG_COLORS } from "@/shared/constants/brand-colors";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/**
 * 파비콘. `create-next-app`의 기본 Next 로고를 대체한다.
 *
 * 로고 벡터 원본이 없어(DESIGN.md "알려진 공백") 헤더 워드마크와 같은 원칙으로
 * 타입 기반 마크를 쓴다 — 검정 바탕에 흰 "NN"(Double N). 에셋을 받으면 이
 * 파일을 지우고 `icon.png`(또는 svg)로 교체하면 된다.
 */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: OG_COLORS.black,
        color: OG_COLORS.onBlack,
        fontSize: 34,
        fontWeight: 700,
        letterSpacing: "-0.05em",
      }}
    >
      NN
    </div>,
    size,
  );
}
