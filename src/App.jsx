import React, { useState, useEffect, useCallback } from 'react';
import {
  Home,
  Info,
  ShoppingCart,
  Brush,
  Star,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Paintbrush
} from 'lucide-react';
import ParallaxBackground from './ParallaxBackground.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import CommissionDialog, { PACKAGES } from './CommissionDialog.jsx';
import { LanguageProvider, useLang } from './i18n.jsx';
import {
  CONTACTS, whatsappUrl, instagramProfileUrl, copyText,
  WhatsAppIcon, InstagramIcon, DiscordIcon,
} from './contacts.jsx';
import Lightbox from './Lightbox.jsx';
import { PORTFOLIO } from './portfolio.js';
import logoImg from './assets/logo.webp';

// As meta tags de compartilhamento (imagem, URL, favicon, fontes) ficam fixas no index.html,
// porque WhatsApp/Discord/Instagram não executam JavaScript ao gerar a prévia do link.
// Aqui só atualizamos título e descrição quando o idioma muda.
const useSEO = (title, description, locale) => {
  useEffect(() => {
    document.title = title;
    const set = (selector, content) => document.querySelector(selector)?.setAttribute('content', content);
    set('meta[name="description"]', description);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', description);
    set('meta[property="og:locale"]', locale);
    set('meta[name="twitter:title"]', title);
    set('meta[name="twitter:description"]', description);
  }, [title, description, locale]);
};

// Componente de botão de navegação (inspirado na imagem do Canva)
const NavButton = ({ href, icon: Icon, text }) => (
  <a
    href={href}
    aria-label={text}
    className="flex items-center gap-2 bg-[#ffb65c] text-[#1a1525] px-4 py-2 md:px-6 md:py-2.5 rounded-lg font-bold text-xs md:text-sm uppercase tracking-wider transition-all duration-300 hover:bg-[#ffd18c] hover:-translate-y-1 shadow-[0_4px_15px_rgba(255,182,92,0.15)] hover:shadow-[0_6px_20px_rgba(255,182,92,0.4)]"
  >
    <Icon size={16} strokeWidth={2.5} />
    <span className="hidden sm:inline-block">{text}</span>
  </a>
);

// Componente Separador Estrelado
const StarDivider = () => {
  const stars = Array(25).fill(0);
  return (
    <div className="flex justify-center items-center gap-1 my-10 md:my-16 overflow-hidden opacity-80">
      <div className="h-px bg-gradient-to-r from-transparent via-[#ffb65c]/30 to-transparent flex-1" />
      {stars.map((_, i) => (
        <Star key={i} size={10} className="text-[#ffb65c] fill-[#ffb65c] hidden sm:block last:block first:block" />
      ))}
      <div className="h-px bg-gradient-to-r from-transparent via-[#ffb65c]/30 to-transparent flex-1" />
    </div>
  );
};

