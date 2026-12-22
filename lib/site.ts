export const site = {
  name: "Isabel Bourscheid",
  profession: "Nutricionista",
  title: "Isabel Bourscheid | Nutricionista — Emagrecimento feminino",
  // TODO: WhatsApp não confirmado. O link público da bio do Instagram
  // (gxsquadlinks.lovable.app, "falar com a Bel no WhatsApp") é a página
  // do GX Squad e não expõe número de WhatsApp. Até confirmar o número
  // com a profissional, todos os CTAs apontam para esse link real.
  phone: "",
  displayPhone: "",
  contactUrl: "https://gxsquadlinks.lovable.app",
  instagram: "https://www.instagram.com/nutribelbourscheid/",
  instagramHandle: "@nutribelbourscheid",
  description:
    "Isabel Bourscheid, nutricionista focada em emagrecimento feminino, sem restrição e sem viver no 8 ou 80, com treino e alimentação juntos no acompanhamento GX Squad.",
};

export function bookingLink() {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}`;
}
