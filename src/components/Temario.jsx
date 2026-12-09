import { TEMAS, EXPERTOS } from '../config.js';
import { FOTOS } from './Hero.jsx';

export default function Temario() {
  return (
    <section id="temario" className="relative py-20 lg:py-28">
      <div className="absolute pointer-events-none rounded-full blur-3xl"
           style={{ left: '20%', top: '30%', width: 700, height: 700, background: 'radial-gradient(closest-side, rgba(40,0,113,0.45), transparent 70%)' }} />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
        <div className="lg:sticky lg:top-28 self-start">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-fen-teal shadow-[0_0_12px_#20D5C4]" />
            <span className="eyebrow">Contenido académico</span>
          </div>
          <h2 className="h-display text-4xl lg:text-[52px] text-white mt-4">
            4 temas.<br />Casos guiados.<br /><span className="grad-text">Cierre 2026.</span>
          </h2>
          <p className="text-white/70 mt-5 max-w-md leading-relaxed">
            El mismo temario en las dos modalidades. En la online, cada tema lo dicta un experto
            distinto y se profundiza más; en la presencial, Cesar Anzola lo desarrolla en una jornada intensiva.
          </p>
        </div>

        <ol className="flex flex-col gap-3">
          {TEMAS.map((t, i) => {
            const e = EXPERTOS[t.experto];
            return (
              <li key={t.titulo}
                  className={`${t.extra ? '' : 'glass'} p-5 lg:p-6 grid gap-4 lg:gap-6 premium-card ${t.extra ? 'rounded-3xl' : ''}`}
                  style={{
                    gridTemplateColumns: '52px 1fr',
                    ...(t.extra && { background: 'linear-gradient(120deg, rgba(0,206,124,0.14), rgba(32,213,196,0.05))', border: '1px solid rgba(0,206,124,0.32)' }),
                  }}>
                <div className="w-12 h-12 rounded-xl grid place-items-center font-mono font-semibold text-[12px] tracking-wide"
                     style={{ background: t.extra ? '#00CE7C' : 'rgba(255,255,255,0.06)', color: t.extra ? '#04140B' : '#fff' }}>
                  {t.extra ? '+' : String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display font-bold text-[18px] lg:text-[21px] text-white tracking-tight card-copy">{t.titulo}</h3>
                    <span className="chip">ONLINE · {t.fecha.toUpperCase()}</span>
                  </div>
                  <div className="font-display text-[14px] text-fen-greenHi mt-1 card-copy">{t.gancho}</div>
                  {!t.extra && <p className="text-[13.5px] text-white/65 mt-2 leading-relaxed card-copy">{t.desc}</p>}
                  <div className="flex items-center gap-2.5 mt-3">
                    <img src={FOTOS[t.experto]} alt="" className="w-7 h-7 rounded-full object-cover object-top bg-white/10" />
                    <span className="text-[12.5px] text-white/80">{e.nombre}</span>
                    <span className="font-mono text-[10px] tracking-[0.1em] text-white/45 uppercase">{e.rol}</span>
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
