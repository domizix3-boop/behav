# Brief original (enviado pelo usuário em 2026-12-15)

Crie um site completo em React + Vite + Tailwind CSS + Framer Motion para "Petopia Dog Behaviour & Training", negócio de comportamento e adestramento canino/felino em Norwich, Inglaterra, dirigido por Carol. Site em inglês, responsivo (mobile-first), pronto pra deploy na Vercel.

## STACK E ESTRUTURA
- Vite + React + TypeScript (ou JS se for mais rápido)
- Tailwind CSS pra estilização
- Framer Motion pra animações
- Componentização: Hero, About, Services, WhyChooseUs, Testimonials, Contact, Footer, Navbar — cada um em seu próprio componente
- Site de página única (single page) com scroll suave entre seções (usar scroll-behavior: smooth + navbar com âncoras)

## IDENTIDADE VISUAL
- Paleta: tons terrosos e quentes — verde-oliva (#5C6E49 ou similar), bege/creme de fundo (#F7F3EC), marrom suave pra texto (#3A332B), um laranja queimado/mostarda como cor de destaque pros CTAs (#C97B3C)
- Nada de azul clínico ou cores frias — tem que parecer acolhedor, não uma clínica veterinária
- Tipografia: um serif amigável ou rounded sans-serif pros títulos (ex: Fraunces, Caveat pra toques manuscritos, ou Quicksand), sans-serif limpa pro corpo de texto (Inter ou similar) — usar Google Fonts
- Bordas arredondadas nos cards e botões (rounded-2xl ou mais), nada de cantos retos/duros
- Ícones: usar lucide-react, estilo line/outline, nunca emoji solto como ícone principal

## SEÇÕES (nessa ordem)

### 1. Navbar
Fixa no topo, fundo transparente que vira sólido ao rolar (scroll listener). Logo/nome "Petopia" à esquerda, links pras seções à direita (About, Services, Testimonials, Contact), botão de WhatsApp destacado no canto direito. Menu hambúrguer responsivo no mobile com animação de slide.

### 2. Hero
- Headline forte: algo como "Helping Your Dog Feel Calm, Confident and Understood" (pode variar, mas o tom é: resolver ansiedade/comportamento, não "treinar truques")
- Subheadline curta explicando o que a Petopia faz (comportamento, adestramento, passeios com reforço)
- Foto de fundo ou lateral: cachorro feliz num passeio ou sessão (banco de imagens tipo Unsplash/Pexels, nunca foto real da Carol ou de clientes sem autorização)
- CTA primário grande: "Chat on WhatsApp" (verde do WhatsApp, com ícone), CTA secundário discreto: "See how it works" (scroll pra seção de serviços)
- Animação de entrada: fade + slide up no texto, com delay escalonado (headline primeiro, depois subheadline, depois botões)
- Badge pequeno no hero: "⭐ 5.0 rated · 9+ happy dogs helped" (prova social imediata)

### 3. About (Sobre a Carol)
- Foto placeholder redonda/orgânica (banco de imagens, pessoa com cachorro, nunca foto real)
- Texto em primeira pessoa, tom caloroso: experiência ajudando donos a entender o comportamento dos pets, abordagem baseada em paciência e ciência, não força/punição
- 3 pequenos destaques em formato de "stat cards" ou ícones: anos de experiência, abordagem "science-based, force-free", atendimento personalizado por pet
- Animação: imagem e texto entram de lados opostos (slide from left/right) ao entrar no viewport (useInView do Framer Motion)

### 4. Services (3 cards)
- **Behaviour Consultations** — pra ansiedade, reatividade, agressão, medo; sessão de avaliação + plano personalizado
- **Basic Obedience Training** — comandos essenciais, soltar na coleira, foco, convivência no dia a dia
- **Dog Walking with Training** — passeio que já vem com reforço de comportamento embutido, não é "só passear"
- Cada card: ícone (paw, heart, walking), título, descrição curta (2-3 linhas), e um microCTA "Ask about this" que leva pro WhatsApp já com mensagem pré-preenchida mencionando esse serviço
- Hover effect: leve scale-up + sombra mais forte
- Animação de entrada em cascata (stagger children) conforme a seção entra na tela

### 5. Why Choose Petopia
- 3-4 pontos em grid, cada um com ícone + título curto + 1 frase:
  - Patient, one-on-one approach (nunca em grupo grande)
  - Science-based, force-free methods
  - Ongoing support, not just a single session
  - Flexible scheduling (evenings/weekends se fizer sentido)

### 6. Testimonials
- Carrossel ou grid de 3 cards com depoimentos REESCRITOS (nunca cópia literal) capturando o sentimento real: donos mais confiantes, cães mais calmos, Carol descrita como paciente e atenciosa
- Cada card: aspas estilizadas, nome fictício genérico tipo "Happy dog owner" ou iniciais, estrelas 5/5
- Se for carrossel, usar Framer Motion drag ou um autoplay suave (pausa no hover)

### 7. Contact / CTA final
- Seção de destaque com fundo na cor de acento (laranja/mostarda) ou gradiente suave
- Headline: algo como "Ready to help your dog feel their best?"
- Botão grande de WhatsApp com ícone, texto pré-preenchido tipo "Hi Carol! I'd love to know more about..."
- Horário de atendimento (Mon-Fri, 9am-5:30pm) e área atendida (Norwich)

### 8. Footer
- Nome, pequeno texto de assinatura, ícone de WhatsApp, redes sociais se houver, copyright

## ANIMAÇÕES (Framer Motion)
- Usar `whileInView` com `viewport={{ once: true }}` em todas as seções pra não re-animar a cada scroll
- Transições suaves (duration 0.5-0.8s, easing tipo easeOut)
- Microinterações nos botões: scale 1.05 no hover, scale 0.95 no tap
- Nada exagerado — sutil e fluido, não "efeito de apresentação"

## RESPONSIVIDADE E PERFORMANCE
- Testar breakpoints mobile (375px), tablet (768px) e desktop (1280px+)
- Imagens otimizadas (lazy loading com loading="lazy")
- Lighthouse-friendly: sem fontes bloqueando render, sem JS desnecessário

## SEO BÁSICO
- Title e meta description focados em "dog behaviourist Norwich" / "dog training Norwich"
- Open Graph tags básicas pra quando o link for compartilhado

Ao final, me dá um resumo do que foi criado e os comandos pra rodar localmente (npm run dev) e fazer o build (npm run build) pra eu subir na Vercel.
