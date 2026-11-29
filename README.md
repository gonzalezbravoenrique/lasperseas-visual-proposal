# Las Perseas · propuesta visual

Visor interactivo de pantallazos preparado como propuesta comercial para Complejo Rural Las Perseas. No es la web definitiva: permite recorrer distintas vistas del concepto sin implementar todavía el producto completo.

## Contenido

- Inicio
- Vista general de alojamientos
- Fichas de los apartamentos 5 y 8
- Contacto por WhatsApp
- Navegación adaptada a móvil y escritorio

## Capturas de pantalla

<table>
  <tr>
    <td align="center"><strong>Inicio</strong></td>
    <td align="center"><strong>Alojamientos</strong></td>
  </tr>
  <tr>
    <td><img src="public/screens/01-inicio.png" alt="Pantalla de inicio de Las Perseas" width="420"></td>
    <td><img src="public/screens/02-alojamientos.png" alt="Vista de alojamientos de Las Perseas" width="420"></td>
  </tr>
  <tr>
    <td align="center"><strong>Apartamento 5</strong></td>
    <td align="center"><strong>Apartamento 8</strong></td>
  </tr>
  <tr>
    <td><img src="public/screens/03-apartamento-5.png" alt="Ficha visual del apartamento 5" width="420"></td>
    <td><img src="public/screens/04-apartamento-8.png" alt="Ficha visual del apartamento 8" width="420"></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>Contacto por WhatsApp</strong></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="public/screens/05-contacto.png" alt="Sección de contacto por WhatsApp" width="420"></td>
  </tr>
</table>

## Funcionamiento

El frontal está en `public/` y usa HTML, CSS y JavaScript sin framework. El Worker de `src/index.js` sirve los archivos estáticos y, una vez superada la fecha definida en `PUBLIC_UNTIL`, redirige las visitas a `/privado/`.

La restricción por correo y PIN se gestiona en Cloudflare Access y no forma parte de este repositorio. En producción, el acceso está limitado a la cuenta autorizada en Cloudflare Zero Trust.

## Desarrollo local

```bash
npm install
npm run dev
```

## Comprobación y despliegue

```bash
npm run check
npm run deploy
```

El despliegue está configurado para `lasperseas.egbravo.com` mediante Cloudflare Workers.

