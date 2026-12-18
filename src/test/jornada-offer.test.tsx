import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { JornadaPage } from "@/components/jornada/jornada-page";
import {
  CHECKOUT_URL,
  MAIN_VIDEO_URL,
  TESTIMONIAL_VIDEO_URL,
} from "@/components/jornada/data";

function renderPage() {
  render(<JornadaPage />);
}

describe("Jornada Holística offer", () => {
  it("shows the monthly price of R$ 45,90", () => {
    renderPage();

    expect(screen.getByText("R$ 45,90/mês")).toBeInTheDocument();
  });

  it("sends the checkout button to the Cakto payment page", () => {
    renderPage();

    expect(
      screen.getByRole("link", { name: /sim, quero me inscrever agora/i }),
    ).toHaveAttribute("href", CHECKOUT_URL);
    expect(CHECKOUT_URL).toBe("https://pay.cakto.com.br/wsdsjej_1481336");
  });

  it("leaves the footer menu items without links", () => {
    renderPage();

    const footer = screen.getByRole("contentinfo");
    expect(footer.querySelectorAll("a")).toHaveLength(0);
    expect(footer.textContent).toContain("VER TODOS OS PRODUTOS");
    expect(footer.textContent).toContain("Política de Privacidade");
  });

  it("states a secure purchase with 7 days to return", () => {
    renderPage();

    expect(
      screen.getByText("Compra 100% segura e 7 dias de devolução"),
    ).toBeInTheDocument();
  });

  it("puts a button under the main video that jumps to the price", () => {
    renderPage();

    expect(
      screen.getByRole("link", { name: /quero começar agora/i }),
    ).toHaveAttribute("href", "#planos");
  });

  it("opens the main video and the testimonial on YouTube", () => {
    renderPage();

    expect(
      screen.getByRole("link", { name: /assistir vídeo de apresentação no youtube/i }),
    ).toHaveAttribute("href", MAIN_VIDEO_URL);
    expect(
      screen.getByRole("link", { name: /assistir depoimento/i }),
    ).toHaveAttribute("href", TESTIMONIAL_VIDEO_URL);
  });

  it("credits WebHolos in the footer", () => {
    renderPage();

    const footer = screen.getByRole("contentinfo");
    expect(footer.textContent).toContain("© WebHolos");
    expect(footer.textContent).not.toContain("WebHoje");
  });
});
