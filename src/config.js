// ─────────────────────────────────────────────────────────────
// Configuración central · Seminario-Taller Actualización Tributaria 2027
// Editar AQUÍ cambia textos, fechas, precios y contacto en toda la landing.
// Los valores marcados PENDIENTE se pueden sobrescribir sin tocar código
// con variables VITE_* en Vercel (ver .env.example).
// ─────────────────────────────────────────────────────────────
const env = import.meta.env;
const num = (v, fallback) => (v === undefined || v === '' ? fallback : Number(v));

// Habeas data: basado en el texto oficial de NEXO (fenalco-crm config/consentimientoDatos.js).
// Sin teléfono de contacto: las fuentes oficiales no coinciden, lo valida Jurídico.

// Todos los valores de la landing son MÁS IVA (instrucción de la Gerencia de Formación).
export const IVA = '+ IVA';
export const NOTA_IVA = 'Valores más IVA';

export const POLITICA_DATOS_URL = env.VITE_POLITICA_DATOS_URL || 'https://fenalcosantander.com.co/tratamiento-de-datos/';
export const TEXTO_AUTORIZACION_DATOS =
  'Autorizo a FENALCO Santander, NIT 890.201.284-7, para recolectar, almacenar, consultar, ' +
  'actualizar, usar y conservar mis datos personales, así como contactarme, con el fin de ' +
  'gestionar mi participación en el Seminario-Taller Actualización Tributaria 2027 y mantenerme ' +
  'informado sobre futuras actividades, eventos, capacitaciones, programas, servicios, beneficios, ' +
  'convocatorias y demás iniciativas institucionales y comerciales de FENALCO Santander, incluyendo ' +
  'el envío de información y material publicitario, promocional y comercial. Podré ejercer mis ' +
  'derechos de consulta, actualización, rectificación, supresión y revocatoria a través de ' +
  'habeasdata@fenalcosantander.com.co o en Carrera 20 # 36 - 49, Bucaramanga, ' +
  'Santander. Declaro conocer la Política de Tratamiento de Datos Personales disponible en';

export const EVENT = {
  nombre: 'Actualización Tributaria 2027',
  tipo: 'Seminario · Taller',
  lema: 'Anticipa, aplica y asegura el cierre fiscal de tu organización.',
  sede: 'Auditorio Fenalco Santander · Cra. 20 #36-49, Bucaramanga',
  email: 'educacioncontinua@fenalcosantander.com.co',
  sitio: 'https://fenalcosantander.com.co/formacion/',
};

// Atención y pago: lo gestiona un ejecutivo de Formación por WhatsApp
// (transferencia, link de pago, etc.). No hay pasarela en la landing.
// PENDIENTE confirmar ejecutivo de atención (por defecto: quien solicitó las piezas).
export const CONTACTO = {
  nombre: env.VITE_CONTACTO_NOMBRE || 'Lilibeth Quintanilla',
  cargo: 'Ejecutiva de Formación Empresarial',
  telVisible: env.VITE_CONTACTO_TEL || '310 235 5262',
  wa: env.VITE_CONTACTO_WA || '573102355262',
  email: env.VITE_CONTACTO_EMAIL || 'ejecutivaformacion1@fenalcosantander.com.co',
};

export const EXPERTOS = {
  'cesar-anzola': {
    nombre: 'Cesar Anzola',
    rol: 'Experto Tributarista',
    bio: 'Magíster en Dirección y Gestión Tributaria, contador público, especialista en Derecho Tributario y Aduanero y en NIIF. Docente de pregrado y posgrado en la Pontificia Universidad Javeriana y la Universidad Sergio Arboleda. Conferencista nacional y consultor de compañías del sector real.',
  },
  'edgar-castaneda': {
    nombre: 'Edgar Castañeda',
    rol: 'Experto Tributarista',
    bio: 'Magíster en Dirección y Gestión Tributaria, contador público, especialista en Derecho Tributario y en NIIF. Certificado internacionalmente en NIIF por el ICAEW (Colegio de Contadores de Gales e Inglaterra).',
  },
  'carlos-guerra': {
    nombre: 'Carlos Guerra',
    rol: 'Impuestos con Botas',
    bio: 'Contador público de la Universidad de San Buenaventura, especialista en Gerencia de Impuestos de la Universidad de Antioquia y magíster en Derecho Comercial de la Universidad Externado de Colombia. Culminó estudios de Derecho en la Fundación Universitaria Colombo Internacional.',
  },
  'lucero-tellez': {
    nombre: 'Lucero Tellez',
    rol: 'Abogada Especialista',
    bio: 'Abogada especialista en Probatorio Público y Administrativo, con maestría en Gerencia Tributaria. Profesora de la Javeriana, el Rosario, la Sergio Arboleda, Cámaras de Comercio y Fenalco. Servidora pública en la DIAN con más de 33 años de experiencia en materia tributaria.',
  },
};

