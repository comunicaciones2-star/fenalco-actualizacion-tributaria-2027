import { EXPERTOS, MODALIDADES } from '../config.js';
import { FOTOS } from './Hero.jsx';

export default function Expertos() {
  return (
    <section id="expertos" className="relative py-20 lg:py-28 sec-light border-t border-[#0C2340]/[0.06]">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-fen-green" />
            <span className="eyebrow-l">Perfil de los expertos</span>
          </div>
          <h2 className="h-display text-4xl lg:text-[52px] !leading-[1.04] text-fen-navy mt-4">
            Quienes enseñan,<br /><span className="grad-text-l">lo aplican.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {MODALIDADES.online.expertos.map(k => {
            const e = EXPERTOS[k];
            const presencial = MODALIDADES.presencial.expertos.includes(k);
            return (
              <article key={k} className="card-l overflow-hidden premium-card flex flex-col">
                <div className="relative h-[300px] overflow-hidden"
                     style={{ background: 'linear-gradient(180deg, #EEF2F8, #DDE5F0)' }}>
                  <img src={FOTOS[k]} alt={e.nombre} loading="lazy" className="absolute inset-x-0 top-4 w-full h-full object-cover object-top" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 62%, rgba(255,255,255,0.97))' }} />
                  <div className="absolute left-4 bottom-3 flex flex-wrap gap-1.5">
                    <span className="badge-l !text-[10.5px] !py-1"><span className="dot" />Online</span>
                    {presencial && <span className="badge-l violet !text-[10.5px] !py-1">Presencial</span>}
                  </div>
                </div>
                <div className="p-5 flex flex-col gap-1.5">
                  <h3 className="font-display font-bold text-[20px] text-fen-navy tracking-tight">{e.nombre}</h3>
                  <div className="font-mono text-[10.5px] tracking-[0.12em] text-[#00704A] uppercase">{e.rol}</div>
                  <p className="text-[13.5px] text-fen-gray leading-relaxed mt-2">{e.bio}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
