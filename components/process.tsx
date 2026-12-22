import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import { bookingLink } from "@/lib/site";
import styles from "./process.module.css";

const steps = [
  { number: "01", title: "Anamnese", description: "Tudo começa pela sua anamnese: seus horários, onde você treina e o que você ama comer viram o seu plano." },
  { number: "02", title: "Plano para a sua vida real", description: "Treino e alimentação feitos para a sua rotina, sem restrição e sem viver no 8 ou 80." },
  { number: "03", title: "Ajustes a cada 15 dias", description: "Você manda fotos e responde um questionário, e o plano é ajustado a partir disso." },
];

export function Process() {
  return (
    <section className={styles.section} id="como-funciona" tabIndex={-1} aria-labelledby="process-heading">
      <div className="section-kicker" data-reveal><span>02 / COMO FUNCIONA</span></div>
      <div className={styles.introduction}>
        <h2 id="process-heading" data-reveal>Como funciona<br /><em>o acompanhamento</em></h2>
        <p data-reveal>O GX Squad é a consultoria de treino e nutrição da Isabel com o treinador da equipe.</p>
      </div>
      <ol className={styles.steps} aria-label="Etapas do acompanhamento">
        {steps.map((step,index)=>(
          <li key={step.number} className={styles.step} data-reveal="up" data-delay={index*120}>
            <div className={styles.stepTop}><span className={styles.number}>{step.number}</span><span className={styles.line} /><span className={styles.point} /></div>
            <h3>{step.title}</h3><p>{step.description}</p>
            <span className={styles.icon} aria-hidden="true">{index===1?<MotionIcon />:<LeafIcon />}</span>
          </li>
        ))}
      </ol>
      <a className="text-link" href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal>Falar com a Bel no WhatsApp <ArrowUpRight /></a>
    </section>
  );
}
