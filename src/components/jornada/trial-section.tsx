import { Clock3, Gift, Mail, ShieldCheck } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TRIAL_EMAIL, TRIAL_MAILTO, trialQuestions } from "./data";

export function TrialSection() {
  return (
    <section id="acesso-gratuito" className="trial-section" aria-labelledby="trial-title">
      <div className="trial-card">
        <div className="trial-copy">
          <p className="section-eyebrow">EXPERIMENTE ANTES DE DECIDIR</p>
          <h2 id="trial-title">Conheça a Jornada Holística gratuitamente por 24 horas</h2>
          <p><strong>Ainda tem dúvidas se a formação é para você?</strong></p>
          <p>Explore nossa plataforma, conheça o conteúdo e descubra nossa metodologia de ensino antes de tomar sua decisão.</p>
          <ul className="trial-benefits">
            <li><Clock3 aria-hidden="true" /><span>24 horas de acesso gratuito.</span></li>
            <li><Gift aria-hidden="true" /><span>Sem compromisso de compra.</span></li>
            <li><ShieldCheck aria-hidden="true" /><span>Sem necessidade de cadastrar cartão de crédito.</span></li>
            <li><ShieldCheck aria-hidden="true" /><span>Conheça a plataforma antes de investir.</span></li>
          </ul>
        </div>
        <div className="trial-request">
          <div className="trial-badge"><Clock3 aria-hidden="true" /><strong>24 HORAS GRÁTIS</strong></div>
          <p>Para solicitar seu acesso experimental, basta enviar um e-mail para nossa equipe de atendimento.</p>
          <a className="trial-button" href={TRIAL_MAILTO}><Mail aria-hidden="true" /><span>QUERO TESTAR GRÁTIS POR 24 HORAS</span></a>
          <p className="trial-note">Solicite seu acesso gratuito por e-mail. Nossa equipe enviará as orientações para começar.</p>
          <div className="trial-email-fallback">
            <p>Não tem um aplicativo de e-mail configurado? Copie o endereço e envie sua solicitação:</p>
            <span className="trial-email">{TRIAL_EMAIL}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrialFaq() {
  return (
    <section className="trial-faq-section" aria-labelledby="trial-faq-title">
      <div className="trial-faq-container">
        <p className="section-eyebrow">TIRE SUAS DÚVIDAS</p>
        <h2 id="trial-faq-title">Perguntas frequentes</h2>
        <Accordion type="single" collapsible className="trial-faq">
          {trialQuestions.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="trial-faq-trigger">{question}</AccordionTrigger>
              <AccordionContent><p>{answer}</p></AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}