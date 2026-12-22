# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente sem erros antes da entrega.
- Prints do hero em desktop (1440×900) e mobile (390×844) gerados e inspecionados visualmente (nav sem sombra/faixa escura no topo, rosto livre, CTA visível).
- A suíte completa de interface (Chromium, axe, capturas responsivas) roda no GitHub Actions via `.github/workflows/verify.yml`, com `scripts/verify-site.cjs` já adaptado aos dados da Isabel Bourscheid (foto do hero, link de contato gxsquadlinks.lovable.app, Instagram e âncora `#isabel`).
- WhatsApp não confirmado (link da bio é a página do GX Squad sem número exposto); cidade, modalidade, CRN, endereço e valores não afirmados por não estarem confirmados nas fontes públicas.
