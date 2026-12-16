# Petopia — onde paramos

## Estado em 2026-12-15: site pronto
- Os 8 componentes do brief foram feitos, com conteúdo em `src/lib/data.js`.
- Build OK, 12 testes Playwright passando (`npm run build && npm test`). Screenshots revisados em 1280, 768 e 375.
- Detector do impeccable sem achados. copy-lint da taste-skill sem FAIL; o único WARN é o "9+ happy dogs helped" do brief.
- Comandos, Vercel e pendências da cliente estão no README.md. As fotos provisórias estão listadas em `assets/creditos-fotos.md`.
- Decisões minhas: JS em vez de TS; o About usa foto de cão sozinho, porque não achei uma foto livre de mulher com cão; depoimentos parafraseados e atribuídos de forma genérica; horários sem promessa de noite ou fim de semana; logo com uma pata cheia (a mesma do favicon).

---

## Histórico (notas da pausa anterior)

## Feito
- Brief original salvo em `docs/prompt-original.md`.
- Design aprovado ("Pode seguir!") e commitado em `docs/superpowers/specs/2026-12-15-petopia-design.md`.
- Esqueleto HTML puro removido (autorizado pelo usuário); a pasta só tem docs/, assets/, tests/, README e .gitignore.
- Skills de design já lidas: taste-skill, impeccable, emil-design-eng, ui-ux-pro-max.

## Próximos passos
1. Plano curto em `docs/superpowers/plans/2026-12-15-petopia.md` (mesmo formato do site-de-casamento), seguido da execução nativa.
2. `PRODUCT.md` (impeccable init), inferido do brief e com as suposições marcadas.
3. Scaffold Vite + React (JS) + Tailwind 3 + Framer Motion + lucide-react, copiando as versões e o `tests/helpers.mjs` do site-de-casamento.
4. Componentes: Navbar, Hero, About, Services, WhyChooseUs, Testimonials, Contact, Footer. Conteúdo todo em `src/lib/data.js`.
5. Baixar as fotos para `public/img/`, sem hotlink. Créditos em `assets/creditos-fotos.md`.
6. Testes Playwright em 375/768/1280, depois build e screenshots.

## Decisões de cor (contraste já calculado)
- Brief: oliva #5C6E49 (com creme dá 5.0:1, ok para texto), creme #F7F3EC, marrom #3A332B, acento #C97B3C.
- #C97B3C com branco dá 3.3:1, então serve só para decoração ou texto grande. Para texto e fundo com texto, usar o acento escuro **#9A5424** (5.2:1 com creme).
- Seção Contact: fundo **#A55A26**, com no máximo um brilho radial #C97B3C longe do texto. Texto creme dá 4.7:1.
- Botão WhatsApp: verde **#25D366** com texto escuro **#0B2E22** (7.5:1). Branco sobre #25D366 não passa (2:1).
- Ignorar a paleta do ui-ux-pro-max, porque ela sugeria azul e o brief proíbe. Fontes: Fraunces + Inter + Caveat (brief).
- Ícone do WhatsApp: reutilizar o `WhatsAppIcon` de `site-de-casamento/src/components/ui.jsx`. O lucide não tem marcas.

## Fotos candidatas (Unsplash por ID; images.unsplash.com/photo-<ID>?w=...&q=..&fm=jpg)
A busca do Unsplash e a do Pexels são bloqueadas (401/403), e o Wikimedia só tem cão militar. Estes IDs funcionam:
- 1544568100-847a948585b9: cão caramelo numa trilha de outono, tons quentes. **Candidato a hero.**
- 1477884213360-7e9d7dcc1e48: cão preto e branco na guia, pessoa andando (cidade). **Passeio / Dog Walking.**
- 1516734212186-a967f81ad0d7: golden dando a pata para uma mão, sem rosto. **Sessão / About / Obedience.**
- 1548199973-03cce0bbc87b: dois cães correndo numa trilha, luz dourada.
- 1576201836106-db1758fd1c97: filhote andando numa trilha, luz quente.
- 1522276498395-f4f68f7f8454: homem abraçando cão, tom quente (mostra pessoa).
- Outros: 1534351450181-ea9f78427fe8 (cão pequeno andando na rua), 1561495376-dc9c7c5b8726 (filhote labrador na grama), 1415369629372-26f2fe60c467 (mão "toca aqui" com cão, escuro), 1629740067905-bd3f515aa739 (gato e cão na grama).
- Evitar: 1494947665470 (vários cães com um passeador, contradiz o atendimento individual) e fotos com marca (Chewy, Champion).
- Falta ainda conferir as 6 primeiras em tamanho grande antes de escolher.

## Notas das skills
- O gate da taste-skill conflita com o brief (reveal no scroll, carrossel), como aconteceu no Lux. Usar só copy-lint e as regras compatíveis.
- impeccable: sem PRODUCT.md. Escrever a partir do brief e rodar `impeccable detect --json src` no fim.
- WhatsApp provisório: constante única em data.js. Pendências da cliente: número, anos de experiência, credenciais, redes, fotos reais, domínio.
