import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ModuleCarousel } from "@/components/jornada/module-carousel";

const images = ["https://example.com/mod-01.webp", "https://example.com/mod-02.webp"];

describe("ModuleCarousel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("navigates forward and backward with the arrows", () => {
    render(<ModuleCarousel images={images} group={1} paused />);

    fireEvent.click(screen.getByRole("button", { name: "Próximo módulo" }));
    expect(screen.getByRole("img")).toHaveAttribute("src", images[1]);

    fireEvent.click(screen.getByRole("button", { name: "Módulo anterior" }));
    expect(screen.getByRole("img")).toHaveAttribute("src", images[0]);
  });

  it("advances every second while autoplay is active", () => {
    render(<ModuleCarousel images={images} group={1} paused={false} />);

    act(() => {
      void vi.advanceTimersByTime(1000);
    });

    expect(screen.getByRole("img")).toHaveAttribute("src", images[1]);
  });

  it("does not advance while paused", () => {
    render(<ModuleCarousel images={images} group={1} paused />);

    act(() => {
      void vi.advanceTimersByTime(3000);
    });

    expect(screen.getByRole("img")).toHaveAttribute("src", images[0]);
  });
});
