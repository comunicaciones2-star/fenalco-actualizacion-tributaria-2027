import { TEMAS, EXPERTOS } from '../config.js';
import { FOTOS } from './Hero.jsx';

export default function Temario() {
  return (
    <section id="temario" className="relative py-20 lg:py-28 sec-light">
      <div className="absolute inset-0 grid-overlay-light opacity-60 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
        <div className="lg:sticky lg:top-28 self-start">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-fen-green" />
            <span className="eyebrow-l">Contenido académico</span>
          </div>
          <h2 className="h-display text-4xl lg:text-[52px] !leading-[1.04] text-fen-navy mt-4">
            4 temas.<br />Casos guiados.<br /><span className="grad-text-l">Cierre 2026.</span>
          </h2>
          <p className="text-fen-gray mt-5 max-w-md leading-relaxed">
            El mismo temario en las dos modalidades. En la online, cada tema lo dicta un experto
            distinto y se profundiza más; en la presencial, Cesar Anzola lo desarrolla en una jornada intensiva.
          </p>
        </div>

        <ol className="flex flex-col gap-3">
          {TEMAS.map((t, i) => {
            const e = EXPERTOS[t.experto];
            return (
              <li key={t.titulo}
                  className={`${t.extra ? '' : 'card-l'} p-5 lg:p-6 grid gap-4 lg:gap-6 premium-card ${t.extra ? 'rounded-3xl' : ''}`}
                  style={{
                    gridTemplateColumns: '52px 1fr',
                    ...(t.extra && { background: 'linear-gradient(120deg, rgba(0,206,124,0.14), rgba(32,213,196,0.08))', border: '1px solid rgba(0,163,99,0.35)' }),
                  }}>
                <div className="w-12 h-12 rounded-xl grid place-items-center font-mono font-semibold text-[12px] tracking-wide"
                     style={{ background: t.extra ? '#00CE7C' : '#280071', color: t.extra ? '#04140B' : '#fff' }}>
                  {t.extra ? '+' : String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display font-bold text-[18px] lg:text-[21px] text-fen-navy tracking-tight card-copy">{t.titulo}</h3>
                    <span className="chip-l">ONLINE · {t.fecha.toUpperCase()}</span>
                  </div>
                  <div className="font-display text-[14px] text-[#00704A] font-semibold mt-1 card-copy">{t.gancho}</div>
                  {!t.extra && <p className="text-[14px] text-fen-gray mt-2 leading-relaxed card-copy">{t.desc}</p>}
                  <div className="flex items-center gap-2.5 mt-3">
                    <img src={FOTOS[t.experto]} alt="" className="w-7 h-7 rounded-full object-cover object-top bg-[#E6ECF5]" />
                    <span className="text-[13px] text-fen-navy font-medium">{e.nombre}</span>
                    <span className="font-mono text-[10px] tracking-[0.1em] text-fen-gray/70 uppercase">{e.rol}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
