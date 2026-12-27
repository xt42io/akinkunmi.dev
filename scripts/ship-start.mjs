// Ship runs this Astro worker and Miniflare's D1 emulator in the same 512 MiB container.
// The homepage reads Now Playing on every render. Young-generation collections
// alone let workerd retain memory across those D1 calls until the container hit its limit.
process.env.MINIFLARE_WORKERD_V8_FLAGS =
  "--max-old-space-size=96 --max-semi-space-size=4 --gc-global";

await import("../.ship-web/server.mjs");
