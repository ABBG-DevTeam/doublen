import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import type { SitePopup as SitePopupData } from "@/features/site-popup/types";
import { SitePopup } from "./site-popup";

const popup: SitePopupData = {
  id: "popup-1",
  title: "Grand opening",
  bodyHtml: "<p>Join us this weekend.</p>",
  linkUrl: "/partnership",
  linkLabel: "Learn more",
};

const popup2: SitePopupData = {
  id: "popup-2",
  title: "Second announcement",
  bodyHtml: "<p>More news.</p>",
  linkUrl: null,
  linkLabel: null,
};

beforeEach(() => {
  sessionStorage.clear();
  localStorage.clear();
});

describe("SitePopup", () => {
  it("활성 팝업이 없으면 아무것도 렌더하지 않는다", () => {
    render(<SitePopup popups={[]} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("아직 본 적 없는 팝업은 열린 채로 렌더한다", () => {
    render(<SitePopup popups={[popup]} />);
    const dialog = screen.getByRole("dialog", { hidden: true });
    expect(dialog).not.toHaveAttribute("hidden");
    expect(screen.getByText("Grand opening")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Learn more" })).toHaveAttribute(
      "href",
      "/partnership",
    );
  });

  it("이미 세션에서 본 팝업은 처음부터 닫힌 채로 렌더한다", () => {
    sessionStorage.setItem("dn-popup-seen:popup-1", "1");
    render(<SitePopup popups={[popup]} />);
    expect(screen.getByRole("dialog", { hidden: true })).toHaveAttribute(
      "hidden",
    );
  });

  it("닫기 버튼을 누르면 닫히고 세션에 기록한다", () => {
    render(<SitePopup popups={[popup]} />);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));

    expect(screen.getByRole("dialog", { hidden: true })).toHaveAttribute(
      "hidden",
    );
    expect(sessionStorage.getItem("dn-popup-seen:popup-1")).toBe("1");
  });

  it("Esc로 닫으면 세션에 기록한다", () => {
    render(<SitePopup popups={[popup]} />);
    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.getByRole("dialog", { hidden: true })).toHaveAttribute(
      "hidden",
    );
    expect(sessionStorage.getItem("dn-popup-seen:popup-1")).toBe("1");
  });

  it("스크림을 클릭하면 닫힌다", () => {
    const { container } = render(<SitePopup popups={[popup]} />);
    const scrim = container.querySelector('[aria-hidden="true"][data-open]');
    fireEvent.click(scrim!);

    expect(screen.getByRole("dialog", { hidden: true })).toHaveAttribute(
      "hidden",
    );
  });

  it("CTA를 누르면 닫힘으로 기록된다(이동은 jsdom에서 막지 않는다)", () => {
    render(<SitePopup popups={[popup]} />);
    fireEvent.click(screen.getByRole("link", { name: "Learn more" }));

    expect(sessionStorage.getItem("dn-popup-seen:popup-1")).toBe("1");
  });

  it("CTA는 새 탭에서 연다", () => {
    render(<SitePopup popups={[popup]} />);
    const link = screen.getByRole("link", { name: "Learn more" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("링크가 없는 팝업은 CTA를 렌더하지 않는다", () => {
    render(
      <SitePopup popups={[{ ...popup, linkUrl: null, linkLabel: null }]} />,
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("CTA 유무와 무관하게 하단 줄이 같은 최소 높이를 갖는다(컨트롤 위치가 밀리지 않도록)", () => {
    const { rerender } = render(
      <SitePopup popups={[{ ...popup, linkUrl: null, linkLabel: null }]} />,
    );
    const footerRowWithoutCta = screen
      .getByRole("checkbox", { name: "Don't show again today" })
      .closest("label")!.parentElement;
    expect(footerRowWithoutCta).toHaveClass("min-h-[2.875rem]");

    rerender(<SitePopup popups={[popup]} />);
    const footerRowWithCta = screen
      .getByRole("checkbox", { name: "Don't show again today" })
      .closest("label")!.parentElement;
    expect(footerRowWithCta).toHaveClass("min-h-[2.875rem]");
  });

  it("'오늘 하루 보지 않기'를 체크하고 닫으면 localStorage에 자정까지의 시각을 남긴다", () => {
    render(<SitePopup popups={[popup]} />);
    fireEvent.click(
      screen.getByRole("checkbox", { name: "Don't show again today" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Close" }));

    const stored = localStorage.getItem("dn-popup-hidden-until:popup-1");
    expect(stored).not.toBeNull();
    expect(Number(stored)).toBeGreaterThan(Date.now());
  });

  it("체크하지 않고 닫으면 localStorage에 아무것도 남기지 않는다", () => {
    render(<SitePopup popups={[popup]} />);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));

    expect(localStorage.getItem("dn-popup-hidden-until:popup-1")).toBeNull();
  });

  it("당일 숨김이 걸려 있으면 새 세션(sessionStorage 비움)에서도 닫힌 채로 렌더한다", () => {
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    localStorage.setItem(
      "dn-popup-hidden-until:popup-1",
      String(midnight.getTime()),
    );

    render(<SitePopup popups={[popup]} />);
    expect(screen.getByRole("dialog", { hidden: true })).toHaveAttribute(
      "hidden",
    );
  });

  it("당일 숨김 시각이 지났으면 무시하고 연다", () => {
    localStorage.setItem(
      "dn-popup-hidden-until:popup-1",
      String(Date.now() - 1000),
    );

    render(<SitePopup popups={[popup]} />);
    expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute(
      "hidden",
    );
  });

  describe("여러 개가 활성일 때(캐러셀)", () => {
    it("첫 번째 팝업과 페이지네이션을 보여준다", () => {
      render(<SitePopup popups={[popup, popup2]} />);
      expect(screen.getByText("Grand opening")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Go to announcement 1 of 2" }),
      ).toHaveAttribute("aria-current", "true");
      expect(
        screen.getByRole("button", { name: "Go to announcement 2 of 2" }),
      ).not.toHaveAttribute("aria-current");
    });

    it("다음 버튼을 누르면 두 번째 팝업으로 넘어간다", () => {
      render(<SitePopup popups={[popup, popup2]} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Next announcement" }),
      );
      expect(screen.getByText("Second announcement")).toBeInTheDocument();
      expect(screen.queryByText("Grand opening")).not.toBeInTheDocument();
    });

    it("페이지네이션 점을 클릭하면 그 슬라이드로 바로 간다", () => {
      render(<SitePopup popups={[popup, popup2]} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Go to announcement 2 of 2" }),
      );
      expect(screen.getByText("Second announcement")).toBeInTheDocument();
    });

    it("닫으면 캐러셀에 보이던 팝업 전부를 세션에 기록한다", () => {
      render(<SitePopup popups={[popup, popup2]} />);
      fireEvent.click(screen.getByRole("button", { name: "Close" }));

      expect(sessionStorage.getItem("dn-popup-seen:popup-1")).toBe("1");
      expect(sessionStorage.getItem("dn-popup-seen:popup-2")).toBe("1");
      expect(screen.getByRole("dialog", { hidden: true })).toHaveAttribute(
        "hidden",
      );
    });

    it("하나만 이미 세션에서 본 것이면 나머지 하나만 단일 팝업으로 보여준다", () => {
      sessionStorage.setItem("dn-popup-seen:popup-1", "1");
      render(<SitePopup popups={[popup, popup2]} />);

      expect(screen.getByText("Second announcement")).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Next announcement" }),
      ).not.toBeInTheDocument();
    });
  });
});
