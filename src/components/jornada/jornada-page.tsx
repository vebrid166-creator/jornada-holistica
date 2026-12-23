import { useState, type ReactNode } from "react";
import { Check, Pause, Play } from "lucide-react";
import webholosLogo from "@/assets/webholos-logo.png.asset.json";
import heroThumb from "@/assets/thumb-holistica-webholos.png.asset.json";
import { ModuleCarousel } from "./module-carousel";
import { YouTubeVideo } from "./youtube-video";
import { TrialFaq, TrialSection } from "./trial-section";
import {
  ASSET_BASE,
  CHECKOUT_URL,
  OFFER_PRICE,
  MAIN_VIDEO_URL,
  TESTIMONIAL_VIDEO_URL,
  accessItems,
  audience,
  moduleGroups,
  outcomes,
} from "./data";

function CheckList({ items, plain = false }: { items: readonly string[]; plain?: boolean }) {
  return (
    <ul className={plain ? "check-list check-list-plain" : "check-list"}>
      {items.map((item) => (
        <li key={item}>
          <span className="check-mark" aria-hidden="true">
            <Check />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function AudienceItem({
  number,
  title,
  text,
  align,
}: {
  number: string;
  title: string;
  text: string;
  align: "left" | "right";
}) {
  return (
    <article className={`audience-item audience-${align}`}>
      <div className="audience-number" aria-hidden="true">{number}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function SectionTitle({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <>
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h2>{children}</h2>
    </>
  );
}

export function JornadaPage() {
  const [carouselsPaused, setCarouselsPaused] = useState(false);

  return (
    <main className="jornada-page">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="site-container hero-container">
          <img
            className="brand-logo"
            src={`${ASSET_BASE}/2024/09/logo-formacao-holistica.webp`}
            alt="Formação Jornada Holística"
            width="305"
            height="326"
            fetchPriority="high"
          />
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">
                Você Quer Se Aprofundar No Universo Holístico, Mas{" "}
                <span>Cada Nova Prática Parece Exigir Um Curso Diferente?</span>
              </h1>
              <p>
                Reúna em uma única jornada <strong>diversas práticas e conhecimentos holísticos</strong>,
                com liberdade para explorar novas áreas e construir uma formação{" "}
                <strong>mais completa e integrada.</strong>
              </p>
            </div>
            <div className="hero-media">
              <YouTubeVideo link={MAIN_VIDEO_URL} poster={heroThumb.url} title="Assistir vídeo de apresentação" />
              <a className="hero-cta" href="#planos">
                QUERO COMEÇAR AGORA
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="benefits-section" aria-label="Benefícios da formação">
        <div className="benefits-layout">
          <article className="benefit-card benefit-card-light">
            <h2>Ao final do curso você<br />será capaz de:</h2>
            <CheckList items={outcomes} />
          </article>
          <article className="benefit-card benefit-card-dark">
            <h2>E você ainda vai<br />receber acesso a:</h2>
            <CheckList items={accessItems} />
          </article>
        </div>
      </section>

      <section className="purpose-section" aria-labelledby="purpose-title">
        <div className="site-container purpose-copy">
          <h2 id="purpose-title">
            Seja o Terapeuta Que Sempre Sonhou: Conquiste a Liberdade de Viver do Seu Propósito e Transforme Vidas
          </h2>
          <p>
            Chegou o momento de <strong>transformar sua paixão por terapias holísticas em uma carreira de sucesso.</strong>{" "}
            O Jornada Holística não é apenas mais uma formação, é o caminho para se tornar uma{" "}
            <strong>especialista completa</strong>, capaz de promover bem-estar e equilíbrio, enquanto alcança liberdade financeira.
          </p>
          <p>
            Com videoaulas práticas e aplicadas, você aprenderá as técnicas mais poderosas e reconhecidas, como Radiestesia, Reiki e Ayurveda,
            de forma simples e acessível, mesmo se estiver começando do zero. Mais do que aprender, você vai colocar em prática desde o início,
            aplicando os conhecimentos e impactando vidas já nos primeiros módulos.
          </p>
          <p>
            Durante toda a formação, você contará com <strong>suporte exclusivo de especialistas</strong>, que estarão ao seu lado em cada etapa,
            garantindo que você evolua com confiança.
          </p>
          <p>
            Essa é a sua oportunidade de <strong>viver do que ama</strong>, ajudando pessoas a alcançarem equilíbrio e bem-estar,
            enquanto se torna uma referência no mercado.
          </p>
        </div>
      </section>

      <section id="indicamos" className="audience-section" aria-labelledby="audience-title">
        <div className="site-container">
          <h2 id="audience-title" className="audience-heading">
            <span>A Jornada Holística espera por</span> você que deseja trilhar um caminho de transformação e realização.
          </h2>
          <div className="audience-grid">
            <div className="audience-column">
              <AudienceItem {...audience[0]!} align="right" />
              <AudienceItem {...audience[1]!} align="right" />
            </div>
            <div className="audience-portrait-space" aria-hidden="true" />
            <div className="audience-column">
              <AudienceItem {...audience[2]!} align="left" />
              <AudienceItem {...audience[3]!} align="left" />
            </div>
          </div>
        </div>
      </section>

      <section id="conteudo" className="modules-section" aria-labelledby="modules-title">
        <div className="modules-container">
          <SectionTitle eyebrow="Conteúdo da Formação">
            <span id="modules-title">O que você vai aprender:</span>
          </SectionTitle>
          <div className="modules-list">
            {moduleGroups.map((images, index) => (
              <ModuleCarousel
                key={images[0]}
                images={images}
                group={index + 1}
                paused={carouselsPaused}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-pause"
            onClick={() => setCarouselsPaused((paused) => !paused)}
            aria-pressed={carouselsPaused}
          >
            {carouselsPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            {carouselsPaused ? "Retomar carrosséis" : "Pausar carrosséis"}
          </button>
        </div>
      </section>

      <TrialSection />

      <section className="accreditation-section" aria-labelledby="accreditation-title">
        <div className="accreditation-layout">
          <img
            src={`${ASSET_BASE}/2024/09/logo-abrath-cjah.png`}
            alt="CJAH-BR ABRATH – Instituição credenciada"
            width="234"
            height="167"
            loading="lazy"
          />
          <div>
            <h2 id="accreditation-title">Empresa credenciada pela <span>ABRATH</span></h2>
            <p>
              Autenticamente Reconhecida! <strong>Credenciada pela ABRATH – a renomada Associação Brasileira dos Terapeutas Holísticos!</strong>{" "}
              Com nosso Certificado em Atuação Holística, não só cumprimos, mas elevamos os padrões com responsabilidade social.
            </p>
            <p>
              Ostente com confiança <strong>nosso prestigioso Registro CJAH-BR 14695</strong> e transforme vidas!
            </p>
          </div>
        </div>
      </section>

      <section className="identity-section" aria-labelledby="identity-title">
        <div id="carteirinha" className="identity-card">
          <div className="identity-copy">
            <p className="section-eyebrow">E ainda tem mais...</p>
            <h2 id="identity-title">Sua Identidade como Terapeuta!</h2>
            <p>
              A carteirinha WebHoje é um símbolo do <strong>seu compromisso com as terapias integrativas e o cuidado com o outro.</strong>{" "}
              Representa sua trajetória dentro da nossa comunidade, reconhecendo seu caminho formativo com ética, intenção e sensibilidade.
            </p>
            <p>
              Este documento, disponível em formato digital em sua área do aluno, tem valor simbólico e profissional. É voltado ao{" "}
              <strong>uso em contextos de atuação holística, conforme as diretrizes das práticas integrativas</strong>, ele expressa com clareza
              a sua escolha por uma atuação alinhada ao bem-estar e à transformação.
            </p>
            <p><strong>Leve com você essa marca da sua jornada,</strong> com consciência, respeito e pertencimento.</p>
          </div>
          <img
            src={`${ASSET_BASE}/2025/08/img-form-01.webp`}
            alt="Carteirinha de formação holística com cordão roxo"
            width="527"
            height="667"
            loading="lazy"
          />
        </div>
      </section>

      <section className="testimonials-section" aria-labelledby="testimonials-title">
        <div className="testimonials-container">
          <h2 id="testimonials-title">Veja o Que Nossos Alunos Alcançaram</h2>
          <div className="testimonials-grid">
            <YouTubeVideo link={TESTIMONIAL_VIDEO_URL} poster="https://i.ytimg.com/vi/cLHcobIgu2g/hq720.jpg"
              title="Assistir depoimento do Curso Formação Jornada Holística" portrait />
            <div className="testimonial-column">
              <img src={`${ASSET_BASE}/2024/09/dep-holistico-05-1.webp`} alt="Depoimentos de Ana Paula Costa e Ricardo Almeida" loading="lazy" />
              <img src={`${ASSET_BASE}/2024/09/dep-holistico-01-1.webp`} alt="Depoimento de Ricardo Almeida sobre a formação" loading="lazy" />
            </div>
            <div className="testimonial-column">
              <img src={`${ASSET_BASE}/2024/09/dep-holistico-04-1.webp`} alt="Depoimento de Fernanda Lima sobre a formação" loading="lazy" />
              <img src={`${ASSET_BASE}/2024/09/Group-5349.webp`} alt="Depoimento de Carlos Mendes sobre a formação" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section id="certificado" className="certificate-section" aria-labelledby="certificate-title">
        <div className="certificate-layout">
          <img
            src={`${ASSET_BASE}/2024/09/certificado-holistico-1.webp`}
            alt="Modelo do Certificado de Formação Jornada Holística"
            width="1080"
            height="823"
            loading="lazy"
          />
          <div>
            <h2 id="certificate-title">
              Receba um <span>Certificado de 500 Horas</span> e Aumente Seu Reconhecimento Profissional!
            </h2>
            <p>
              <strong>Ao concluir a Jornada Holística, você estará preparado para atuar com segurança, confiança e propósito.</strong><br />
              Seu certificado reconhecido valida sua formação nas principais terapias holísticas e comprova sua preparação para o mercado de bem-estar.
            </p>
            <p>
              Com ele, você fortalece sua autoridade profissional, amplia suas oportunidades e se posiciona com mais credibilidade diante de quem busca equilíbrio e transformação.
            </p>
            <p>
              <strong>O certificado digital pode ser solicitado após a conclusão da formação, durante o período de acesso contratado</strong>,
              garantindo o reconhecimento oficial da sua trajetória ao longo da Jornada.
            </p>
            <p>Este é o marco da sua evolução — unindo conhecimento e prática para uma atuação mais segura e valorizada.</p>
            <p><strong>Sua jornada começa agora. Dê o próximo passo.</strong></p>
          </div>
        </div>
      </section>

      <section className="guarantee-section" aria-labelledby="guarantee-title">
        <img
          className="guarantee-badge"
          src={`${ASSET_BASE}/2024/09/garantia-holistico.webp`}
          alt="7 dias de garantia"
          width="310"
          height="300"
          loading="lazy"
        />
        <div className="guarantee-copy">
          <SectionTitle eyebrow="Risco zero para você">
            <span id="guarantee-title">Garantia de 7 dias</span>
          </SectionTitle>
          <p>
            Estamos tão confiantes no poder transformador da <strong>Jornada Holística</strong> que oferecemos uma{" "}
            <strong>garantia incondicional de 7 dias.</strong> Experimente a formação, mergulhe nas videoaulas e comece a aplicar as técnicas aprendidas.
            Se, por qualquer motivo, você não estiver completamente satisfeito(a), devolvemos <strong>100% do seu investimento.</strong>
          </p>
          <p>
            Isso mesmo! Você tem <strong>7 dias inteiros</strong> para decidir se esta é a formação certa para você, com <strong>risco zero</strong>.
            Ou você se transforma, ou seu dinheiro volta. <strong>Não há motivos para esperar!</strong>
          </p>
        </div>
      </section>

      <section className="updates-section" aria-labelledby="updates-title">
        <div id="vantagens" className="updates-card">
          <img
            src={`${ASSET_BASE}/2024/09/atualizacao-holistic.webp`}
            alt="Aluna meditando enquanto acompanha as aulas no computador"
            width="527"
            height="667"
            loading="lazy"
          />
          <div>
            <h2 id="updates-title">Acesso à Formação e Atualizações: Aprenda no Seu Ritmo!</h2>
            <p>
              Ao se inscrever na <strong>Jornada Holística</strong>, você garante <strong>acesso total</strong> a todos os módulos, videoaulas e materiais exclusivos.
              Durante o período de acesso contratado, você poderá <strong>acessar o conteúdo quando e quantas vezes quiser—pausar, rever</strong>{" "}
              e até <strong>revisitar</strong> os temas mais importantes no seu ritmo.
            </p>
            <p>
              Além disso, você ainda recebe <strong>atualizações constantes</strong>, garantindo que esteja sempre à frente, com as{" "}
              <strong>práticas mais recentes e poderosas</strong> no mundo das terapias holísticas.
            </p>
            <p>
              <strong>Aprendizado contínuo e em constante evolução</strong>, para que você nunca pare de crescer e se aperfeiçoar.{" "}
              <strong>Aproveite os conteúdos e atualizações disponíveis durante seu período de acesso.</strong>
            </p>
          </div>
        </div>
      </section>

      <section id="planos" className="pricing-section" aria-labelledby="pricing-title">
        <h2 id="pricing-title">OFERTA ESPECIAL JORNADA HOLÍSTICA</h2>
        <article className="pricing-card">
          <div className="offer-highlight">OFERTA ESPECIAL · PAGAMENTO ÚNICO</div>
          <h3>Formação Holística Completa</h3>
          <p className="pricing-intro">
            Tenha acesso à formação e explore diferentes conhecimentos e práticas holísticas em uma única plataforma.
          </p>
          <ul className="pricing-list">
            <li><Check aria-hidden="true" /><span><strong>Acesso à Formação:</strong> Módulos e aulas disponíveis durante o período contratado.</span></li>
            <li><Check aria-hidden="true" /><span><strong>Atualizações Constantes:</strong> Receba novos conteúdos e atualizações em tempo real.</span></li>
            <li><Check aria-hidden="true" /><span><strong>Suporte Total e Comunidade VIP:</strong> Acesso ao grupo de suporte.</span></li>
            <li><Check aria-hidden="true" /><span><strong>Sem assinatura:</strong> Sem mensalidades ou cobranças recorrentes.</span></li>
          </ul>
          <p className="price-reference">De <s>R$ 97,00</s></p>
          <p className="price-label">POR APENAS:</p>
          <div className="price-value">{OFFER_PRICE}</div>
          <div className="offer-savings">
            <strong>ECONOMIZE R$ 61,10</strong>
            <span>Aproximadamente 63% de desconto</span>
          </div>
          <p className="payment-terms">Pagamento único. Sem mensalidades.</p>
          <a className="checkout-button" href={CHECKOUT_URL} target="_blank" rel="noreferrer">
            QUERO GARANTIR MINHA OFERTA
          </a>
          <a className="trial-secondary-link" href="#acesso-gratuito">
            Ainda está em dúvida? Experimente gratuitamente por 24 horas.
          </a>
          <p className="secure-purchase">Compra 100% segura e 7 dias de devolução</p>
        </article>
      </section>

      <TrialFaq />

      <footer className="site-footer">
        <div className="footer-brand">
          <img
            src={webholosLogo.url}
            alt="WebHolos"
            width="1418"
            height="1109"
            loading="lazy"
          />
          <span className="footer-brand-tagline">Cursos Online</span>
        </div>
        <div className="footer-links">
          <span><strong>VER TODOS OS PRODUTOS</strong></span>
          <span>Sobre nós</span>
          <span>Suporte</span>
          <span>Termos de Uso</span>
          <span>Política de Privacidade</span>
        </div>
        <p>© WebHolos | Todos os direitos reservados. CNPJ: 20.293.416/0001-52</p>
      </footer>
    </main>
  );
}
