import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento feminino", detail: "Para quem já tentou de tudo e quer voltar a gostar do que vê no espelho.", Icon: LeafIcon },
  { title: "Sem restrição", detail: "Sem viver no 8 ou 80: o plano considera o que você ama comer, inclusive o docinho depois do almoço.", Icon: LeafIcon },
  { title: "Treino e alimentação juntos", detail: "Nutricionista e treinador no mesmo acompanhamento, para o treino e a dieta puxarem para o mesmo lado.", Icon: MotionIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Gostar do espelho,<br />sem <em>restrição.</em></h2>
          <p className={styles.note} data-reveal>A proposta é sair do ciclo de começar e desistir: um plano feito para a sua vida real, não para uma rotina perfeita.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do acompanhamento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
