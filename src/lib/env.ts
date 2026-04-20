export function getEnvVar(key: string): string | undefined {
  try {
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext();
    return ctx.env?.[key] as string | undefined;
  } catch {
    return process.env[key];
  }
}