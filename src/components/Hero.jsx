import { EXPERTOS, TEMAS, MODALIDADES, IVA, fmtCOP, preventaActiva } from '../config.js';
import cesar from '../assets/cesar-anzola.webp';
import edgar from '../assets/edgar-castaneda.webp';
import carlos from '../assets/carlos-guerra.webp';
import lucero from '../assets/lucero-tellez.webp';

export const FOTOS = { 'cesar-anzola': cesar, 'edgar-castaneda': edgar, 'carlos-guerra': carlos, 'lucero-tellez': lucero };

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h10m0 0L9 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Hero() {
  const on = MODALIDADES.online, pr = MODALIDADES.presencial;
  const stats = [
    [on.fechasCorto.replace(' 2027', ''), 'ONLINE · ZOOM'],
    [pr.fechasCorto.replace(' 2027', ''), 'PRESENCIAL'],
    ['12 h · 8 h', 'INTENSIDAD'],
    [`$${on.precios.afiliado / 1000}K`, 'DESDE · AFILIADO', IVA],
  ];
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-50 pointer-events-none" />
      <div className="absolute pointer-events-none rounded-full blur-3xl"
           style={{ right: '-10%', top: '-20%', width: 700, height: 700, background: 'radial-gradient(closest-side, rgba(40,0,113,0.7), transparent 70%)' }} />
      <div className="absolute pointer-events-none rounded-full blur-3xl"
           style={{ left: '-15%', bottom: '-30%', width: 500, height: 500, background: 'radial-gradient(closest-side, rgba(0,206,124,0.2), transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-14 lg:pt-20 pb-16 lg:pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-12 items-center">
        {/* LEFT */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-2">
            <span className="badge green"><span className="dot" />Seminario · Taller</span>
            <span className="badge violet">Online o presencial</span>
          </div>

          <h1 className="h-display text-[52px] sm:text-6xl lg:text-[84px] text-white">
            Actualización<br />Tributaria<br /><span className="grad-text">2027.</span>
          </h1>

          <p className="text-white/70 text-lg leading-relaxed max-w-xl">
            {`Anticipa, aplica y asegura el cierre fiscal de tu organización. IVA, retención en la fuente, renta empresarial y procedimiento tributario, con casos guiados.`}
          </p>

          <div className="flex flex-wrap gap-3 mt-1">
            <a href="#/inscripcion" className="btn-cta">Inscribirme <Arrow /></a>
            <a href="#modalidades" className="btn-ghost">Ver modalidades e inversión</a>
          </div>

          <div className="flex flex-wrap gap-2 mt-1">
            {['Certificado oficial', '100% deducible de renta', 'Casos guiados', '4 expertos'].map(b => <span key={b} className="badge">{b}</span>)}
          </div>

          <div className="mt-4 pt-5 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-5">
            {stats.map(([v, l, sfx]) => (
              <div key={l}>
                <div className="font-display font-bold text-xl sm:text-[22px] text-white">
                  {v.startsWith('$') ? <>$<span className="text-fen-green">{v.slice(1)}</span></> : v}{sfx && <span className="text-[13px] font-medium text-white/60"> {sfx}</span>}
                </div>
                <div className="font-mono text-[10px] text-white/50 tracking-[0.12em] mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — expertos */}
        <div className="relative">
          <div className="absolute pointer-events-none"
               style={{ inset: '10% -5% 0 5%', borderRadius: '50%', filter: 'blur(50px)', opacity: 0.5,
                        background: 'conic-gradient(from 220deg, rgba(0,206,124,0), rgba(0,206,124,0.4), rgba(32,213,196,0.35), rgba(40,0,113,0), rgba(0,206,124,0))' }} />
          <div className="relative rounded-[28px] overflow-hidden border border-white/10 speaker-portrait-shell"
               style={{ background: 'linear-gradient(180deg, rgba(17,48,79,0.55), rgba(7,23,43,0.9))' }}>
            <div className="grid grid-cols-4 items-end pt-10 px-2 -mx-1">
              {on.expertos.map((k, i) => (
                <figure key={k} className="relative -mx-3 sm:-mx-4" style={{ zIndex: i % 2 ? 2 : 1 }}>
                  <img src={FOTOS[k]} alt={EXPERTOS[k].nombre} loading="eager"
                       className="w-full h-[250px] sm:h-[340px] lg:h-[400px] object-cover object-top speaker-portrait-img" />
                </figure>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none z-10"
                 style={{ background: 'linear-gradient(180deg, transparent, rgba(5,11,22,0.96))' }} />
            <div className="absolute inset-x-0 bottom-0 grid grid-cols-4 px-3 pb-4 gap-1 z-20">
              {on.expertos.map(k => (
                <div key={k} className="text-center">
                  <div className="font-display font-bold text-[12px] sm:text-[15px] text-white leading-tight">{EXPERTOS[k].nombre}</div>
                  <div className="font-mono text-[8.5px] sm:text-[10px] tracking-[0.1em] text-fen-green uppercase mt-0.5">
                    {TEMAS.find(t => t.experto === k && !t.extra).titulo.split(' ')[0]}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {preventaActiva() && <div className="hidden md:block absolute -right-4 -top-5 z-20">
            <span className="badge green !py-2 !px-3.5" style={{ background: 'rgba(5,11,22,0.85)' }}>
              <span className="dot" />Presencial · {fmtCOP(pr.precios.afiliado)} {IVA} preventa afiliado
            </span>
          </div>}
        </div>
      </div>
    </section>
  );
}
