import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CountUp } from "./count-up";

class MockIntersectionObserver {
  callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    observerInstances.push(this);
  }

  observe() {}
  disconnect() {}
  unobserve() {}
}

let observerInstances: MockIntersectionObserver[] = [];
let rafCallback: FrameRequestCallback | null = null;

function fireIntersecting(isIntersecting: boolean) {
  const [instance] = observerInstances;
  act(() => {
    instance.callback(
      [{ isIntersecting } as IntersectionObserverEntry],
      instance as unknown as IntersectionObserver,
    );
  });
}

function stubMatchMedia(matches: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

beforeEach(() => {
  observerInstances = [];
  rafCallback = null;
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    rafCallback = cb;
    return 1;
  });
  vi.stubGlobal("cancelAnimationFrame", () => {});
  stubMatchMedia(false);
  vi.spyOn(performance, "now").mockReturnValue(0);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("CountUp", () => {
  it("마운트 직후(교차 전)에는 최종값을 그대로 보여준다 — hydration 불일치 방지", () => {
    render(<CountUp value={22} />);
    expect(screen.getByText("22")).toBeInTheDocument();
  });

  it("suffix를 값 뒤에 붙인다", () => {
    render(<CountUp value={0} suffix="%" />);
    expect(screen.getByText("0%")).toBeInTheDocument();
  });

  it("뷰포트에 들어오면 0에서 시작해 최종값까지 올라간다", () => {
    render(<CountUp value={22} durationMs={1000} />);

    fireIntersecting(true);
    expect(screen.getByText("0")).toBeInTheDocument();

    act(() => {
      rafCallback?.(1000);
    });
    expect(screen.getByText("22")).toBeInTheDocument();
  });

  it("교차하지 않으면 0으로 리셋하지 않는다", () => {
    render(<CountUp value={22} />);
    fireIntersecting(false);
    expect(screen.getByText("22")).toBeInTheDocument();
  });

  it("prefers-reduced-motion이면 애니메이션을 걸지 않는다", () => {
    stubMatchMedia(true);
    render(<CountUp value={22} />);
    expect(observerInstances).toHaveLength(0);
    expect(screen.getByText("22")).toBeInTheDocument();
  });
});
