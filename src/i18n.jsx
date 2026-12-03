import React, { createContext, useContext, useEffect, useState } from 'react';

// Todos os textos do site, em inglês (EUA) e português (Brasil).
// Para adicionar/alterar um texto, edite a mesma chave nas duas línguas.
export const translations = {
  en: {
    langLabel: 'Language',
    seo: {
      title: "Namalka's Art | Fantasy & RPG Commissions",
      description: 'Professional digital illustrator specializing in fantasy, RPG characters, and anime style. Open for commissions. Check out my portfolio and pricing.',
    },
    nav: { home: 'Home', tos: 'Terms of Service', prices: 'Prices', portfolio: 'Portfolio' },
    hero: {
      intro: "Welcome to my realm! I'm a digital illustrator specializing in dark fantasy, RPG character design, and stylized anime portraits. I love bringing your original characters and concepts to life with vibrant colors and atmospheric lighting.",
      readBefore: 'Please take a moment to read my',
      readAfter: 'before requesting a slot.',
      status: 'Status',
      open: 'Commissions Open',
      cta: 'Commission Me',
      avatarAlt: "Namalka's profile picture",
    },
    portfolio: { title: 'Portfolio', open: 'View artwork', close: 'Close', prev: 'Previous artwork', next: 'Next artwork' },
    prices: {
      title: 'Prices & Packages',
      startingAt: 'Starting at',
      requestSlot: 'Request Slot',
      packages: {
        bust: { title: 'Bust / Icon', features: ['Shoulders up', 'Simple gradient background', 'High-res PNG', 'Perfect for RPG tokens'] },
        half: { title: 'Half Body', features: ['Waist up', 'Dynamic posing', 'Simple magical effects', 'Transparent or solid bg'] },
        full: { title: 'Full Body', features: ['Head to toe', 'Detailed weapon/props', 'Complex lighting', 'Detailed background (+$40)'] },
      },
    },
    tos: {
      title: 'Terms of Service',
      subtitle: 'By commissioning me, you agree to the following terms. Please read carefully.',
      items: [
        { title: '1. Payment & Process', content: 'All payments must be processed via PayPal (USD). A 50% upfront payment is required before I start the sketch. The remaining 50% is paid after the sketch is approved, before moving to final render.' },
        { title: '2. Revisions & Changes', content: 'You are allowed up to 3 major revisions during the sketch phase. Once the lineart and base colors are approved, only minor color tweaks will be accepted. Major changes after the final render will incur extra fees.' },
        { title: '3. Copyright & Usage', content: 'I retain the copyright to all my artwork. Commissions are strictly for personal use only (e.g., icons, tokens, wallpapers) unless commercial rights are discussed and purchased separately.' },
        { title: '4. Deadlines & Refunds', content: 'Completion time ranges from 1 to 4 weeks depending on complexity and queue length. Refunds are only available if I have not started the sketch yet. Once work begins, refunds are not accepted.' },
      ],
    },
    footer: {
      title: "Let's create something epic!",
      rights: 'All rights reserved.',
      discordCopied: 'Discord username copied:',
      tagline: 'Designed with magic & code.',
    },
    contact: {
      close: 'Close',
      step1: '1. What would you like?',
      step2: '2. Your idea (optional)',
      ideaPlaceholder: 'E.g.: my elf ranger with a glowing bow',
      step3: "3. Where should we talk?",
      message: (pkg, price, idea) =>
        `Hi Namalka! I'd like to commission a ${pkg} (starting at $${price}).` +
        (idea ? `\nIdea: ${idea}` : '') +
        `\n\nI found you through your website.`,
      instagramNotice: 'Message copied! Paste it into the Instagram chat that just opened.',
      discordNotice: 'Username copied! Add it on Discord and send your message:',
      copy: 'Copy',
      copyMessage: 'Copy message',
      copied: 'Copied!',
      openDiscord: 'Open Discord',
      tosNote: 'Before ordering, please read the',
    },
  },

  pt: {
    langLabel: 'Idioma',
    seo: {
      title: 'Namalka\'s Art | Comissões de Fantasia & RPG',
      description: 'Ilustrador digital profissional especializado em fantasia, personagens de RPG e estilo anime. Comissões abertas. Confira meu portfólio e preços.',
    },
    nav: { home: 'Início', tos: 'Termos de Serviço', prices: 'Preços', portfolio: 'Portfólio' },
    hero: {
      intro: 'Bem-vindo ao meu reino! Sou ilustrador digital especializado em dark fantasy, design de personagens de RPG e retratos em estilo anime. Adoro dar vida aos seus personagens e conceitos originais com cores vibrantes e iluminação atmosférica.',
      readBefore: 'Por favor, leia meus',
      readAfter: 'antes de solicitar uma vaga.',
      status: 'Status',
      open: 'Comissões Abertas',
      cta: 'Encomendar Arte',
      avatarAlt: 'Foto de perfil de Namalka',
    },
    portfolio: { title: 'Portfólio', open: 'Ver arte', close: 'Fechar', prev: 'Arte anterior', next: 'Próxima arte' },
    prices: {
      title: 'Preços & Pacotes',
      startingAt: 'A partir de',
      requestSlot: 'Solicitar Vaga',
      packages: {
        bust: { title: 'Busto / Ícone', features: ['Dos ombros para cima', 'Fundo em degradê simples', 'PNG em alta resolução', 'Perfeito para tokens de RPG'] },
        half: { title: 'Meio Corpo', features: ['Da cintura para cima', 'Pose dinâmica', 'Efeitos mágicos simples', 'Fundo transparente ou sólido'] },
        full: { title: 'Corpo Inteiro', features: ['Da cabeça aos pés', 'Armas/objetos detalhados', 'Iluminação complexa', 'Cenário detalhado (+$40)'] },
      },
    },
    tos: {
      title: 'Termos de Serviço',
      subtitle: 'Ao encomendar uma arte, você concorda com os termos abaixo. Leia com atenção.',
      items: [
        { title: '1. Pagamento & Processo', content: 'Todos os pagamentos são feitos via PayPal (USD). É necessário pagar 50% adiantado antes de eu começar o esboço. Os 50% restantes são pagos após a aprovação do esboço, antes da finalização.' },
        { title: '2. Revisões & Alterações', content: 'Você tem direito a até 3 revisões grandes durante a fase de esboço. Depois que o lineart e as cores base forem aprovados, apenas pequenos ajustes de cor serão aceitos. Mudanças grandes após a finalização terão custo extra.' },
        { title: '3. Direitos Autorais & Uso', content: 'Eu mantenho os direitos autorais de todas as minhas artes. As comissões são estritamente para uso pessoal (ex.: ícones, tokens, papéis de parede), a menos que direitos comerciais sejam negociados e comprados à parte.' },
        { title: '4. Prazos & Reembolsos', content: 'O prazo de entrega varia de 1 a 4 semanas, dependendo da complexidade e da fila. Reembolsos só são possíveis se eu ainda não tiver começado o esboço. Depois que o trabalho começa, não há reembolso.' },
      ],
    },
    footer: {
      title: 'Vamos criar algo épico!',
      rights: 'Todos os direitos reservados.',
      discordCopied: 'Usuário do Discord copiado:',
      tagline: 'Feito com magia & código.',
    },
    contact: {
      close: 'Fechar',
      step1: '1. O que você gostaria?',
      step2: '2. Sua ideia (opcional)',
      ideaPlaceholder: 'Ex.: meu elfo arqueiro com um arco brilhante',
      step3: '3. Onde prefere conversar?',
      message: (pkg, price, idea) =>
        `Oi, Namalka! Gostaria de encomendar uma arte no pacote ${pkg} (a partir de $${price}).` +
        (idea ? `\nIdeia: ${idea}` : '') +
        `\n\nTe encontrei pelo seu site.`,
      instagramNotice: 'Mensagem copiada! Cole no chat do Instagram que acabou de abrir.',
      discordNotice: 'Usuário copiado! Adicione no Discord e envie sua mensagem:',
      copy: 'Copiar',
      copyMessage: 'Copiar mensagem',
      copied: 'Copiado!',
      openDiscord: 'Abrir Discord',
      tosNote: 'Antes de encomendar, leia os',
    },
  },
};

const STORAGE_KEY = 'nap-lang';
const LanguageContext = createContext(null);

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt') return saved;
  } catch { /* armazenamento indisponível */ }
  return (navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en-US';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignora */ }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
