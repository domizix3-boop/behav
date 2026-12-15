# Petopia Dog Behaviour & Training — landing demo (design)

Aprovado pelo usuário em 2026-12-15 ("Pode seguir!"). Brief completo em docs/prompt-original.md.

## Intenção
Landing demo (one page) para a Petopia, negócio da Carol em Norwich (Inglaterra) de comportamento e adestramento canino. O usuário (Domix) mostra à dona para fechar o site. Público final: tutores em Norwich com cão ansioso, reativo, medroso ou sem obediência básica. Tom acolhedor; promessa = cão calmo, confiante e compreendido, não "truques".

## Objetivos / não-objetivos / anti-objetivos
- Objetivo: o tutor entende em segundos o que a Carol resolve, confia (5.0, depoimentos) e chama no WhatsApp com mensagem pronta.
- Não-objetivo: backend, formulário, blog, multilíngue, preços.
- Anti-objetivo: cara de clínica veterinária (azul, frio); emoji como ícone; depoimentos copiados literalmente; fotos reais da Carol/clientes; prometer horário fora de seg–sex 9h–17h30.

## Restrições
- React + Vite + **JS** + Tailwind 3 + Framer Motion + lucide-react (pedido explícito; sobrepõe "HTML puro" de projetos/CLAUDE.md). Deploy na Vercel (build estático `dist/`).
- Inglês britânico (lang="en-GB", og:locale en_GB).
- Paleta: oliva #5C6E49, creme #F7F3EC, marrom texto #3A332B, acento #C97B3C; verde WhatsApp só nos botões de WhatsApp. Cantos rounded-2xl+.
- Google Fonts sem bloquear render (preconnect + display=swap; ou self-host via @fontsource).
- Animações: whileInView com viewport once, 0.5–0.8 s easeOut, hover 1.05 / tap 0.95; respeitar prefers-reduced-motion.
- Imagens Unsplash com loading="lazy" (menos o hero), créditos em assets/creditos-fotos.md.
- WhatsApp provisório numa constante única em src/lib/data.js.

## Abordagens
1. **React + Vite em JS, conteúdo centralizado em data.js (escolhida):** mesmo esquema dos últimos sites; rápido de ajustar quando a Carol mandar dados.
2. React + Vite em TypeScript: o brief permite; descartado por ser mais lento sem ganho num site estático.
3. HTML puro (regra geral do projetos/CLAUDE.md): descartado; o brief pede React explicitamente.

## Seções (ordem do brief)
1. Navbar fixa, transparente → sólida ao rolar; "Petopia" à esquerda; About/Services/Testimonials/Contact; botão WhatsApp; hambúrguer com slide no mobile.
2. Hero: "Helping Your Dog Feel Calm, Confident and Understood"; subtítulo (behaviour, training, walks with reinforcement); foto de cão em passeio; CTA "Chat on WhatsApp" + "See how it works" (→ #services); selo "5.0 rated · 9+ happy dogs helped" com estrela lucide; entrada escalonada.
3. About: foto orgânica (pessoa com cão, banco de imagens), texto em 1ª pessoa; 3 destaques (experiência, science-based force-free, plano por cão); imagem e texto entram de lados opostos.
4. Services: Behaviour Consultations / Basic Obedience Training / Dog Walking with Training; ícone, título, 2–3 linhas, "Ask about this" com mensagem do WhatsApp citando o serviço; hover scale + sombra; stagger.
5. Why Choose Petopia: 4 pontos (one-to-one; science-based force-free; ongoing support; flexible scheduling "planned around your routine", sem prometer noites/fins de semana).
6. Testimonials: 3 depoimentos reescritos, iniciais/"Happy dog owner", 5 estrelas; carrossel com autoplay que pausa no hover e drag.
7. Contact: fundo acento, "Ready to help your dog feel their best?", botão WhatsApp grande, Mon–Fri 9am–5:30pm, Norwich.
8. Footer: nome, assinatura, WhatsApp, copyright (sem redes até a cliente informar).

## SEO
Title/description com "dog behaviourist Norwich" / "dog training Norwich"; Open Graph básico (og:image provisória).

## Decidido pelo builder (minhas calls)
Fraunces (títulos) + Inter (corpo) + Caveat em 1–2 toques; texto só sobre cães; anos de experiência sem número inventado (ex.: "Years of hands-on experience") até a Carol informar; nomes de componentes, fotos exatas, curvas; testes Playwright em 375/768/1280.

## Pendências da cliente
Número de WhatsApp, anos de experiência, credenciais, redes sociais, fotos reais, domínio.
