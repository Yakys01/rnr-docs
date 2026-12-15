# RunRunApi Docs

[![Astro](https://img.shields.io/badge/Astro-7-FF5D01?logo=astro&logoColor=white)](https://astro.build/)
[![Starlight](https://img.shields.io/badge/Starlight-0.42-4C1D95)](https://starlight.astro.build/)
[![Bun](https://img.shields.io/badge/Bun-runtime-FBF0DF?logo=bun&logoColor=black)](https://bun.sh/)

Sitio de documentación pública de **RunRunApi** ([docs.runrunapi.com](https://docs.runrunapi.com/)). Construido con [Astro Starlight](https://starlight.astro.build/), con contenido e interfaz en español y salida 100 % estática.

## Características

- **Referencia de API interactiva** (Scalar) para la API de datos y la de WhatsApp.
- **Guías para chats humanos** (ChatGPT, Claude, Jan AI y otros) y **agentes de código** (Claude Code, Codex, OpenCode y otros) para conectar al MCP de RunRunApi.
- **Referencia MCP**: usuarios, compañías y convocatorias.
- **Consumo por agentes IA**: `/llms.txt`, `/llms-full.txt` y `/llms-small.txt` gracias a `starlight-llms-txt`.
- **Menú contextual por página**: copiar como Markdown, ver Markdown y abrir en ChatGPT/Claude.
- Zoom de imágenes, animaciones Lottie, tema oscuro/claro y redirección de rutas antiguas.

## Inicio rápido

Requisitos: [Bun](https://bun.sh/) y un archivo `.env` (copia de `.env.example`).

```bash
git clone git@github.com:Yakys01/rnr-docs.git
cd rnr-docs
bun install
cp .env.example .env
bun run dev
```

El dev server queda disponible en el puerto definido en `PORT` (por defecto `4322`).

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `PORT` | Puerto del dev server de Astro. |
| `APPWEB_URL` | URL de la plataforma (appweb). |
| `APPAPI_URL` | Endpoint de la API & MCP; se usa para descargar el OpenAPI. |
| `APPSUPP_URL` | URL de la página de soporte. |

`src/constants.ts` es el único lector de estas variables y no define fallbacks: si falta una, falla quien la use.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `bun install` | Instala dependencias. |
| `bun run dev` | Dev server en `PORT`. |
| `bun run build` | Build de producción en `dist/`. Ejecuta `fetch-spec.ts` antes de Astro. |
| `bun run check-types` | Verificación de tipos con `astro check` (no hay tests ni linter). |
| `bun run scripts/fetch-spec.ts` | Descarga solo el snapshot de OpenAPI a `public/openapi.json`. |

`scripts/fetch-spec.ts` baja el spec desde `${APPAPI_URL}/openapi/json`, le inyecta los links de la docs (`x-scalar-links`) y lo guarda en `public/openapi.json` (gitignoreado). Si el API no responde, reutiliza el último snapshot local; el build solo falla si no existe ninguno. **No edites `public/openapi.json`**: los cambios van en el script.

> `dev` no descarga el spec automáticamente. Si necesitas refrescarlo, corre `bun run scripts/fetch-spec.ts` antes de levantar el servidor.

## Estructura del proyecto

```text
public/            estáticos del sitio (imgs/ de las guías, svgs, lottie, openapi.json generado)
scripts/           fetch-spec.ts (snapshot del OpenAPI)
src/constants.ts   lectura centralizada de variables de entorno
src/content/docs/  contenido (.md/.mdx) en español
  agents/          guías para agentes de código
  data/            introducción a la API de datos
  docs/            introducción y panorama de la API
  humans/          guías para chats de IA
  mcp/             referencia de herramientas MCP
  whatsapp/        introducción a la API de WhatsApp
src/pages/         reference (Scalar), playgrounds de data/ y whatsapp/, y 404 propia
src/components/    Header y Footer propios
src/styles/        global.css (puentea tokens de Starlight y variables de Scalar)
astro.config.mjs   integraciones, plugins, redirects de rutas antiguas y sidebar
```

## Contenido y navegación

- Las páginas viven en `src/content/docs/` y se escriben en español. Las rutas de archivo están en inglés, pero las etiquetas y el contenido visible van en español.
- El sidebar se mantiene a mano en `astro.config.mjs`: una página nueva sin entrada ahí no aparece en la navegación.
- Las rutas antiguas en español redirigen a las nuevas vía `redirects` en `astro.config.mjs` (en estático Astro emite un HTML con meta refresh).
- El servicio de imágenes es `passthrough` (sin `sharp`): instala `sharp` antes de agregar imágenes raster al contenido.

## Contribuir

1. Crea una rama para tu cambio.
2. Edita el contenido o el código manteniendo el español en el texto visible.
3. Si agregas una página, añádela al sidebar en `astro.config.mjs`.
4. Ejecuta `bun run check-types` y, si tocaste contenido, `bun run dev` para revisar la página.
5. Abre un pull request explicando el cambio.

## Licencia

El contenido de la documentación se distribuye bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) y el código del sitio bajo [MIT](https://opensource.org/licenses/MIT). La marca y los logotipos de RunRunApi no están incluidos. Consulta [`LICENSE`](LICENSE) para el detalle.
