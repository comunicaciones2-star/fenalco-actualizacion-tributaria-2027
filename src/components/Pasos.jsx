import { CONTACTO, waLink } from '../config.js';

const PASOS = [
  ['01', 'Elige tu modalidad', 'Online por Zoom (01–04 feb) o presencial en el Auditorio Fenalco (09 feb).'],
  ['02', 'Déjanos tus datos', 'Completa el formulario de inscripción en menos de un minuto.'],
  ['03', 'Confirma con tu ejecutivo', 'Te contactamos por WhatsApp para coordinar el pago por transferencia o link de pago y asegurar tu cupo.'],
];

export default function Pasos() {
  return (
    <section id="inscripcion-pasos" className="relative py-20 lg:py-28 sec-light">
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col items-center text-center gap-4">
          <span className="eyebrow-l">Cómo inscribirte</span>
          <h2 className="h-display text-4xl lg:text-[52px] !leading-[1.04] text-fen-navy">Tres pasos y <span className="grad-text-l">listo.</span></h2>
        </div>
        <ol className="grid md:grid-cols-3 gap-4 mt-12">
          {PASOS.map(([n, t, d]) => (
            <li key={n} className="card-l p-6 premium-card">
              <div className="font-mono text-[#00704A] text-sm tracking-[0.14em]">{n}</div>
              <h3 className="font-display font-bold text-xl text-fen-navy mt-3 card-copy">{t}</h3>
              <p className="text-[14.5px] text-fen-gray mt-2 leading-relaxed card-copy">{d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-3xl p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
             style={{ background: 'radial-gradient(90% 120% at 100% 0%, rgba(58,11,155,0.9), transparent 60%), radial-gradient(70% 120% at 0% 100%, rgba(0,206,124,0.35), transparent 60%), #050B16', boxShadow: '0 40px 80px -40px rgba(12,35,64,0.6)' }}>
          <div>
            <h3 className="h-display text-3xl lg:text-4xl !leading-[1.04] text-white">Inscripciones abiertas.</h3>
            <p className="text-white/70 mt-2">Atiende: {CONTACTO.nombre} · {CONTACTO.cargo}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#/inscripcion" className="btn-cta">Inscribirme</a>
            <a href={waLink('Hola, quiero información del Seminario-Taller Actualización Tributaria 2027.')}
               target="_blank" rel="noreferrer" className="btn-ghost">WhatsApp {CONTACTO.telVisible}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