const PriceCard = ({ title, price, features, startingAt, cta, onRequest }) => (
  <div className="group bg-[#1f192b]/80 backdrop-blur-sm border border-[#ffb65c]/20 p-6 md:p-8 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#ffb65c]/60 hover:shadow-[0_10px_30px_rgba(255,182,92,0.1)] flex flex-col h-full">
    <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wide mb-2 group-hover:text-[#ffb65c] transition-colors">{title}</h3>
    <div className="text-3xl text-[#ffb65c] font-bold mb-6">
      {startingAt} <span className="text-4xl">${price}</span>
    </div>
    <ul className="space-y-3 mb-8 flex-1">
      {features.map((feat, i) => (
        <li key={i} className="flex items-start gap-2 text-gray-300 text-sm md:text-base">
          <Paintbrush size={18} className="text-[#ffb65c] shrink-0 mt-0.5" />
          <span>{feat}</span>
        </li>
      ))}
    </ul>
    <button type="button" onClick={onRequest} className="block w-full text-center bg-white/5 border border-[#ffb65c]/30 text-[#ffb65c] font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-[#ffb65c] hover:text-[#1a1525] transition-colors duration-300">
      {cta}
    </button>
  </div>
);

const TosAccordion = ({ title, content, isOpen, onClick }) => (
  <div className="border border-white/10 rounded-lg mb-3 overflow-hidden bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-white/20">
    <button
      onClick={onClick}
      aria-expanded={isOpen}
      className="w-full flex items-center justify-between p-4 md:p-5 text-left text-white font-bold tracking-wide focus:outline-none"
    >
      <span className="text-sm md:text-base uppercase">{title}</span>
      {isOpen ? <ChevronUp size={20} className="text-[#ffb65c]" /> : <ChevronDown size={20} className="text-[#ffb65c]" />}
    </button>
    <div
      className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
    >
      <div className="p-4 md:p-5 pt-0 text-gray-300 text-sm md:text-base leading-relaxed border-t border-white/5">
        {content}
      </div>
    </div>
  </div>
);

function Site() {
  const { t, lang } = useLang();
  const [activeTos, setActiveTos] = useState(0);
  const [form, setForm] = useState({ open: false, pkg: 'bust' });

  const openForm = useCallback(pkg => setForm({ open: true, pkg: pkg || 'bust' }), []);
  const closeForm = useCallback(() => setForm(f => ({ ...f, open: false })), []);

  const [discordCopied, setDiscordCopied] = useState(false);
  const copyDiscord = async () => {
    if (await copyText(CONTACTS.discord)) {
      setDiscordCopied(true);
      setTimeout(() => setDiscordCopied(false), 2500);
    }
  };

  const [viewing, setViewing] = useState(null); // índice da arte aberta no visualizador
  const closeViewer = useCallback(() => setViewing(null), []);

  useSEO(t.seo.title, t.seo.description, lang === 'pt' ? 'pt_BR' : 'en_US');

  return (
    <div className="min-h-screen bg-[#0d0914] text-slate-200 font-sans selection:bg-[#ffb65c] selection:text-[#1a1525] relative">

      {/* Background Parallax Espacial (Fica no fundo de tudo) */}
      <ParallaxBackground />

      {/* Botão de idioma (fixo no canto superior direito) */}
      <LanguageSwitcher />

      {/* Container Principal Centralizado */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6 md:pt-20 md:pb-10 2xl:pt-10">

        {/* Em telas menores o menu fica abaixo do botão de idioma para não se sobreporem */}
        <header className="sticky top-14 md:top-[4.5rem] 2xl:top-4 z-50 flex justify-center gap-3 md:gap-6 flex-wrap bg-[#1a1525]/80 backdrop-blur-md p-3 md:p-4 rounded-2xl border border-white/5 shadow-xl mb-10">
          <NavButton href="#home" icon={Home} text={t.nav.home} />
          <NavButton href="#tos" icon={Info} text={t.nav.tos} />
          <NavButton href="#prices" icon={ShoppingCart} text={t.nav.prices} />
          <NavButton href="#portfolio" icon={Brush} text={t.nav.portfolio} />
        </header>

        <main className="bg-[#15111c]/90 backdrop-blur-xl border border-white/5 rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden">

          {/* Luz sutil interna */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-[#ffb65c]/50 to-transparent"></div>

          <section id="home" className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 pt-4 pb-8 scroll-mt-40">
            <div className="relative group shrink-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#ffb65c] to-purple-600 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
              <img
                src={logoImg}
                alt={t.hero.avatarAlt}
                className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-[#ffb65c]/30 object-cover shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-5xl md:text-7xl font-bold italic text-white uppercase tracking-wide mb-4 [font-family:'Anton',sans-serif] drop-shadow-lg" style={{textShadow: '2px 2px 0px #ffb65c'}}>
                NAMALKA'S ART
              </h1>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6 max-w-2xl mx-auto lg:mx-0">
                {t.hero.intro}
              </p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
                {t.hero.readBefore} <a href="#tos" className="text-[#ffb65c] hover:underline underline-offset-4 decoration-2">{t.tos.title}</a> {t.hero.readAfter} <br/>
                {t.hero.status}: <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs font-bold uppercase ml-1"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> {t.hero.open}</span>
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button type="button" onClick={() => openForm()} className="bg-[#ffb65c] text-[#1a1525] px-8 py-3.5 rounded-lg font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(255,182,92,0.3)] hover:-translate-y-1">
                  {t.hero.cta}
                </button>
              </div>
            </div>
          </section>

          <StarDivider />

          <section id="portfolio" className="scroll-mt-40 2xl:scroll-mt-24">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white uppercase tracking-wider [font-family:'Anton',sans-serif] mb-10">
              <span className="text-[#ffb65c]">/</span> {t.portfolio.title} <span className="text-[#ffb65c]">/</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PORTFOLIO.map((item, i) => (
                <button
                  key={item.n}
                  type="button"
                  onClick={() => setViewing(i)}
                  aria-label={`${t.portfolio.open}: ${item[lang]}`}
                  className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-[#0d0914] cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb65c]"
                >
                  {/* Fundo desfocado da própria arte, para a imagem inteira aparecer sem cortes */}
                  <img src={item.thumb} alt="" aria-hidden="true" loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-40" />
                  <img
                    src={item.thumb}
                    alt={item[lang]}
                    loading="lazy"
                    className="relative w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <Maximize2 size={32} className="text-white drop-shadow-md" />
                  </div>
                  {/* Borda gradiente on hover */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#ffb65c]/50 rounded-xl transition-colors duration-300 pointer-events-none"></div>
                </button>
              ))}
            </div>
          </section>

          <StarDivider />

          <section id="prices" className="scroll-mt-40 2xl:scroll-mt-24">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white uppercase tracking-wider [font-family:'Anton',sans-serif] mb-10">
              <span className="text-[#ffb65c]">/</span> {t.prices.title} <span className="text-[#ffb65c]">/</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PACKAGES.map(p => (
                <PriceCard
                  key={p.id}
                  title={t.prices.packages[p.id].title}
                  price={p.price}
                  features={t.prices.packages[p.id].features}
                  startingAt={t.prices.startingAt}
                  cta={t.prices.requestSlot}
                  onRequest={() => openForm(p.id)}
                />
              ))}
            </div>
          </section>

          <StarDivider />

          <section id="tos" className="scroll-mt-40 2xl:scroll-mt-24 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white uppercase tracking-wider [font-family:'Anton',sans-serif] mb-4">
              <span className="text-[#ffb65c]">/</span> {t.tos.title} <span className="text-[#ffb65c]">/</span>
            </h2>
            <p className="text-center text-gray-400 mb-10 text-sm md:text-base">
              {t.tos.subtitle}
            </p>

            <div className="space-y-2">
              {t.tos.items.map((item, idx) => (
                <TosAccordion
                  key={idx}
                  title={item.title}
                  content={item.content}
                  isOpen={activeTos === idx}
                  onClick={() => setActiveTos(activeTos === idx ? -1 : idx)}
                />
              ))}
            </div>
          </section>

        </main>

        <footer id="contact" className="mt-12 text-center pb-8">
          <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-6">{t.footer.title}</h3>

          <div className="flex justify-center gap-4 mb-8">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="bg-white/5 border border-white/10 p-4 rounded-full text-white hover:bg-[#25D366] hover:text-white hover:border-[#25D366] hover:-translate-y-2 transition-all duration-300 shadow-lg" aria-label="WhatsApp">
              <WhatsAppIcon size={24} />
            </a>
            <a href={instagramProfileUrl} target="_blank" rel="noopener noreferrer" className="bg-white/5 border border-white/10 p-4 rounded-full text-white hover:bg-pink-500 hover:text-white hover:border-pink-500 hover:-translate-y-2 transition-all duration-300 shadow-lg" aria-label="Instagram">
              <InstagramIcon size={24} />
            </a>
            {/* Discord não tem link direto para perfil: copia o usuário */}
            <button type="button" onClick={copyDiscord} title={CONTACTS.discord} className="bg-white/5 border border-white/10 p-4 rounded-full text-white hover:bg-[#5865F2] hover:text-white hover:border-[#5865F2] hover:-translate-y-2 transition-all duration-300 shadow-lg" aria-label={`Discord: ${CONTACTS.discord}`}>
              <DiscordIcon size={24} />
            </button>
          </div>
          <p role="status" className={`text-sm text-[#ffb65c] -mt-4 mb-6 h-5 transition-opacity duration-300 ${discordCopied ? 'opacity-100' : 'opacity-0'}`}>
            {discordCopied && <>{t.footer.discordCopied} <strong>{CONTACTS.discord}</strong></>}
          </p>

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Namalka's Art. {t.footer.rights}<br/>
            <span className="text-xs mt-2 inline-block">{t.footer.tagline}</span>
          </p>
        </footer>

      </div>

      <CommissionDialog open={form.open} initialPackage={form.pkg} onClose={closeForm} />
      <Lightbox items={PORTFOLIO} index={viewing} onClose={closeViewer} onChange={setViewing}
        labels={t.portfolio} lang={lang} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}
