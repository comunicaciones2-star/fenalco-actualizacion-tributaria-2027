// Registra la preinscripción en NEXO (public-forms). Best-effort:
// si NEXO no está configurado o falla, la landing sigue y el cierre se hace por WhatsApp.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Método no permitido' });
  }

  let body = req.body || {};
  if (typeof req.body === 'string') {
    try { body = JSON.parse(req.body || '{}'); } catch { return res.status(400).json({ message: 'Body JSON inválido.' }); }
  }
  if (!String(body.nombre || '').trim()) return res.status(400).json({ message: 'El nombre es obligatorio.' });
  if (!body.acepta) return res.status(400).json({ message: 'Falta la autorización de tratamiento de datos.' });
  for (const [k, etiqueta] of [['apellido', 'apellido'], ['doc', 'cédula'], ['empresa', 'empresa'], ['nit', 'NIT'], ['direccion', 'dirección']]) {
    if (!String(body[k] || '').trim()) return res.status(400).json({ message: `El campo ${etiqueta} es obligatorio.` });
  }

  // Valores que acepta NEXO para tipoAfiliacionDeclarada (routes/publicForms.js).
  const VINCULOS = ['afiliado', 'no_afiliado', 'emprendedor'];
  const vinculo = VINCULOS.includes(body.vinculo) ? body.vinculo : (body.esAfiliado ? 'afiliado' : 'no_afiliado');

  const modalidad = body.modalidad === 'presencial' ? 'presencial' : 'online';
  const baseUrl = process.env.CRM_BASE_URL;
  const apiKey = process.env.CRM_API_KEY;
  // Presencial sin evento propio en NEXO: se registra en el evento online y la modalidad
  // queda visible en respuestas.modalidad = "presencial".
  const slugOnline = process.env.CRM_EVENT_SLUG_ONLINE || process.env.CRM_EVENT_SLUG;
  const eventSlug = modalidad === 'presencial'
    ? (process.env.CRM_EVENT_SLUG_PRESENCIAL || slugOnline)
    : slugOnline;

  if (!baseUrl || !apiKey || !eventSlug) {
    return res.status(200).json({ success: false, skipped: true, message: 'CRM no configurado; se continúa por WhatsApp.' });
  }

  const nit = String(body.nit || '').trim();
  const direccion = String(body.direccion || '').trim();

  // Contrato NEXO POST /api/public-forms/:slug/inscripciones (header x-api-key = SATELITE_API_KEY):
  // campos con mapaA van en la raíz; los demás en respuestas[clave]. NIT y dirección se envían
  // en ambos sitios porque su clave/mapaA depende de cómo se configuró el formulario del evento.
  const payload = {
    nombre: String(body.nombre || '').trim(),
    apellido: String(body.apellido || '').trim(),
    cedula: String(body.doc || '').trim(),
    email: String(body.email || '').trim(),
    telefono: String(body.tel || '').trim(),
    cargo: String(body.cargo || '').trim(),
    empresa: String(body.empresa || '').trim(),
    nit,
    direccion,
    tipoAfiliacionDeclarada: vinculo,
    origen: 'landing',
    // Schema nuevo (camposFormulario): NEXO estampa texto, versión, fecha e IP.
    consentimientos: [{ clave: 'tratamiento_datos', aceptado: true }],
    // Schema viejo (habeasData), por compatibilidad.
    consentimiento: { autorizado: true },
    respuestas: {
      modalidad,
      participantes: String(body.participantes || 1),
      otrosParticipantes: String(body.otros || ''),
      nit,
      direccion,
      requiereFactura: body.factura ? 'si' : 'no',
      tarifaCotizada: body.tarifa == null ? '' : String(body.tarifa),
      tarifaEtiqueta: String(body.tarifaEtiqueta || ''),
      canalPago: 'whatsapp-ejecutivo',
    },
  };

  const endpoint = `${baseUrl.replace(/\/$/, '')}/api/public-forms/${encodeURIComponent(eventSlug)}/inscripciones`;
  try {
    const crmRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey },
      body: JSON.stringify(payload),
    });
    const raw = await crmRes.text();
    let data; try { data = raw ? JSON.parse(raw) : {}; } catch { data = { raw }; }
    if (crmRes.status === 409) {
      return res.status(409).json({ success: false, duplicado: true, codigo: data?.codigo || null, message: 'Ya tienes una inscripción registrada.' });
    }
    if (!crmRes.ok) {
      // El usuario igual sigue a WhatsApp; el error queda en los logs de la función.
      console.error('[preinscripcion] NEXO rechazó la inscripción', { status: crmRes.status, slug: eventSlug, modalidad, message: data?.message || data?.error || data?.raw });
      return res.status(502).json({ message: data?.message || 'NEXO rechazó la preinscripción.', crmStatus: crmRes.status });
    }
    return res.status(200).json({ success: true, id: data?.id || null, codigo: data?.codigo || null });
  } catch (error) {
    console.error('[preinscripcion] No se pudo conectar con NEXO', { slug: eventSlug, modalidad, error: error?.message });
    return res.status(502).json({ message: 'No se pudo conectar con NEXO.', detail: error?.message || 'Error desconocido' });
  }
}
