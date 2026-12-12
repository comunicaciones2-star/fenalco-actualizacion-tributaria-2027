# Actualización Tributaria 2027 · Landing

Seminario-Taller de Fenalco Santander · Formación Empresarial.
React 18 + Vite 5 + Tailwind 3. Despliegue en Vercel (preset **Vite**).

## Flujo de inscripción
1. Landing → selector de **modalidad** (Online / Presencial) + afiliado/no afiliado + participantes (grupo 3–5 en presencial).
2. `#/inscripcion` → formulario → `POST /api/crm/preinscripcion` (registro en NEXO, *best-effort*).
3. Redirección a **WhatsApp** del ejecutivo con el resumen. El pago (transferencia / link de pago) lo gestiona Formación. **Sin pasarela en la landing.**

## Dónde se edita
| Qué | Archivo |
|---|---|
| Fechas, horarios, temario, expertos, precios, contacto | `src/config.js` |
| Fin de preventa presencial (30-dic-2026) | `PREVENTA_HASTA` en `src/config.js` |
| Datos pendientes sin tocar código | variables `VITE_*` en Vercel (ver `.env.example`) |
| Registro en NEXO | `api/crm/preinscripcion.js` + `CRM_*` en Vercel |

## Pendientes (marcados `PENDIENTE` en el código)
- Ejecutivo de atención / WhatsApp Lilibeth Quintanilla, 310 235 5262, ejecutivaformacion1@fenalcosantander.com.co (por defecto en `src/config.js`).
- Tarifas presencial **después** de la preventa → hoy muestra "Consulta la tarifa".
- Hora de inicio/fin de la jornada presencial.
- Teléfono de habeas data: omitido del texto de autorización hasta que Jurídico valide la fuente oficial.
- Todos los valores se muestran "+ IVA" (instrucción de la Gerente de Formación).
- Evento propio de NEXO para presencial (mientras tanto se usa el slug online con `respuestas.modalidad = "presencial"`).

## Desarrollo
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
```
