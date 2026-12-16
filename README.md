# Petopia Dog Behaviour & Training (landing demo)

Site de uma página para a Petopia (Carol, Norwich), em inglês britânico.
Stack: React 18 + Vite 5 + Tailwind 3 + Framer Motion + lucide-react.

## Comandos

```bash
npm install        # uma vez
npm run dev        # site local em http://localhost:5173
npm run build      # gera a pasta dist/ (é ela que vai para a Vercel)
npm run preview    # abre o build em http://localhost:4173
npm test           # 12 testes Playwright (rode depois do build)
node tests/shoot.mjs 1280 768 375   # screenshots em tests/shots/
```

## Vercel

Importe a pasta (ou o repositório). A Vercel detecta Vite sozinha:
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

## Onde editar

- **Todo o texto, links e o número do WhatsApp:** `src/lib/data.js`
- **Seções:** um componente por seção em `src/components/` (Navbar, Hero, About, Services, WhyChooseUs, Testimonials, Contact, Footer)
- **Cores e fontes:** `tailwind.config.js`
- **Title, description e Open Graph:** `index.html`
- **Fotos:** `public/img/`; a lista de fotos provisórias está em `assets/creditos-fotos.md`

## Pendências da cliente

- Número de WhatsApp (o provisório é `447000000000`, em `src/lib/data.js`)
- Anos de experiência e credenciais (hoje o card diz "Years of hands-on experience", sem número)
- Confirmar os depoimentos (são paráfrases) e se o selo "9+ happy dogs helped" segue valendo
- Fotos reais (ver `assets/creditos-fotos.md`), redes sociais e domínio
- Depois do domínio: trocar `og:image` para URL absoluta (`https://dominio/og.jpg`) e adicionar `og:url`
