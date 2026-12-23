import { describe, expect, it } from "vitest";
import { TRIAL_MAILTO } from "@/components/jornada/data";

describe("Solicitação de acesso experimental", () => {
  it("opens an email draft to the support team with the requested subject and message", () => {
    const draft = new URL(TRIAL_MAILTO);
    expect(draft.protocol).toBe("mailto:");
    expect(draft.pathname).toBe("helporviasac@gmail.com");
    expect(draft.searchParams.get("subject")).toBe("Solicitação de teste gratuito — Jornada Holística");
    expect(draft.searchParams.get("body")).toBe(`Olá, equipe Jornada Holística!

Gostaria de solicitar meu acesso gratuito de 24 horas para conhecer a plataforma e garantir a condição promocional de R$ 35,90 em pagamento único.

Nome:

Aguardo as orientações de acesso.

Obrigado!`);
  });
});