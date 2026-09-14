import { ImageResponse } from "next/og";
import { OG_COLORS } from "@/shared/constants/brand-colors";
import { COMPANY } from "@/shared/constants/company";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Double N Corporation — Korean F&B brands, built to travel. 27 stores, 0% closure rate.";

/**
 * 링크 공유용 OG 이미지. 이 사이트의 주 유통 경로가 "파트너에게 링크를
 * 보내는 것"이라 미리보기가 비어 있으면 손해가 크다.
 *
 * 디자인은 사이트의 검정 밴드를 그대로 옮겼다 — 사진 에셋이 고해상도가
 * 아니라(DESIGN.md "알려진 공백") 타이포그래피만으로 구성한다. 폐업률 0%만
 * ember로 강조하는 stat-band 규칙도 동일하게 지킨다.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: OG_COLORS.black,
        color: OG_COLORS.onBlack,
        padding: 72,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: "-0.02em",
        }}
      >
        {COMPANY.nameEn}
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          maxWidth: 900,
        }}
      >
        Korean F&B brands, built to travel.
      </div>

      <div style={{ display: "flex", alignItems: "baseline" }}>
        <div
          style={{ display: "flex", alignItems: "baseline", marginRight: 56 }}
        >
          <span style={{ fontSize: 56, fontWeight: 700 }}>27</span>
          <span
            style={{
              fontSize: 24,
              marginLeft: 14,
              color: OG_COLORS.onBlackMuted,
            }}
          >
            stores in operation
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline" }}>
          <span
            style={{ fontSize: 56, fontWeight: 700, color: OG_COLORS.ember }}
          >
            0%
          </span>
          <span
            style={{
              fontSize: 24,
              marginLeft: 14,
              color: OG_COLORS.onBlackMuted,
            }}
          >
            closure rate
          </span>
        </div>
      </div>
    </div>,
    size,
  );
}
