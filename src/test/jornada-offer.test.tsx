import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { JornadaPage } from "@/components/jornada/jornada-page";
import {
  CHECKOUT_URL,
} from "@/components/jornada/data";

function renderPage() {
  render(<JornadaPage />);
}

describe("Jornada Holística offer", () => {
  it("shows R$ 35,90 as a one-time payment without monthly fees", () => {
    renderPage();

    expect(screen.getByText("R$ 35,90")).toBeInTheDocument();
    expect(screen.getByText("Pagamento único. Sem mensalidades.")).toBeInTheDocument();
  });

  it("sends the checkout button to the Cakto payment page", () => {
    renderPage();

    expect(
      screen.getByRole("link", { name: /quero garantir minha oferta/i }),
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

  it("plays the main video inside the page only after clicking", () => {
    renderPage();
    expect(document.querySelectorAll("iframe")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Assistir vídeo de apresentação" }));
    expect(screen.getByTitle("Assistir vídeo de apresentação")).toHaveAttribute("src", "https://www.youtube.com/embed/R6XdF6KyZD4?autoplay=1&controls=1&playsinline=1&rel=0&hl=pt");
  });

  it("plays the testimonial in place with controls and fullscreen", () => {
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: "Assistir depoimento do Curso Formação Jornada Holística" }));
    const player = screen.getByTitle("Assistir depoimento do Curso Formação Jornada Holística");
    expect(player).toHaveAttribute("src", "https://www.youtube.com/embed/cLHcobIgu2g?autoplay=1&controls=1&playsinline=1&rel=0&hl=pt");
    expect(player).toHaveAttribute("allowfullscreen");
  });

  it("credits WebHolos in the footer", () => {
    renderPage();

    const footer = screen.getByRole("contentinfo");
    expect(footer.textContent).toContain("© WebHolos");
    expect(footer.textContent).not.toContain("WebHoje");
  });
});
