// Artes do portfólio.
// Para adicionar uma arte: coloque art-NN-thumb.webp (até 900px) e art-NN.webp (até 2000px)
// em src/assets/portfolio/ e acrescente uma linha abaixo com o mesmo número.
const thumbs = import.meta.glob('./assets/portfolio/*-thumb.webp', { eager: true, import: 'default' });
const fulls = import.meta.glob('./assets/portfolio/art-[0-9][0-9].webp', { eager: true, import: 'default' });

const ITEMS = [
  { n: '01', en: 'Adventuring party under a storm-lit demon', pt: 'Grupo de aventureiros diante de um demônio de raios' },
  { n: '02', en: 'Halloween event illustration', pt: 'Ilustração de evento de Halloween' },
  { n: '03', en: 'Sanno — book cover', pt: 'Sanno — capa' },
  { n: '04', en: 'Cozy couple commission', pt: 'Comissão de casal aconchegante' },
  { n: '05', en: 'Uriel — character sheet', pt: 'Uriel — ficha de personagem' },
  { n: '06', en: 'Hyena character sheet', pt: 'Ficha de personagem hiena' },
  { n: '07', en: 'Eyes close-up study', pt: 'Estudo de olhar em close' },
  { n: '08', en: 'Character at the bar', pt: 'Personagem no bar' },
  { n: '09', en: 'Sketch — the bride', pt: 'Esboço — a noiva' },
];

export const PORTFOLIO = ITEMS.map(it => ({
  ...it,
  thumb: thumbs[`./assets/portfolio/art-${it.n}-thumb.webp`],
  full: fulls[`./assets/portfolio/art-${it.n}.webp`],
})).filter(it => it.thumb && it.full);
