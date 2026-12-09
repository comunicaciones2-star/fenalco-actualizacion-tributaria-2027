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

  const modalidad = body.modalidad === 'presencial' ? 'presencial' : 'online';
  const baseUrl = process.env.CRM_BASE_URL;
  const apiKey = process.env.CRM_API_KEY;
  const eventSlug = modalidad === 'presencial'
    ? (process.env.CRM_EVENT_SLUG_PRESENCIAL || process.env.CRM_EVENT_SLUG)
    : (process.env.CRM_EVENT_SLUG_ONLINE || process.env.CRM_EVENT_SLUG);

  if (!baseUrl || !apiKey || !eventSlug) {
    return res.status(200).json({ success: false, skipped: true, message: 'CRM no configurado; se continúa por WhatsApp.' });
  }

  const payload = {
    nombre: String(body.nombre || '').trim(),
    apellido: String(body.apellido || '').trim(),
    cedula: String(body.doc || '').trim(),
    email: String(body.email || '').trim(),
    telefono: String(body.tel || '').trim(),
    cargo: String(body.cargo || '').trim(),
    empresa: String(body.empresa || '').trim(),
    tipoAfiliacionDeclarada: body.esAfiliado ? 'afiliado' : 'no_afiliado',
    consentimiento: { autorizado: true, version: 'at-2027-v1' },
    respuestas: {
      modalidad,
      participantes: String(body.participantes || 1),
      otrosParticipantes: String(body.otros || ''),
      nit: String(body.nit || ''),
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
    if (!crmRes.ok) return res.status(502).json({ message: data?.message || 'NEXO rechazó la preinscripción.', crmStatus: crmRes.status });
    return res.status(200).json({ success: true, crmResponse: data });
  } catch (error) {
    return res.status(502).json({ message: 'No se pudo conectar con NEXO.', detail: error?.message || 'Error desconocido' });
  }
}
