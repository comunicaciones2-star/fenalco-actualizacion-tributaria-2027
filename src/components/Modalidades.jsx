import { useState } from 'react';
import { MODALIDADES, EXPERTOS, IVA, NOTA_IVA, calcularTarifa, fmtCOP, preventaActiva, waLink } from '../config.js';
import { FOTOS } from './Hero.jsx';

export function ModalidadTabs({ value, onChange, light = false }) {
  return (
    <div role="tablist" aria-label="Modalidad" className={`inline-grid grid-cols-2 p-1 rounded-full ${light ? 'bg-white border border-[#0C2340]/15' : 'bg-white/[0.04] border border-white/10'}`}>
      {Object.values(MODALIDADES).map(m => (
        <button key={m.id} role="tab" aria-selected={value === m.id} onClick={() => onChange(m.id)}
                className={`px-5 sm:px-7 py-2.5 rounded-full font-display font-semibold text-sm transition
                  ${value === m.id ? 'bg-fen-green text-[#04140B] shadow-cta' : light ? 'text-fen-navy/70 hover:text-fen-navy' : 'text-white/70 hover:text-white'}`}>
          {m.nombre}
        </button>
      ))}
    </div>
  );
}

export function AfiliadoToggle({ value, onChange, light = false }) {
  return (
    <div role="radiogroup" aria-label="Tipo de participante" className="grid grid-cols-2 gap-2">
      {[[true, 'Soy afiliado'], [false, 'No soy afiliado']].map(([v, l]) => (
        <button key={l} role="radio" aria-checked={value === v} onClick={() => onChange(v)}
                className={`rounded-xl px-3 py-2.5 text-[13px] font-medium border transition
                  ${value === v ? (light ? 'border-[#00A363] bg-[#00CE7C]/10 text-[#00704A] font-semibold' : 'border-fen-green/60 bg-fen-green/10 text-fen-greenHi') : (light ? 'border-[#0C2340]/15 bg-white text-fen-gray hover:border-[#0C2340]/35' : 'border-white/10 text-white/65 hover:border-white/25')}`}>
          {l}
        </button>
      ))}
    </div>
  );
}

// Vínculo con Fenalco: mismas opciones que el campo "afiliacion" de NEXO.
export const VINCULOS = [['afiliado', 'Soy afiliado'], ['no_afiliado', 'No soy afiliado'], ['emprendedor', 'Soy emprendedor']];

export function VinculoToggle({ value, onChange }) {
  return (
    <div role="radiogroup" aria-label="Vínculo con Fenalco Santander" className="grid grid-cols-3 gap-2">
      {VINCULOS.map(([v, l]) => (
        <button type="button" key={v} role="radio" aria-checked={value === v} onClick={() => onChange(v)}
                className={`rounded-xl px-2 py-2.5 text-[13px] font-medium border transition
                  ${value === v ? 'border-[#00A363] bg-[#00CE7C]/10 text-[#00704A] font-semibold' : 'border-[#0C2340]/15 bg-white text-fen-gray hover:border-[#0C2340]/35'}`}>
          {l}
        </button>
      ))}
    </div>
  );
}

export function Participantes({ value, onChange, max = 5, light = false }) {
  const btn = `w-9 h-9 rounded-lg border grid place-items-center text-lg disabled:opacity-30 ${light ? 'border-[#0C2340]/20 bg-white text-fen-navy hover:bg-[#0C2340]/5' : 'border-white/15 text-white/80 hover:bg-white/5'}`;
  return (
    <div className="flex items-center gap-3">
      <button type="button" className={btn} onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1} aria-label="Menos">−</button>
      <span className="font-display font-bold text-xl w-10 text-center tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={btn} onClick={() => onChange(Math.min(max + 1, value + 1))} disabled={value > max} aria-label="Más">+</button>
      <span className={`text-[12.5px] ${light ? 'text-fen-gray' : 'text-white/55'}`}>{value > max ? `Más de ${max}` : value === 1 ? 'persona' : 'personas'}</span>
    </div>
  );
}

const Row = ({ k, v }) => (
  <div className="grid grid-cols-[110px_1fr] gap-3 py-3 border-t border-white/[0.07] first:border-t-0">
    <dt className="font-mono text-[10.5px] tracking-[0.12em] text-white/45 uppercase pt-0.5">{k}</dt>
    <dd className="text-[14.5px] text-white/90">{v}</dd>
  </div>
);

