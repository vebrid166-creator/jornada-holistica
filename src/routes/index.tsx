import { createFileRoute } from "@tanstack/react-router";
import { JornadaPage } from "../components/jornada/jornada-page";

const title =
  "Formação Jornada Holística – Desperte seu potencial holístico";
const description =
  "O curso Formação Jornada Holística é um guia completo e prático para você despertar seu potencial holístico.";
const cover =
  "https://formacaojornadaholistica.com/wp-content/uploads/2024/09/thumb-holistico.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: cover },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: cover },
    ],
  }),
  component: Index,
});

function Index() {
  return <JornadaPage />;
}
