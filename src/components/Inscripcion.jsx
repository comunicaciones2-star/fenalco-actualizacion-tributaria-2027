import { useEffect, useMemo, useState } from 'react';
import { MODALIDADES, CONTACTO, POLITICA_DATOS_URL, TEXTO_AUTORIZACION_DATOS, IVA, NOTA_IVA, calcularTarifa, fmtCOP, waLink } from '../config.js';
import { ModalidadTabs, VinculoToggle, VINCULOS, Participantes } from './Modalidades.jsx';

function initialFromHash() {
  const qs = window.location.hash.split('?')[1] || '';
  const p = new URLSearchParams(qs);
  const m = MODALIDADES[p.get('m')] ? p.get('m') : 'online';
  return { m, af: p.get('af') !== '0', n: Math.max(1, Number(p.get('n')) || 1) };
}

const inputCls = 'input-l';

function Field({ label, children, hint }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#280071]/80 uppercase">{label}</span>
      {children}
      {hint && <span className="text-[11.5px] text-fen-gray/80">{hint}</span>}
    </label>
  );
}

export default function Inscripcion() {
  const init = useMemo(initialFromHash, []);
  const [mod, setMod] = useState(init.m);
  const [vinculo, setVinculo] = useState(init.af ? 'afiliado' : 'no_afiliado');
  const af = vinculo === 'afiliado'; // emprendedor paga tarifa de no afiliado
  const [n, setN] = useState(init.n);
  const [f, setF] = useState({ nombre: '', apellido: '', doc: '', email: '', tel: '', empresa: '', cargo: '', nit: '', direccion: '', otros: '', factura: false, acepta: false });
  const [estado, setEstado] = useState('idle'); // idle | enviando | ok
  const [err, setErr] = useState('');
  const [cuenta, setCuenta] = useState(4);
  const [dup, setDup] = useState(null); // { codigo } si NEXO ya tenía la inscripción

  const m = MODALIDADES[mod];
  const grupo = m.precios.grupo;
  const maxGrupo = grupo?.max ?? 5;
  const t = calcularTarifa({ modalidad: mod, esAfiliado: af, participantes: Math.min(n, maxGrupo) });
  const set = (k) => (e) => setF(s => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const resumenTarifa = n > maxGrupo ? 'Grupo corporativo (a cotizar)' : t.consultar ? 'Por confirmar' : `${fmtCOP(t.valor)} c/u ${IVA} · ${t.etiqueta}`;
  const mensaje = [
    'Hola, me inscribí en el Seminario-Taller Actualización Tributaria 2027.',
    `• Modalidad: ${m.nombre} (${m.fechas})`,
    `• Nombre: ${f.nombre} ${f.apellido}`.trim(),
    `• Documento: ${f.doc}`,
    f.empresa && `• Empresa: ${f.empresa}${f.nit ? ` · NIT ${f.nit}` : ''}`,
    `• ${VINCULOS.find(([v]) => v === vinculo)[1].replace('Soy ', '').replace(/^./, c => c.toUpperCase())} · ${n} ${n === 1 ? 'participante' : 'participantes'}`,
    `• Tarifa: ${resumenTarifa}`,
    f.factura && '• Requiere factura a nombre de la empresa',
    'Quiero coordinar el pago.',
  ].filter(Boolean).join('\n');

  useEffect(() => {
    if (estado !== 'ok') return;
    if (cuenta <= 0) { window.location.href = waLink(mensaje); return; }
    const id = setTimeout(() => setCuenta(c => c - 1), 1000);
    return () => clearTimeout(id);
  }, [estado, cuenta]); // eslint-disable-line react-hooks/exhaustive-deps

  async function enviar(e) {
    e.preventDefault();
    setErr('');
    if (!f.acepta) { setErr('Debes autorizar el tratamiento de datos para continuar.'); return; }
    setEstado('enviando');
    const body = { ...f, modalidad: mod, vinculo, esAfiliado: af, participantes: n, tarifa: t.valor, tarifaEtiqueta: t.etiqueta };
    try {
      const ctrl = new AbortController();
      const to = setTimeout(() => ctrl.abort(), 7000);
      const r = await fetch('/api/crm/preinscripcion', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
      clearTimeout(to);
      if (r.status === 409) { const j = await r.json().catch(() => ({})); setDup({ codigo: j.codigo || null }); }
    } catch { /* el registro en CRM es best-effort: WhatsApp sigue siendo el canal de cierre */ }
    setEstado('ok');
  }

  if (estado === 'ok') {
    return (
      <div className="bg-deep min-h-screen text-white grid place-items-center px-6">
        <div className="glass-hi max-w-lg w-full p-8 text-center flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full grid place-items-center bg-fen-green text-[#04140B] text-2xl font-bold">✓</div>
          <h1 className="h-display text-3xl">¡Registro recibido!</h1>
          {dup && <p className="text-fen-greenHi text-sm">Ya tienes una inscripción registrada{dup.codigo ? ` (código ${dup.codigo})` : ''}.</p>}
          <p className="text-white/70">Te llevamos a WhatsApp con {CONTACTO.nombre} para coordinar el pago y confirmar tu cupo{cuenta > 0 ? ` en ${cuenta}…` : '.'}</p>
          <a href={waLink(mensaje)} className="btn-cta">Abrir WhatsApp ahora</a>
          <a href="#/" className="text-sm text-white/55 hover:text-white">Volver al inicio</a>
        </div>
      </div>
    );
  }

  return (
    <div className="sec-light min-h-screen">
      <header className="sticky top-0 z-50 bg-[#050B16]">
        <div className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <a href="#/"><img src="/logos/fenalco-santander-cb.svg" alt="Fenalco Santander" className="h-10 w-auto" /></a>
          <a href="#/" className="text-sm text-white/60 hover:text-white">← Volver</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 lg:py-14 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
        <form onSubmit={enviar} className="card-l p-6 lg:p-8 flex flex-col gap-6 text-fen-navy">
          <div>
            <span className="eyebrow-l">Inscripción</span>
            <h1 className="h-display text-3xl lg:text-[40px] !leading-[1.04] mt-2 text-fen-navy">Actualización Tributaria <span className="grad-text-l">2027.</span></h1>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#280071]/80 uppercase">Modalidad</span>
            <ModalidadTabs light value={mod} onChange={(v) => { setMod(v); setN(1); }} />
            <span className="text-[13px] text-fen-gray">{m.fechas} · {m.horario} · {m.intensidad} · {m.canal}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#280071]/80 uppercase">¿Cuál es tu vínculo con Fenalco Santander?</span>
              <VinculoToggle value={vinculo} onChange={setVinculo} />
            </div>
            {grupo && (
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#280071]/80 uppercase">Participantes</span>
                <Participantes light value={n} onChange={setN} max={maxGrupo} />
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Nombres *"><input required className={inputCls} value={f.nombre} onChange={set('nombre')} autoComplete="given-name" /></Field>
            <Field label="Apellidos *"><input required className={inputCls} value={f.apellido} onChange={set('apellido')} autoComplete="family-name" /></Field>
            <Field label="Cédula *"><input required inputMode="numeric" className={inputCls} value={f.doc} onChange={set('doc')} /></Field>
            <Field label="Celular (WhatsApp) *"><input required type="tel" inputMode="tel" className={inputCls} value={f.tel} onChange={set('tel')} autoComplete="tel" placeholder="300 000 0000" /></Field>
            <Field label="Correo *"><input required type="email" className={inputCls} value={f.email} onChange={set('email')} autoComplete="email" /></Field>
            <Field label="Cargo"><input className={inputCls} value={f.cargo} onChange={set('cargo')} autoComplete="organization-title" /></Field>
            <Field label={af ? 'Empresa afiliada *' : 'Empresa / Organización *'}><input required className={inputCls} value={f.empresa} onChange={set('empresa')} autoComplete="organization" /></Field>
            <Field label="NIT de la empresa *"><input required className={inputCls} value={f.nit} onChange={set('nit')} inputMode="numeric" /></Field>
            <div className="sm:col-span-2"><Field label="Dirección *"><input required className={inputCls} value={f.direccion} onChange={set('direccion')} autoComplete="street-address" /></Field></div>
          </div>

          {n > 1 && (
            <Field label="Nombres de los demás participantes" hint="Opcional. Tu ejecutivo los confirmará contigo.">
              <textarea rows={3} className={inputCls} value={f.otros} onChange={set('otros')} />
            </Field>
          )}

          <div className="flex flex-col gap-3">
            <label className="flex items-start gap-3 text-[13.5px] text-fen-navy/85">
              <input type="checkbox" className="mt-1 accent-[#00A363]" checked={f.factura} onChange={set('factura')} />
              Requiero factura a nombre de la empresa
            </label>
            <label className="flex items-start gap-3 text-[13.5px] text-fen-navy/85">
              <input type="checkbox" required className="mt-1 accent-[#00A363]" checked={f.acepta} onChange={set('acepta')} />
              <span className="text-[12px] leading-relaxed text-fen-navy/75">{TEXTO_AUTORIZACION_DATOS} <a href={POLITICA_DATOS_URL} target="_blank" rel="noreferrer" className="underline text-[#00704A] font-medium break-all">{POLITICA_DATOS_URL}</a>. *</span>
            </label>
          </div>

          {err && <p className="text-[13px] text-[#C62828]" role="alert">{err}</p>}

          <button type="submit" disabled={estado === 'enviando'} className="btn-cta justify-center disabled:opacity-60">
            {estado === 'enviando' ? 'Enviando…' : 'Enviar y continuar por WhatsApp'}
          </button>
          <p className="text-[12px] text-fen-gray -mt-2">El pago se coordina con un ejecutivo de Formación Empresarial (transferencia o link de pago). Tu cupo queda confirmado al recibir el pago.</p>
        </form>

        <aside className="p-6 lg:p-7 lg:sticky lg:top-24 flex flex-col gap-4 rounded-[20px] text-white" style={{ background: 'radial-gradient(90% 70% at 100% 0%, rgba(58,11,155,0.75), transparent 60%), radial-gradient(80% 60% at 0% 100%, rgba(0,206,124,0.22), transparent 60%), #050B16', boxShadow: '0 40px 80px -40px rgba(12,35,64,0.55)' }}>
          <span className="eyebrow">Resumen</span>
          <div className="font-display font-bold text-xl">Modalidad {m.nombre.toLowerCase()}</div>
          <ul className="text-[13.5px] text-white/70 flex flex-col gap-1.5">
            <li>{m.fechas}</li><li>{m.horario}</li><li>{m.intensidad} · {m.canal}</li>
          </ul>
          <div className="pt-4 border-t border-white/10" aria-live="polite">
            {n > maxGrupo ? (
              <div className="font-display font-bold text-2xl">Grupo corporativo</div>
            ) : t.consultar ? (
              <div className="font-display font-bold text-2xl">Tarifa por confirmar</div>
            ) : (
              <>
                <div className="font-mono text-[12px] text-white/40 line-through">{fmtCOP(m.precios.plena)} {IVA}</div>
                <div className="font-display font-bold text-[36px] leading-none mt-1"><span className="text-fen-green">$</span>{t.valor.toLocaleString('es-CO')}<span className="text-[15px] font-medium text-white/60 ml-2">{IVA}</span></div>
                <div className="font-mono text-[11px] tracking-[0.1em] text-fen-greenHi uppercase mt-2">{t.etiqueta}</div>
                {n > 1 && <div className="text-[13px] text-white/60 mt-1">Total {n} personas: {fmtCOP(t.valor * n)} {IVA}</div>}
                <div className="text-[12px] text-white/45 mt-2">{NOTA_IVA}</div>
              </>
            )}
          </div>
          <div className="text-[12.5px] text-white/50 pt-3 border-t border-white/10">
            Atiende: {CONTACTO.nombre}<br />{CONTACTO.cargo} · {CONTACTO.telVisible}
          </div>
        </aside>
      </main>
    </div>
  );
}
