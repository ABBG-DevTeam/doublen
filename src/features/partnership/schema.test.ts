import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { partnershipInquirySchema } from "./schema";

/**
 * 폼 스키마(Zod)와 DB의 CHECK 제약은 **같은 상한**이어야 한다.
 *
 * 어긋나면 어느 쪽으로도 손해다:
 * - Zod가 더 느슨하면: 앱이 통과시킨 값을 DB가 거절해 파트너는 "Something
 *   went wrong"만 보고, 문의는 통째로 유실된다. 서버 로그를 안 보면 유실된
 *   줄도 모른다.
 * - Zod가 더 빡빡하면: DB가 받아줄 멀쩡한 입력을 폼이 먼저 거절한다.
 *
 * 그래서 숫자를 여기 하드코딩하지 않고 **SQL 파일에서 읽어와** 검사한다.
 * 마이그레이션만 고치고 스키마를 안 고치면 이 테스트가 깨진다.
 */
const MIGRATION = readFileSync(
  path.join(
    process.cwd(),
    "supabase",
    "migrations",
    "0001_partnership_inquiries.sql",
  ),
  "utf8",
);

/** `check (char_length(email) between 1 and 254)` / `... <= 120` 양쪽을 읽는다. */
function limitFromMigration(column: string): number {
  const pattern = new RegExp(
    `char_length\\(${column}\\)\\s*(?:between\\s+\\d+\\s+and\\s+|<=\\s*)(\\d+)`,
    "i",
  );
  const found = MIGRATION.match(pattern);
  if (!found) {
    throw new Error(
      `마이그레이션에서 ${column}의 길이 제약을 못 찾았다. SQL 구조가 바뀌었다면 이 테스트도 함께 고친다.`,
    );
  }
  return Number(found[1]);
}

const LIMITS = {
  market: limitFromMigration("market"),
  email: limitFromMigration("email"),
  company: limitFromMigration("company"),
  message: limitFromMigration("message"),
};

const valid = {
  market: "Southeast Asia",
  email: "partner@example.com",
  company: "",
  message: "",
};

/** 정확히 n자인 이메일을 만든다 (형식은 유지). */
const emailOfLength = (n: number) =>
  "a".repeat(n - "@example.com".length) + "@example.com";

describe("partnershipInquirySchema", () => {
  it("유효한 입력을 통과시킨다 (선택 항목은 비어 있어도 된다)", () => {
    expect(partnershipInquirySchema.safeParse(valid).success).toBe(true);
  });

  it("market이 비면 거절한다", () => {
    // <select>가 플레이스홀더인 채 제출되면 actions.ts가 ""로 넘긴다.
    const result = partnershipInquirySchema.safeParse({ ...valid, market: "" });
    expect(result.success).toBe(false);
  });

  it("이메일 형식이 아니면 거절한다", () => {
    const result = partnershipInquirySchema.safeParse({
      ...valid,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  describe("DB CHECK 제약과 같은 경계에서 갈린다", () => {
    it.each([
      ["market", LIMITS.market],
      ["company", LIMITS.company],
      ["message", LIMITS.message],
    ])("%s는 %i자까지 받고 그 이상은 거절한다", (field, limit) => {
      const atLimit = { ...valid, [field]: "a".repeat(limit) };
      const overLimit = { ...valid, [field]: "a".repeat(limit + 1) };

      expect(
        partnershipInquirySchema.safeParse(atLimit).success,
        `${field} ${limit}자는 DB가 받으므로 폼도 받아야 한다`,
      ).toBe(true);
      expect(
        partnershipInquirySchema.safeParse(overLimit).success,
        `${field} ${limit + 1}자는 DB가 거절하므로 폼이 먼저 막아야 한다`,
      ).toBe(false);
    });

    it(`email은 ${LIMITS.email}자까지 받고 그 이상은 거절한다`, () => {
      expect(
        partnershipInquirySchema.safeParse({
          ...valid,
          email: emailOfLength(LIMITS.email),
        }).success,
      ).toBe(true);
      expect(
        partnershipInquirySchema.safeParse({
          ...valid,
          email: emailOfLength(LIMITS.email + 1),
        }).success,
      ).toBe(false);
    });
  });
});