// Temario (igual para ambas modalidades; online profundiza más).
export const TEMAS = [
  { tag: 'IVA', titulo: 'IVA', gancho: 'El impuesto se decide desde la operación',
    desc: 'Operaciones gravadas, exentas y excluidas, IVA descontable y ajustes por devoluciones o notas crédito. Caso guiado sobre diferencias entre facturación, auxiliares y declaración.',
    fecha: '01 feb', experto: 'cesar-anzola' },
  { tag: 'RET', titulo: 'Retención en la fuente', gancho: 'La decisión detrás de cada pago',
    desc: 'Concepto, momento, base y tarifa, con énfasis en servicios y honorarios de personas naturales. Caso guiado desde el soporte hasta la conciliación con el Formulario 350.',
    fecha: '02 feb', experto: 'edgar-castaneda' },
  { tag: 'REN', titulo: 'Renta empresarial', gancho: 'Del cierre contable a una declaración sustentada',
    desc: 'Cierre del año gravable 2026, costos y deducciones, conciliación fiscal y papeles de trabajo. Caso guiado para explicar el paso de la utilidad contable a la renta fiscal.',
    fecha: '03 feb', experto: 'carlos-guerra' },
  { tag: 'PRO', titulo: 'Procedimiento tributario', gancho: 'Llegó una comunicación de la DIAN, ¿qué sigue?',
    desc: 'Comunicaciones persuasivas, solicitudes de información y actos administrativos. Expediente simulado para revisar notificaciones, términos, pruebas y alternativas de respuesta.',
    fecha: '04 feb', experto: 'lucero-tellez' },
  { tag: '+', titulo: 'Otros aspectos de la reforma tributaria', gancho: 'Lo que también cambia en 2027',
    desc: 'Otros aspectos de relevancia en la reforma tributaria.',
    fecha: '04 feb', experto: 'cesar-anzola', extra: true },
];

// Preventa presencial: hasta el 30 de diciembre de 2026 (hora Colombia).
export const PREVENTA_HASTA = new Date('2026-12-30T23:59:59-05:00');
export const preventaActiva = (now = new Date()) => now <= PREVENTA_HASTA;

export const MODALIDADES = {
  online: {
    id: 'online',
    nombre: 'Online',
    canal: 'Zoom',
    fechas: '01 al 04 de febrero de 2027',
    fechasCorto: '01–04 feb 2027',
    dias: 'Lunes a jueves',
    horario: '6:00 p.m. a 9:00 p.m.',
    intensidad: '12 horas',
    lugar: 'Plataforma Zoom',
    expertos: ['cesar-anzola', 'edgar-castaneda', 'carlos-guerra', 'lucero-tellez'],
    nota: 'Cuatro expertos, una sesión por tema. Mayor profundidad.',
    precios: {
      plena: 350000,
      afiliado: 250000,
      particular: 300000,
      grupo: { min: 3, max: 5, afiliado: 237500, particular: 285000 },
      // Etiquetas de la tarifa individual (sobre la plena de $350.000).
      etiquetas: { afiliado: 'Incluye bono de $100.000', particular: 'Incluye bono de $50.000' },
    },
  },
  presencial: {
    id: 'presencial',
    nombre: 'Presencial',
    canal: 'Auditorio Fenalco',
    fechas: '9 de febrero de 2027',
    fechasCorto: '09 feb 2027',
    dias: 'Martes',
    horario: 'Jornada completa', // PENDIENTE hora de inicio y fin
    intensidad: '8 horas',
    lugar: 'Auditorio Fenalco Santander · Cra. 20 #36-49, Bucaramanga',
    expertos: ['cesar-anzola'],
    nota: 'Un experto, jornada intensiva de día completo.',
    precios: {
      plena: 550000,
      // Preventa (hasta 30 dic 2026)
      afiliado: 440000,
      particular: 495000,
      grupo: { min: 3, max: 5, afiliado: 412500, particular: 467500 },
      // PENDIENTE: tarifas después de la preventa. null = "consulta con tu ejecutivo".
      post: env.VITE_PRESENCIAL_POST_AFILIADO
        ? { afiliado: num(env.VITE_PRESENCIAL_POST_AFILIADO), particular: num(env.VITE_PRESENCIAL_POST_PARTICULAR) }
        : null,
    },
  },
};

// Emprendedor = tarifa particular (esAfiliado=false). Devuelve { valor, etiqueta, esGrupo, consultar }
export function calcularTarifa({ modalidad, esAfiliado, participantes = 1, now = new Date() }) {
  const p = MODALIDADES[modalidad].precios;
  const tipo = esAfiliado ? 'afiliado' : 'particular';
  if (modalidad === 'presencial' && !preventaActiva(now)) {
    if (!p.post) return { valor: null, consultar: true, etiqueta: 'Consulta la tarifa vigente' };
    return { valor: p.post[tipo], etiqueta: esAfiliado ? 'Tarifa afiliado' : 'Tarifa particular' };
  }
  if (p.grupo && participantes >= p.grupo.min) {
    return { valor: p.grupo[tipo], esGrupo: true, etiqueta: `Grupo de ${p.grupo.min} a ${p.grupo.max} · por persona` };
  }
  const pre = modalidad === 'presencial' ? 'Preventa ' : '';
  if (p.etiquetas) return { valor: p[tipo], etiqueta: p.etiquetas[tipo] };
  return { valor: p[tipo], etiqueta: pre + (esAfiliado ? 'afiliado' : 'particular') };
}

export const fmtCOP = (n) => '$ ' + Number(n).toLocaleString('es-CO');

export function waLink(texto) {
  return `https://wa.me/${CONTACTO.wa}?text=${encodeURIComponent(texto)}`;
}
