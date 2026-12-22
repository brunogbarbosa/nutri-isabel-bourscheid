# Isabel Bourscheid | Nutricionista — Emagrecimento feminino

Site editorial de Isabel Bourscheid (@nutribelbourscheid), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta o emagrecimento feminino sem restrição e sem viver no 8 ou 80, com treino e alimentação juntos no acompanhamento GX Squad (consultoria de treino e nutrição), o processo (anamnese, plano para a vida real e ajustes a cada 15 dias), respostas a dúvidas e o contato.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- PENDÊNCIA — WhatsApp não confirmado: o link público da bio do Instagram (gxsquadlinks.lovable.app, "falar com a Bel no WhatsApp") é a página do GX Squad e não expõe número de WhatsApp. Todos os CTAs apontam para esse link real; há um TODO em `lib/site.ts` para trocar pelo wa.me quando o número for confirmado com ela.
- Emagrecimento feminino, sem restrição, treino e alimentação juntos conforme bio e nome do perfil; anamnese, ajustes a cada 15 dias com fotos e questionário e nutricionista + treinador juntos conforme a página pública do GX Squad linkada na bio.
- Cidade, modalidade de atendimento (presencial/on-line), CRN, endereço e valores não confirmados nas fontes públicas — não afirmados no site.
- Paleta extraída das fotos públicas dela (marrom-preto quente #2b1d1a, vinho #7a2436, terracota #e07a3a, pêssego #eda06a e marfim #faf3ea) — interpretação visual.
- Monograma "IB" vetorial criado para este site (arco + IB + ponto terracota); não é logo oficial — substituir pelo arquivo oficial se ela fornecer.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: WhatsApp, cidade, modalidade, CRN, valores e textos antes da divulgação oficial.
