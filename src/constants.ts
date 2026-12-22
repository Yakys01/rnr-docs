import "dotenv/config";

/**
 * Mapeo de las variables de entorno del docs, en un solo lugar. `dotenv/config`
 * carga el `.env` del cwd y las variables del entorno tienen prioridad.
 */
const missing = ["PORT", "APPWEB_URL", "APPAPI_URL", "APPSUPP_URL"].filter(
  (name) => !process.env[name],
);
if (missing.length > 0) {
  throw new Error(`Faltan variables de entorno: ${missing.join(", ")} (revisa .env)`);
}

export const ENV = {
  /** Puerto del dev server (Astro). */
  PORT: Number(process.env.PORT),
  /** Plataforma (appweb). */
  APPWEB_URL: process.env.APPWEB_URL!,
  /** Endpoint de la API & MCP (appapi). */
  APPAPI_URL: process.env.APPAPI_URL!,
  /** Página de soporte. */
  APPSUPP_URL: process.env.APPSUPP_URL!,
} as const;
