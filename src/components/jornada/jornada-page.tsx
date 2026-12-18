import { useState, type ReactNode } from "react";
import { Check, Pause, Play } from "lucide-react";
import webholosLogo from "@/assets/webholos-logo.png.asset.json";
import heroThumb from "@/assets/thumb-holistica-webholos.png.asset.json";
import { ModuleCarousel } from "./module-carousel";
import {
  ASSET_BASE,
  CHECKOUT_URL,
  MAIN_VIDEO_URL,
  TESTIMONIAL_VIDEO_URL,
  WHATSAPP_URL,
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

function WhatsAppButton() {
  return (
    <a
      className="whatsapp-button"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar sobre o curso no WhatsApp"
    >
      <svg viewBox="0 0 763.22 754.42" aria-hidden="true">
        <defs>
          <linearGradient id="whatsapp-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--whatsapp-start)" />
            <stop offset="1" stopColor="var(--whatsapp-end)" />
          </linearGradient>
        </defs>
        <ellipse cx="381.61" cy="377.21" rx="381.61" ry="377.21" fill="url(#whatsapp-gradient)" />
        <path
          fill="var(--white)"
          fillRule="evenodd"
          d="M549.52 193.13c-45.58-45.62-106.21-70.76-170.79-70.79-133.08 0-241.39 108.27-241.44 241.35-.02 42.54 11.1 84.06 32.23 120.67l-34.25 125.07 127.99-33.56c35.26 19.23 74.97 29.36 115.38 29.38h.1c133.07 0 241.39-108.28 241.44-241.36.02-64.49-25.07-125.14-70.65-170.76ZM378.73 564.49h-.08c-36.01-.01-71.33-9.68-102.14-27.96l-7.33-4.35-75.95 19.92 20.27-74.03-4.77-7.59c-20.09-31.94-30.7-68.86-30.68-106.76.04-110.61 90.07-200.6 200.76-200.6 53.6.02 103.99 20.91 141.87 58.83 37.89 37.92 58.74 88.32 58.72 141.93-.04 110.62-90.07 200.61-200.67 200.61Zm110.08-150.25c-6.03-3.02-35.69-17.61-41.22-19.62-5.53-2.01-9.55-3.02-13.57 3.02-4.02 6.04-15.58 19.62-19.1 23.65-3.52 4.03-7.04 4.53-13.07 1.51-6.03-3.02-25.47-9.39-48.51-29.93-17.93-15.99-30.04-35.74-33.56-41.78-3.52-6.04-.37-9.3 2.65-12.31 2.71-2.7 6.03-7.04 9.05-10.57 3.02-3.52 4.02-6.04 6.03-10.06 2.01-4.02 1.01-7.55-.5-10.57-1.51-3.02-13.57-32.7-18.6-44.78-4.9-11.76-9.87-10.17-13.57-10.35-3.51-.17-7.54-.21-11.56-.21s-10.56 1.51-16.09 7.55c-5.53 6.04-21.11 20.63-21.11 50.31s21.62 58.36 24.63 62.39c3.02 4.03 42.54 64.94 103.06 91.06 14.39 6.21 25.63 9.92 34.39 12.7 14.45 4.59 27.6 3.94 38 2.39 11.59-1.73 35.69-14.59 40.72-28.68 5.03-14.09 5.03-26.16 3.52-28.68-1.51-2.51-5.53-4.02-11.56-7.04Z"
        />
      </svg>
    </a>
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
              <div className="hero-video">
                <a
                  className="hero-video-button"
                  href={MAIN_VIDEO_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Assistir vídeo de apresentação no YouTube"
                >
                  <img
                    src={heroThumb.url}
                    alt="Aperte o play e assista ao vídeo"
                    width="1672"
                    height="941"
                    fetchPriority="high"
                  />
                </a>
              </div>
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
            <a
              className="testimonial-video testimonial-video-link"
              href={TESTIMONIAL_VIDEO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Assistir depoimento do Curso Formação Jornada Holística no YouTube"
            >
              <img
                src="https://i.ytimg.com/vi/cLHcobIgu2g/hq720.jpg"
                alt=""
                width="349"
                height="675"
                loading="lazy"
              />
              <Play aria-hidden="true" />
            </a>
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
              <strong>O certificado digital pode ser solicitado após a conclusão da formação, enquanto sua assinatura estiver ativa</strong>,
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
            <h2 id="updates-title">Acesso Completo e Atualizações Ilimitadas: Esteja Sempre um Passo à Frente!</h2>
            <p>
              Ao se inscrever na <strong>Jornada Holística</strong>, você garante <strong>acesso total</strong> a todos os módulos, videoaulas e materiais exclusivos.
              Mas isso não é tudo! Enquanto sua assinatura estiver ativa, você poderá <strong>acessar o conteúdo quando e quantas vezes quiser—pausar, rever</strong>{" "}
              e até <strong>revisitar</strong> os temas mais importantes no seu ritmo.
            </p>
            <p>
              Além disso, você ainda recebe <strong>atualizações constantes</strong>, garantindo que esteja sempre à frente, com as{" "}
              <strong>práticas mais recentes e poderosas</strong> no mundo das terapias holísticas.
            </p>
            <p>
              <strong>Aprendizado contínuo e em constante evolução</strong>, para que você nunca pare de crescer e se aperfeiçoar.{" "}
              <strong>Manter-se atualizado e dominar as técnicas mais modernas está ao seu alcance, a qualquer momento!</strong>
            </p>
          </div>
        </div>
      </section>

      <section id="planos" className="pricing-section" aria-labelledby="pricing-title">
        <h2 id="pricing-title">Oferta Especial Por Tempo Limitado!</h2>
        <article className="pricing-card">
          <h3>Formação Holística Completa</h3>
          <p className="pricing-intro">
            Experimente a formação e veja toda a transformação em sua prática, com a flexibilidade de cancelar a qualquer momento!
          </p>
          <ul className="pricing-list">
            <li><Check aria-hidden="true" /><span><strong>Acesso Completo a Formação:</strong> Todos os módulos e aulas disponíveis imediatamente.</span></li>
            <li><Check aria-hidden="true" /><span><strong>Atualizações Constantes:</strong> Receba novos conteúdos e atualizações em tempo real.</span></li>
            <li><Check aria-hidden="true" /><span><strong>Suporte Total e Comunidade VIP:</strong> Acesso ao grupo de suporte.</span></li>
            <li><Check aria-hidden="true" /><span><strong>Assine:</strong> e Cancele na hora que quiser.</span></li>
          </ul>
          <div className="price-today">HOJE</div>
          <p className="price-label">POR APENAS:</p>
          <div className="price-value">R$ 45,90/mês</div>
          <a className="checkout-button" href={CHECKOUT_URL} target="_blank" rel="noreferrer">
            SIM, QUERO ME INSCREVER AGORA!
          </a>
          <p className="secure-purchase">Compra 100% segura e 7 dias de devolução</p>
        </article>
      </section>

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
        <nav aria-label="Links do rodapé">
          <a href="https://marketwebhoje.com/cursos/" target="_blank" rel="noreferrer"><strong>VER TODOS OS PRODUTOS</strong></a>
          <a href="https://www.webhoje.com/" target="_blank" rel="noreferrer">Sobre nós</a>
          <a href="https://www.webhoje.com/suporte/" target="_blank" rel="noreferrer">Suporte</a>
          <a href="https://formacaojornadaholistica.com/termos-de-uso/" target="_blank" rel="noreferrer">Termos de Uso</a>
          <a href="https://formacaojornadaholistica.com/politica-de-privacidade/" target="_blank" rel="noreferrer">Política de Privacidade</a>
        </nav>
        <p>© WebHolos | Todos os direitos reservados. CNPJ: 20.293.416/0001-52</p>
      </footer>

      <WhatsAppButton />
    </main>
  );
}
