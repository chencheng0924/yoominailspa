import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// Amplify rewrites unknown extensions such as .mp4 to index.html.
// Emit the same bytes under .js, which the existing rule already serves.
function amplifySafeMp4() {
  return {
    name: "amplify-safe-mp4",
    apply: "build",
    enforce: "pre",
    async resolveId(source, importer) {
      if (!source.split("?")[0].endsWith(".mp4")) return null;
      const resolved = await this.resolve(source, importer, { skipSelf: true });
      if (!resolved || resolved.external) return null;
      return `\0amplify-mp4:${resolved.id}`;
    },
    load(id) {
      if (!id.startsWith("\0amplify-mp4:")) return null;
      const file = id.slice("\0amplify-mp4:".length).split("?")[0];
      const referenceId = this.emitFile({
        type: "asset",
        name: basename(file).replace(/\.mp4$/i, ".js"),
        source: readFileSync(file),
      });
      return `export default import.meta.ROLLUP_FILE_URL_${referenceId}`;
    },
  };
}
// import legacy from '@vitejs/plugin-legacy'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    amplifySafeMp4(),
    vue(),
    // legacy({
    //   targets: ['defaults', 'not IE 11', 'Chrome 52'],
    //   modernPolyfills: true
    //   // polyfills: ['es.promise.finally', 'es/map', 'es/set']
    // }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  base: "/",
  // build: {
  //   target: ['ios11'],
  //   minify: 'terser'
  // },
});
