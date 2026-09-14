import type { MetadataRoute } from "next";
import { SITEMAP_ROUTES } from "@/shared/constants/routes";
import { SITE_URL } from "@/shared/lib/env";

/**
 * 정적 마케팅 사이트라 경로 목록이 곧 사이트맵이다. 우선순위는 이 사이트의
 * 목표를 그대로 반영한다 — partnership이 핵심 전환 경로이므로 홈과 같은 1.0.
 */
const PRIORITY: Record<string, number> = {
  "/": 1,
  "/partnership": 1,
  "/about": 0.8,
  "/brands": 0.8,
  "/system": 0.8,
  "/contact": 0.6,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return SITEMAP_ROUTES.map((route) => ({
    url: new URL(route, SITE_URL).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority: PRIORITY[route] ?? 0.5,
  }));
}
