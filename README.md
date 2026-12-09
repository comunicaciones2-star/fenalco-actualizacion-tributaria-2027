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
- Ejecutivo de atención / WhatsApp (por defecto: Leidy Julieth Luna Gamboa, 315 822 3711).
- Tarifas presencial **después** de la preventa → hoy muestra "Consulta la tarifa".
- ¿Tarifa grupal online? → hoy no se ofrece.
- Hora de inicio/fin de la jornada presencial.
- URL de la política de tratamiento de datos.
- Slugs de los eventos en NEXO (uno por modalidad).

## Desarrollo
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
```