export default function Modalidades() {
  const [mod, setMod] = useState('online');
  const [af, setAf] = useState(true);
  const [n, setN] = useState(1);
  const m = MODALIDADES[mod];
  const grupo = m.precios.grupo;
  const maxGrupo = grupo?.max ?? 5;
  const excede = n > maxGrupo;
  const t = calcularTarifa({ modalidad: mod, esAfiliado: af, participantes: Math.min(n, maxGrupo) });
  const preventa = mod === 'presencial' && preventaActiva();
  const q = new URLSearchParams({ m: mod, af: af ? '1' : '0', n: String(n) }).toString();
  const msg = `Hola, quiero información del Seminario-Taller Actualización Tributaria 2027 · modalidad ${m.nombre}` +
    ` · ${af ? 'afiliado' : 'no afiliado'} · ${n} ${n === 1 ? 'persona' : 'personas'}.`;

  return (
    <section id="modalidades" className="relative py-20 lg:py-28 border-t border-white/[0.06]">
      <div className="absolute pointer-events-none rounded-full blur-3xl"
           style={{ right: '-10%', top: '10%', width: 600, height: 600, background: 'radial-gradient(closest-side, rgba(0,206,124,0.14), transparent 70%)' }} />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col items-center text-center gap-4">
          <span className="eyebrow">Modalidades e inversión</span>
          <h2 className="h-display text-4xl lg:text-[52px] !leading-[1.04] text-white">Elige cómo <span className="grad-text">vivirlo.</span></h2>
          <p className="text-white/65 max-w-xl">Mismo temario, dos formatos. Selecciona la modalidad y tu tipo de participante para ver la inversión.</p>
          <div className="mt-3"><ModalidadTabs value={mod} onChange={(v) => { setMod(v); setN(1); }} /></div>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-5 mt-10" role="tabpanel">
          {/* Detalle */}
          <div className="glass p-6 lg:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display font-bold text-2xl text-white">Modalidad {m.nombre.toLowerCase()}</h3>
              <span className="badge green"><span className="dot" />{m.canal}</span>
            </div>
            <p className="text-white/60 text-sm mt-2">{m.nota}</p>
            <dl className="mt-5">
              <Row k="Fechas" v={<>{m.fechas} <span className="text-white/45">· {m.dias}</span></>} />
              <Row k="Horario" v={m.horario} />
              <Row k="Intensidad" v={m.intensidad} />
              <Row k={mod === 'online' ? 'Plataforma' : 'Lugar'} v={m.lugar} />
              <Row k={m.expertos.length > 1 ? 'Expertos' : 'Experto'} v={
                <div className="flex flex-wrap gap-2">
                  {m.expertos.map(k => (
                    <span key={k} className="inline-flex items-center gap-2 pr-3 rounded-full bg-white/[0.05] border border-white/10">
                      <img src={FOTOS[k]} alt="" className="w-7 h-7 rounded-full object-cover object-top" />
                      <span className="text-[13px]">{EXPERTOS[k].nombre}</span>
                    </span>
                  ))}
                </div>} />
              <Row k="Incluye" v="Certificado oficial · 100% deducible de renta" />
            </dl>
          </div>

          {/* Precio */}
          <div className="glass-hi p-6 lg:p-8 flex flex-col gap-5" style={{ boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6)' }}>
            <div className="flex items-center justify-between">
              <span className="eyebrow">Tu inversión</span>
              {preventa && <span className="deadline"><span className="pulse" />PREVENTA HASTA 30 DIC</span>}
            </div>
            <AfiliadoToggle value={af} onChange={setAf} />
            {grupo && (
              <div>
                <div className="font-mono text-[10.5px] tracking-[0.12em] text-white/45 uppercase mb-2">Participantes · grupo de {grupo.min} a {grupo.max} con tarifa especial</div>
                <Participantes value={n} onChange={setN} max={maxGrupo} />
              </div>
            )}

            <div className="pt-4 border-t border-white/10" aria-live="polite">
              {excede ? (
                <>
                  <div className="font-display font-bold text-3xl text-white">Grupo corporativo</div>
                  <p className="text-sm text-white/60 mt-2">Para más de {maxGrupo} personas tu ejecutivo te arma una propuesta.</p>
                </>
              ) : t.consultar ? (
                <>
                  <div className="font-display font-bold text-3xl text-white">Consulta la tarifa</div>
                  <p className="text-sm text-white/60 mt-2">La preventa terminó. Tu ejecutivo te confirma la tarifa vigente.</p>
                </>
              ) : (
                <>
                  <div className="font-mono text-[12px] text-white/40 line-through">{fmtCOP(m.precios.plena)} {IVA}</div>
                  <div className="font-display font-bold text-[44px] leading-none text-white mt-1 tabular-nums">
                    <span className="text-fen-green">$</span>{t.valor.toLocaleString('es-CO')}
                    <span className="text-[16px] font-medium text-white/60 ml-2">{IVA}</span>
                  </div>
                  <div className="font-mono text-[11px] tracking-[0.1em] text-fen-greenHi uppercase mt-2">{t.etiqueta}</div>
                  {t.esGrupo && <div className="text-[13px] text-white/60 mt-1">Total {n} personas: {fmtCOP(t.valor * n)} {IVA}</div>}
                  <div className="text-[12px] text-white/45 mt-2">{NOTA_IVA}</div>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2.5 mt-auto">
              <a href={`#/inscripcion?${q}`} className="btn-cta justify-center">Inscribirme en {m.nombre.toLowerCase()}</a>
              <a href={waLink(msg)} target="_blank" rel="noreferrer" className="btn-ghost justify-center">Preguntar por WhatsApp</a>
              <p className="text-[12px] text-white/45 text-center">El pago se coordina con un ejecutivo de Formación: transferencia o link de pago.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
