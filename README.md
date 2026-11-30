# Sitio de Patricia Wilde

Sitio web para la artista plástica Patricia Wilde. Construido con Next.js 14,
TypeScript y Tailwind CSS.

## Cómo correrlo localmente

Necesitás Node.js 18 o superior instalado.

```bash
npm install
npm run dev
```

Abrí http://localhost:3000 en el navegador.

## Cómo agregar un cuadro nuevo

1. Subí la imagen del cuadro a `public/cuadros/`. Usá un nombre de archivo
   en minúsculas, sin espacios ni acentos (ej. `nombre-del-cuadro.jpg`).
2. Abrí `src/data/cuadros.ts` y agregá un nuevo objeto al array `cuadros`,
   siguiendo el formato de los que ya están. El campo `slug` define la URL
   (`/galeria/ese-slug`) así que tiene que ser único.
3. Si el cuadro pertenece a una serie que no existe todavía, agregala
   primero en `src/data/series.ts`.
4. Guardá y el sitio se actualiza solo (si está corriendo `npm run dev`).

No hace falta ninguna base de datos ni panel de administración — el
catálogo entero vive en esos dos archivos de datos.

## Cómo activar los botones de WhatsApp

En cada cuadro y en la página de Contacto aparecen dos botones
con el mismo peso: "Escribir por WhatsApp" y "Escribir por mail". El de
WhatsApp se oculta solo hasta que definan el número.

Cuando lo tengan:

1. Abrí `src/lib/contacto.ts`
2. Completá `whatsappNumero` con el número en formato internacional, sin
   espacios ni signos. Ejemplo para Argentina:
   `"5493811234567"` (54 = país, 9 = celular, 381 = código de área sin el
   0, el resto sin el 15)
3. Guardá. El botón de WhatsApp aparece automáticamente en todo el sitio,
   con un mensaje precargado que menciona el cuadro por el que se
   consulta (cuando aplica).

En el mismo archivo está el mail de contacto (`email`), que ya funciona
desde el principio.



El formulario ya está armado y funciona, pero para que los mensajes
lleguen por mail hay que activar Web3Forms (gratis):

1. Entrá a https://web3forms.com y creá una cuenta con el mail de
   Patricia (o el que vayan a usar para gestionar consultas).
2. Te van a dar un "Access Key".
3. Copiá `.env.example` a un archivo nuevo llamado `.env.local`.
4. Pegá la key ahí: `WEB3FORMS_ACCESS_KEY=la-key-que-te-dieron`
5. Reiniciá el servidor (`npm run dev`).

Hasta que esto esté configurado, el formulario funciona igual pero solo
deja un registro en la consola del servidor (útil para probar).

## Estructura del proyecto

```
src/
  app/                  páginas del sitio (Next.js App Router)
    page.tsx            home
    sobre-ella/         biografía
    galeria/            listado y detalle de cuadros
    series/             listado y detalle de series
    contacto/           formulario
    api/contacto/       endpoint que envía el formulario por mail
  components/           componentes reutilizables (cards, header, footer...)
  data/
    cuadros.ts          ← el catálogo de obras, EDITAR ACÁ
    series.ts           ← las series de obra, EDITAR ACÁ
    types.ts            tipos de TypeScript (no hace falta tocar)
public/
  cuadros/              imágenes de las obras
```

## Cómo publicarlo (deploy)

La opción más simple y gratuita es Vercel (los creadores de Next.js):

1. Subí este proyecto a un repositorio de GitHub.
2. Entrá a https://vercel.com, conectá tu cuenta de GitHub.
3. Importá el repositorio — Vercel detecta que es Next.js automáticamente.
4. Si configuraste el formulario, agregá la variable de entorno
   `WEB3FORMS_ACCESS_KEY` en el panel de Vercel (Settings → Environment
   Variables) con el mismo valor que pusiste en `.env.local`.
5. Deploy. Te da una URL gratis tipo `patricia-wilde.vercel.app`.

Más adelante pueden comprar un dominio propio (ej. `patriciawilde.com`)
y conectarlo desde el mismo panel de Vercel.

## Próximos pasos pensados (no implementados todavía)

- **Venta online (e-shop)**: decidido por ahora NO implementarlo. Para
  arte original, la conversación por WhatsApp/mail suele cerrar mejor la
  venta que un checkout automático (preguntas sobre tamaño real, envío,
  negociación). Si en el futuro suman prints o reproducciones (donde sí
  hay stock real, no piezas únicas), ahí un e-shop tiene más sentido —
  el campo `precio` en `cuadros.ts` ya está listo para esa transición.
- **Que Patricia suba contenido sola**: si en el futuro no quieren depender
  de editar código para cada cuadro nuevo, se puede migrar `cuadros.ts` a
  un CMS visual (como Sanity) sin rehacer las páginas.
