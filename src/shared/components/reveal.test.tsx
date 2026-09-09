import { act, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Reveal } from "./reveal";

class MockIntersectionObserver {
  callback: IntersectionObserverCallback;
  disconnected = false;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    observerInstances.push(this);
  }

  observe() {}
  unobserve() {}
  disconnect() {
    this.disconnected = true;
  }
}

let observerInstances: MockIntersectionObserver[] = [];

/** 실제 IntersectionObserver가 주는 entry의 최소 형태를 흉내낸다. */
function fire(isIntersecting: boolean, top: number) {
  const [instance] = observerInstances;
  act(() => {
    instance.callback(
      [
        {
          isIntersecting,
          boundingClientRect: { top } as DOMRectReadOnly,
        } as IntersectionObserverEntry,
      ],
      instance as unknown as IntersectionObserver,
    );
  });
}

beforeEach(() => {
  observerInstances = [];
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
});

describe("Reveal", () => {
  it("처음에는 숨김 상태로 렌더된다", () => {
    render(
      <Reveal>
        <p>본문</p>
      </Reveal>,
    );
    expect(screen.getByText("본문").parentElement).toHaveAttribute(
      "data-revealed",
      "false",
    );
  });

  it("뷰포트에 들어오면 노출한다", () => {
    render(
      <Reveal>
        <p>본문</p>
      </Reveal>,
    );
    fire(true, 300);
    expect(screen.getByText("본문").parentElement).toHaveAttribute(
      "data-revealed",
      "true",
    );
  });

  it("이미 지나쳐 위로 올라간 요소도 노출한다", () => {
    // 앵커 진입·스크롤 복원·빠른 스크롤로 요소를 건너뛰면 교차 이벤트가 오지
    // 않는다. 이 분기가 없으면 콘텐츠가 opacity:0으로 영영 남는다.
    render(
      <Reveal>
        <p>본문</p>
      </Reveal>,
    );
    fire(false, -500);
    expect(screen.getByText("본문").parentElement).toHaveAttribute(
      "data-revealed",
      "true",
    );
  });

  it("아직 아래에 있는 요소는 숨긴 채로 둔다", () => {
    render(
      <Reveal>
        <p>본문</p>
      </Reveal>,
    );
    fire(false, 900);
    expect(screen.getByText("본문").parentElement).toHaveAttribute(
      "data-revealed",
      "false",
    );
  });

  it("교차 이벤트 없이 스크롤로 지나쳐도 노출한다", () => {
    // IntersectionObserver는 교차 비율이 0에서 0으로 유지되면 콜백을 주지
    // 않는다 — 뷰포트 아래 요소를 한 프레임에 지나쳐 위로 보내면 그렇게 된다.
    render(
      <Reveal>
        <p>본문</p>
      </Reveal>,
    );
    const block = screen.getByText("본문").parentElement!;
    vi.spyOn(block, "getBoundingClientRect").mockReturnValue({
      top: -300,
    } as DOMRect);

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    expect(block).toHaveAttribute("data-revealed", "true");
  });

  it("한 번 노출되면 관찰을 끊는다", () => {
    render(
      <Reveal>
        <p>본문</p>
      </Reveal>,
    );
    fire(true, 100);
    expect(observerInstances[0].disconnected).toBe(true);
  });

  it("immediate는 관찰 없이 다음 프레임에 노출한다", async () => {
    render(
      <Reveal immediate>
        <p>히어로</p>
      </Reveal>,
    );

    // opacity:0을 한 프레임 그린 뒤 켜야 transition이 실제로 재생된다.
    await act(async () => {
      await new Promise((resolve) =>
        requestAnimationFrame(() => resolve(null)),
      );
      await new Promise((resolve) =>
        requestAnimationFrame(() => resolve(null)),
      );
    });

    expect(screen.getByText("히어로").parentElement).toHaveAttribute(
      "data-revealed",
      "true",
    );
    // 히어로는 첫 화면에 있으므로 관찰자를 만들 이유가 없다.
    expect(observerInstances).toHaveLength(0);
  });

  it("as=li면 리스트 안에서 유효한 자식으로 렌더된다", () => {
    render(
      <ul>
        <Reveal as="li" delayMs={160}>
          <p>항목</p>
        </Reveal>
      </ul>,
    );
    const item = screen.getByText("항목").parentElement;
    expect(item?.tagName).toBe("LI");
    expect(item).toHaveStyle({ "--reveal-delay": "160ms" });
  });
});
