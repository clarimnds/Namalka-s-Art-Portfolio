# Namalka's Art

Site de portfólio e comissões da ilustradora **Namalka**: dark fantasy, personagens de RPG e retratos em estilo anime.

O site é estático (sem back-end nem banco de dados) e fica no ar pelo **GitHub Pages**.

## O que tem no site

- **Fundo parallax espacial** em WebGL que reage ao mouse (e à inclinação do celular), com estrelas em camadas.
- **Dois idiomas**: inglês (EUA) e português (Brasil), com botão fixo no canto superior direito. O idioma do navegador é detectado na primeira visita e a escolha fica salva.
- **Portfólio** com visualizador em tela cheia (setas do teclado, Esc para fechar).
- **Tabela de preços** com três pacotes: Busto/Ícone, Meio Corpo e Corpo Inteiro.
- **Termos de Serviço** em formato sanfona.
- **Botão "Encomendar Arte"**: o cliente escolhe o pacote, descreve a ideia em uma linha e é levado ao **WhatsApp** (com a mensagem pronta), **Instagram** ou **Discord** (a mensagem é copiada para colar).
- Prévia bonita ao compartilhar o link (Open Graph), favicon e layout responsivo.

## Tecnologias

[React 18](https://react.dev) · [Vite 5](https://vitejs.dev) · [Tailwind CSS 3](https://tailwindcss.com) · [lucide-react](https://lucide.dev) · WebGL

## Rodar no computador

Requer [Node.js](https://nodejs.org) 18 ou mais novo.

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

Para gerar a versão final: `npm run build` (o resultado vai para a pasta `dist/`).

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie este projeto para a branch `main`.
2. No repositório, vá em **Settings → Pages** e em **Source** escolha **GitHub Actions**.
3. Pronto: a cada push na `main`, o workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) gera o site e publica. O endereço aparece na aba **Actions** e em **Settings → Pages**.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Textos do site (inglês e português) | [`src/i18n.jsx`](src/i18n.jsx) |
| WhatsApp, Instagram e Discord | [`src/contacts.jsx`](src/contacts.jsx) |
| Preços dos pacotes | [`src/CommissionDialog.jsx`](src/CommissionDialog.jsx) (`PACKAGES`) |
| Artes do portfólio | [`src/portfolio.js`](src/portfolio.js) e `src/assets/portfolio/` |
| Logo | `src/assets/logo.webp` |
| Favicon e imagem de compartilhamento | `public/` |
| Título e descrição da prévia do link | [`index.html`](index.html) |

### Adicionar uma arte ao portfólio

1. Salve duas versões em `src/assets/portfolio/`: `art-10-thumb.webp` (até 900 px) e `art-10.webp` (até 2000 px).
2. Em `src/portfolio.js`, acrescente uma linha com `n: '10'` e o título em inglês e português.

## Direitos

© Namalka's Art. Todas as artes pertencem à artista e não podem ser usadas sem autorização.
