import { CONTACTO, EVENT } from '../config.js';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src="/logos/fenalco-santander-cb.svg" alt="Fenalco Santander" className="h-10 w-auto" />
          <span className="w-px h-8 bg-white/15" />
          <img src="/logos/formacion-empresarial-blanco.svg" alt="Formación Empresarial" className="h-7 w-auto" />
        </div>
        <div className="text-xs text-white/55 max-w-md leading-relaxed">
          © Fenalco Santander · Cra. 20 #36-49 · Bucaramanga<br />
          {CONTACTO.email}
        </div>
        <div className="flex flex-col items-start md:items-end gap-1">
          <div className="flex items-center gap-4">
            <a href={EVENT.sitio} target="_blank" rel="noreferrer" className="text-xs text-white/65 hover:text-white">Sitio oficial</a>
            <a href={`tel:+${CONTACTO.wa}`} className="text-xs text-white/65 hover:text-white">+57 {CONTACTO.telVisible}</a>
          </div>
          <div className="font-mono text-[10px] text-white/40 tracking-[0.12em]">AT · 2027</div>
        </div>
      </div>
    </footer>
  );
}
