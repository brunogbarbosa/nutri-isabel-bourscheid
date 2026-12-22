import Image from "next/image";
import { Hero } from "@/components/hero";
import { Essence } from "@/components/essence";
import { Process } from "@/components/process";
import { AboutIsabel } from "@/components/about-isabel";
import { MotionDirector } from "@/components/motion-director";
import { ValuesMarquee } from "@/components/values-marquee";
import { Header } from "@/components/site-interactions";
import { FAQSection } from "@/components/faq-section";
import { ArrowUpRight, InstagramIcon, LeafIcon, Monogram, WhatsappIcon } from "@/components/icons";
import { site, bookingLink } from "@/lib/site";

const consultationLinks = [
  {
    label: "Começar",
    title: "Falar com a Bel",
    text: "O link abre a página do GX Squad, onde a conversa já começa pronta no WhatsApp.",
    cta: "Abrir o link de contato",
    href: bookingLink(),
    Icon: WhatsappIcon,
  },
  {
    label: "Informações",
    title: "Tirar dúvidas",
    text: "Pergunte sobre valores e como funciona o acompanhamento de treino e nutrição antes de começar.",
    cta: "Perguntar pelo link de contato",
    href: bookingLink(),
    Icon: ArrowUpRight,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Essence />
        <ValuesMarquee />
        <Process />
        <AboutIsabel />

        <section className="journey-section" id="primeiro-passo" tabIndex={-1} aria-labelledby="journey-heading">
          <div className="section-shell">
            <div className="section-kicker" data-reveal><span>04 / ACOMPANHAMENTO</span></div>
            <div className="journey-heading">
              <h2 id="journey-heading" data-reveal>Acompanhamento <em>GX Squad</em></h2>
              <p data-reveal>Você pode começar a conversa agora ou tirar suas dúvidas sobre o acompanhamento antes de entrar.</p>
            </div>
            <div className="journey-grid">
              {consultationLinks.map(({ label, title, text, cta, href, Icon }) => (
                <article key={label} data-reveal>
                  <div className="location-top"><span>{label}</span><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
                    {cta}<ArrowUpRight />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-pause" aria-labelledby="pause-heading">
          <div className="pause-photo">
            <Image src="/images/isabel-editorial.jpg" alt="Isabel Bourscheid de perfil na praia, de roupa preta e cabelo preso" fill sizes="(max-width: 700px) 100vw, 52vw" />
          </div>
          <div className="pause-shade" aria-hidden="true" />
          <div className="pause-copy" data-reveal>
            <LeafIcon />
            <h2 id="pause-heading">Constância, não perfeição:<br />um plano para a <em>sua vida real.</em></h2>
          </div>
        </section>

        <FAQSection />

        <section className="contact-section" id="contato" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="contact-orbits" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-shell contact-inner" data-reveal>
            <span className="eyebrow">ISABEL BOURSCHEID · NUTRICIONISTA</span>
            <h2 id="contact-heading">Vamos<br /><em>conversar?</em></h2>
            <p>Chame a Bel pelo link de contato e conte o que tem dificultado o seu processo.</p>
            <a className="button button-light" href={bookingLink()} target="_blank" rel="noopener noreferrer">
              Falar com a Bel <span className="button-icon"><ArrowUpRight /></span>
            </a>
            <a className="contact-number" href={site.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> {site.instagramHandle}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="footer-main">
          <a className="brand" href="#inicio">
            <Monogram />
            <span><strong>{site.name}</strong>{" "}<small>{site.profession}</small></span>
          </a>
          <a className="footer-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {site.instagramHandle} <ArrowUpRight />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">ISABEL BOURSCHEID</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#inicio">VOLTAR AO TOPO ↑</a>
        </div>
      </footer>

      <a className="floating-whatsapp" href={bookingLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar com Isabel Bourscheid pelo link de contato">
        <WhatsappIcon /><span>Vamos conversar</span>
      </a>
      <MotionDirector />
    </>
  );
}
