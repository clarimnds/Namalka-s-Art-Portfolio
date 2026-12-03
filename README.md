# Namalka's Art

Site de portfólio e comissões do ilustrador **Namalka**: dark fantasy, personagens de RPG e retratos em estilo anime.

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

## Direitos

© Namalka's Art. Todas as artes pertencem ao artista e não podem ser usadas sem autorização.
