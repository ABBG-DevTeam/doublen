import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("클래스를 공백으로 이어붙인다", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("falsy 값을 버린다", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });

  // 센서는 "좋은 포맷 확인"이 아니라 "나쁜 작업 거부"여야 한다.
  // 조건이 거짓일 때 클래스가 새어나가지 않는지를 검사한다.
  it("조건이 거짓이면 그 클래스를 넣지 않는다", () => {
    const isActive = false;
    expect(cn("base", isActive && "active")).not.toContain("active");
  });
});
