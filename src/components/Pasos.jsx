import { CONTACTO, waLink } from '../config.js';

const PASOS = [
  ['01', 'Elige tu modalidad', 'Online por Zoom (01–04 feb) o presencial en el Auditorio Fenalco (09 feb).'],
  ['02', 'Déjanos tus datos', 'Completa el formulario de inscripción en menos de un minuto.'],
  ['03', 'Confirma con tu ejecutivo', 'Te contactamos por WhatsApp para coordinar el pago por transferencia o link de pago y asegurar tu cupo.'],
];

export default function Pasos() {
  return (
    <section id="inscripcion-pasos" className="relative py-20 lg:py-28 border-t border-white/[0.06]">
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col items-center text-center gap-4">
          <span className="eyebrow">Cómo inscribirte</span>
          <h2 className="h-display text-4xl lg:text-[52px] text-white">Tres pasos y <span className="grad-text">listo.</span></h2>
        </div>
        <ol className="grid md:grid-cols-3 gap-4 mt-12">
          {PASOS.map(([n, t, d]) => (
            <li key={n} className="glass p-6 premium-card">
              <div className="font-mono text-fen-green text-sm tracking-[0.14em]">{n}</div>
              <h3 className="font-display font-bold text-xl text-white mt-3 card-copy">{t}</h3>
              <p className="text-sm text-white/65 mt-2 leading-relaxed card-copy">{d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-3xl p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
             style={{ background: 'linear-gradient(120deg, rgba(0,206,124,0.16), rgba(40,0,113,0.35))', border: '1px solid rgba(0,206,124,0.30)' }}>
          <div>
            <h3 className="h-display text-3xl lg:text-4xl text-white">Inscripciones abiertas.</h3>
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
