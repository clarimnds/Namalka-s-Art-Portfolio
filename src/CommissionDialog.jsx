import React, { useEffect, useRef, useState } from 'react';
import { X, Copy, Check, ExternalLink } from 'lucide-react';
import { useLang } from './i18n.jsx';
import {
  CONTACTS, whatsappUrl, instagramDmUrl, discordUrl, copyText,
  WhatsAppIcon, InstagramIcon, DiscordIcon,
} from './contacts.jsx';

export const PACKAGES = [
  { id: 'bust', price: 45 },
  { id: 'half', price: 75 },
  { id: 'full', price: 120 },
];

const openTab = url => window.open(url, '_blank', 'noopener,noreferrer');

// Janela simples: escolhe o pacote, escreve a ideia (opcional) e escolhe onde conversar.
export default function CommissionDialog({ open, initialPackage, onClose }) {
  const { t } = useLang();
  const c = t.contact;
  const [pkg, setPkg] = useState(initialPackage || 'bust');
  const [idea, setIdea] = useState('');
  const [notice, setNotice] = useState(null); // 'instagram' | 'discord' | null
  const [copied, setCopied] = useState(null);
  const firstRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setPkg(initialPackage || 'bust');
    setIdea('');
    setNotice(null);
    setCopied(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const id = setTimeout(() => firstRef.current?.focus(), 50);
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(id);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, initialPackage, onClose]);

  if (!open) return null;

  const price = PACKAGES.find(p => p.id === pkg).price;
  const message = c.message(t.prices.packages[pkg].title, price, idea.trim());

  const flashCopied = key => { setCopied(key); setTimeout(() => setCopied(k => (k === key ? null : k)), 2000); };

  const goWhatsApp = () => openTab(whatsappUrl(message));

  // Instagram e Discord não aceitam mensagem pronta no link: copiamos o texto antes de abrir.
  const goInstagram = async () => {
    await copyText(message);
    setNotice('instagram');
    openTab(instagramDmUrl);
  };
  const goDiscord = async () => {
    const ok = await copyText(CONTACTS.discord);
    setNotice('discord');
    if (ok) flashCopied('user');
  };

  const copyMessage = async () => { if (await copyText(message)) flashCopied('msg'); };
  const copyUser = async () => { if (await copyText(CONTACTS.discord)) flashCopied('user'); };

  const channelBtn = 'flex items-center justify-center gap-3 w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="commission-title"
        className="relative w-full max-w-md my-auto bg-[#15111c] border border-[#ffb65c]/30 rounded-2xl shadow-[0_0_60px_rgba(255,182,92,0.15)] p-6 md:p-8"
      >
        <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-transparent via-[#ffb65c] to-transparent" />

        <button type="button" onClick={onClose} aria-label={c.close}
          className="absolute top-3 right-3 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
          <X size={20} />
        </button>

        <h2 id="commission-title" className="text-3xl text-white uppercase tracking-wide [font-family:'Anton',sans-serif] mb-6 pr-8">
          {t.hero.cta}
        </h2>

        {/* 1. Pacote */}
        <p className="text-sm font-bold text-gray-200 mb-2">{c.step1}</p>
        <div className="grid grid-cols-3 gap-2 mb-5" role="radiogroup" aria-label={c.step1}>
          {PACKAGES.map((p, i) => {
            const active = pkg === p.id;
            return (
              <button key={p.id} ref={i === 0 ? firstRef : null} type="button" role="radio" aria-checked={active}
                onClick={() => setPkg(p.id)}
                className={`rounded-lg border px-2 py-2.5 text-center transition-all ${
                  active ? 'border-[#ffb65c] bg-[#ffb65c]/15' : 'border-white/10 bg-white/5 hover:border-white/30'
                }`}>
                <span className={`block text-xs font-bold uppercase leading-tight ${active ? 'text-[#ffb65c]' : 'text-white'}`}>
                  {t.prices.packages[p.id].title}
                </span>
                <span className="block text-gray-400 text-xs mt-0.5">${p.price}+</span>
              </button>
            );
          })}
        </div>

        {/* 2. Ideia (opcional) */}
        <label htmlFor="cd-idea" className="block text-sm font-bold text-gray-200 mb-2">{c.step2}</label>
        <textarea id="cd-idea" rows={2} value={idea} onChange={e => setIdea(e.target.value)}
          placeholder={c.ideaPlaceholder}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 mb-6 text-white placeholder:text-gray-500 resize-none focus:outline-none focus:border-[#ffb65c] focus:ring-1 focus:ring-[#ffb65c]" />

        {/* 3. Canal */}
        <p className="text-sm font-bold text-gray-200 mb-3">{c.step3}</p>
        <div className="space-y-3">
          <button type="button" onClick={goWhatsApp} className={`${channelBtn} bg-[#25D366] hover:bg-[#1ebe5b]`}>
            <WhatsAppIcon size={22} /> WhatsApp
          </button>
          <button type="button" onClick={goInstagram} className={`${channelBtn} bg-gradient-to-r from-[#833ab4] via-[#e1306c] to-[#f77737] hover:brightness-110`}>
            <InstagramIcon size={22} /> Instagram
          </button>
          <button type="button" onClick={goDiscord} className={`${channelBtn} bg-[#5865F2] hover:bg-[#4752c4]`}>
            <DiscordIcon size={22} /> Discord
          </button>
        </div>

        {/* Aviso após Instagram / Discord */}
        {notice && (
          <div role="status" className="mt-5 rounded-lg border border-[#ffb65c]/30 bg-[#ffb65c]/10 p-4 text-sm text-gray-200">
            {notice === 'instagram' ? (
              <>
                <p className="mb-3">{c.instagramNotice}</p>
                <button type="button" onClick={copyMessage} className="inline-flex items-center gap-1.5 text-[#ffb65c] font-bold hover:underline">
                  {copied === 'msg' ? <Check size={16} /> : <Copy size={16} />} {copied === 'msg' ? c.copied : c.copyMessage}
                </button>
              </>
            ) : (
              <>
                <p className="mb-2">{c.discordNotice}</p>
                <div className="flex items-center justify-between gap-2 bg-black/30 rounded-md px-3 py-2 mb-3">
                  <span className="font-mono text-white">{CONTACTS.discord}</span>
                  <button type="button" onClick={copyUser} className="inline-flex items-center gap-1 text-[#ffb65c] text-xs font-bold">
                    {copied === 'user' ? <Check size={14} /> : <Copy size={14} />} {copied === 'user' ? c.copied : c.copy}
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  <button type="button" onClick={copyMessage} className="inline-flex items-center gap-1.5 text-[#ffb65c] font-bold hover:underline">
                    {copied === 'msg' ? <Check size={16} /> : <Copy size={16} />} {copied === 'msg' ? c.copied : c.copyMessage}
                  </button>
                  <button type="button" onClick={() => openTab(discordUrl)} className="inline-flex items-center gap-1.5 text-[#ffb65c] font-bold hover:underline">
                    <ExternalLink size={16} /> {c.openDiscord}
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <p className="text-gray-500 text-xs text-center mt-6">
          {c.tosNote}{' '}
          <a href="#tos" onClick={onClose} className="text-[#ffb65c] hover:underline">{t.tos.title}</a>.
        </p>
      </div>
    </div>
  );
}
