import starlight from "@astrojs/starlight";
import { defineConfig, passthroughImageService } from "astro/config";
import starlightContextualMenu from "starlight-contextual-menu";
import starlightImageZoom from "starlight-image-zoom";
import starlightLlmsTxt from "starlight-llms-txt";
import starlightThemeNext from "starlight-theme-next";
import lottie from "astro-integration-lottie";

import { ENV } from "./src/constants";

// Inyecta APPAPI_URL en el contenido (texto y bloques de código), donde MDX no
// puede interpolar expresiones.
// shortcut: los /index.md que genera starlight-markdown usan el body crudo y conservan la URL literal; resolver en el loader si importa.
const replaceApiBase = {
  name: "replace-api-base",
  enforce: "pre",
  transform(code, id) {
    const file = id.split("?")[0];
    if (!file.includes("/src/content/docs/") || !/\.mdx?$/.test(file)) return;
    if (!ENV.APPAPI_URL) throw new Error("APPAPI_URL no está definida");
    return { code: code.replaceAll("https://api.runrunapi.com", ENV.APPAPI_URL), map: null };
  },
};

export default defineConfig({
  // Dominio público de la doc: lo usan el sitemap y `starlight-llms-txt` para
  // las URLs absolutas de /llms.txt.
  site: "https://docs.runrunapi.com/",
  output: "static",
  // URLs viejas en español de páginas renombradas a rutas en inglés: en estático
  // Astro emite un HTML con meta refresh por cada entrada.
  redirects: {
    "/empezamos/": "/get-started/",
    "/soporte/": ENV.APPSUPP_URL,
    "/support/": ENV.APPSUPP_URL,
    "/chats-humanos/chatgpt/": "/humans/chatgpt/",
    "/chats-humanos/claude/": "/humans/claude/",
    "/chats-humanos/jania/": "/humans/jan/",
    "/agentes-ia/claude-code/": "/agents/claude-code/",
    "/agentes-ia/codex/": "/agents/codex/",
    "/agentes-ia/otros-proveedores/": "/agents/other-providers/",
    "/mcp/obtener-usuarios/": "/mcp/get-users/",
    "/mcp/obtener-companias/": "/mcp/get-companies/",
    "/mcp/obtener-convocatorias/": "/mcp/get-tenders/",
    "/docs/autenticacion/": "/docs/authentication/",
    "/docs/primeros-pasos/": "/docs/first-steps/",
    "/reference/": "/data/reference/",
  },
  server: { port: ENV.PORT },
  vite: { plugins: [replaceApiBase] },
  // Passthrough evita la dependencia nativa `sharp`: la media del hero es SVG y
  // no necesita optimización. Si se agregan imágenes raster, instalar sharp.
  image: { service: passthroughImageService() },
  integrations: [
    // Animaciones Lottie (astro-integration-lottie): inyecta el loader en todas
    // las páginas, pero solo descarga el player en las que tienen `data-lottie`.
    lottie(),
    starlight({
      title: "RunRunApi",
      favicon: "/favicon.ico",
      head: [
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          content: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "RunRunApi",
            url: "https://docs.runrunapi.com/",
            inLanguage: "es",
            description:
              "APIs REST y conector MCP para consultar usuarios, empresas y contratación pública del Perú (SUNAT y OSCE).",
          }),
        },
      ],
      // La 404 propia (src/pages/404.astro) es una página independiente: sin
      // esto Starlight registra además su propia ruta 404 duplicada.
      disable404Route: true,
      // Sitio monolingüe en español: `root` es la única locale, sin prefijo en
      // las rutas ni selector de idioma, y los textos de la interfaz salen de
      // las traducciones `es` de Starlight.
      locales: { root: { label: "Español", lang: "es" } },
      logo: {
        light: './public/logo-light.svg',
        dark: './public/logo-dark.svg',
        alt: 'RunRunApi',
      },
      customCss: ["./src/styles/global.css"],
      // Header y Footer propios: el tema Next no tiene nav en el header (la tenía
      // lucode) y el footer agrega la nav del sitio y el copyright.
      components: {
        Header: "./src/components/Header.astro",
        Footer: "./src/components/Footer.astro",
      },
      sidebar: [
        { label: "Introducción", link: "/docs/" },
        { label: "Empezamos", link: "/get-started/" },
        {
          label: "Para chats humanos",
          items: [
            { label: "Introducción", link: "/humans/" },
            { label: "ChatGPT", link: "/humans/chatgpt/", attrs: { "data-icon": "openai" } },
            { label: "Claude", link: "/humans/claude/", attrs: { "data-icon": "claude" } },
            { label: "Jan AI", link: "/humans/jan/", attrs: { "data-icon": "jan-ia" } },
            { label: "Otros proveedores", link: "/humans/other-providers/" },
          ],
        },
        {
          label: "Para agentes IA",
          items: [
            { label: "Introducción", link: "/agents/" },
            { label: "Claude Code", link: "/agents/claude-code/", attrs: { "data-icon": "claudecode" } },
            { label: "Codex", link: "/agents/codex/", attrs: { "data-icon": "codex" } },
            { label: "OpenCode", link: "/agents/opencode/", attrs: { "data-icon": "opencode" } },
            { label: "Otros proveedores", link: "/agents/other-providers/" },
          ],
        },
        {
          label: "MCP Referencia",
          items: [
            { label: "Introducción", link: "/mcp/" },
            { label: "Obtener usuarios", link: "/mcp/get-users/" },
            { label: "Obtener compañías", link: "/mcp/get-companies/" },
            { label: "Obtener convocatorias", link: "/mcp/get-tenders/" },
          ],
        },
        {
          label: "Api Datos Referencia",
          items: [
            { label: "Introducción", link: "/data/" },
            { label: "Playground", link: "/data/reference/" },
          ],
        },
        {
          label: "Api WhatsApp Referencia",
          items: [
            { label: "Introducción", link: "/whatsapp/" },
            { label: "Playground", link: "/whatsapp/reference/" },
          ],
        },
        {
          label: "Soporte",
          link: ENV.APPSUPP_URL,
          attrs: {
            "data-icon": "external",
            target: "_blank",
            rel: "noopener noreferrer",
          },
        },
      ],
      plugins: [
        starlightThemeNext(),
        // Menú contextual por página: copiar como Markdown, ver Markdown y
        // abrir la página en ChatGPT/Claude.
        starlightContextualMenu({
          actions: ["copy", "view", "chatgpt", "claude"],
        }),
        // Zoom de imágenes: clic para ampliarlas en un diálogo, con el alt como pie.
        starlightImageZoom(),
        // Genera /llms.txt, /llms-full.txt y /llms-small.txt para agentes IA.
        starlightLlmsTxt(),
      ],
    }),
  ],
});
