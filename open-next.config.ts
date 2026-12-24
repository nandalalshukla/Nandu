import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const config = defineCloudflareConfig();
// Invoke Next.js directly so `pnpm build` (`opennextjs-cloudflare build`)
// can run in Cloudflare Workers Builds without recursive script invocation.
config.buildCommand = "pnpm exec next build";

export default config;
