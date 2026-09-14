import type { MetadataRoute } from "next";
import { SITE_URL } from "@/shared/lib/env";

/**
 * 숨길 것이 없는 공개 마케팅 사이트라 전면 허용한다. 내부 전용 경로가
 * 생기면 여기 disallow를 추가한다.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", SITE_URL).toString(),
  };
}
