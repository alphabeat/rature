import { existsSync } from 'fs';
import path from "path";
import { defineConfig, type Plugin } from 'vite';
import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';

// `vite preview` serves the root index.html (the prerendered home) for `/about` instead of `about/index.html`,
// which breaks hydration. Same lookup as nginx.conf: prerendered page first, SPA shell for the app routes.
function previewLikeNginx(): Plugin {
  return {
    name: 'preview-like-nginx',
    configurePreviewServer(server) {
      const outDir = path.resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, _res, next) => {
        const [pathname, query = ''] = (req.url ?? '/').split('?');
        const search = query ? `?${query}` : '';
        if (/^\/(processing|document|settings)(\/|$)/.test(pathname)) {
          req.url = `/__spa-fallback.html${search}`;
        } else if (!path.extname(pathname) && existsSync(path.join(outDir, pathname, 'index.html'))) {
          req.url = `${pathname.replace(/\/$/, '')}/index.html${search}`;
        }
        next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  plugins: [
    reactRouter(),
    tailwindcss(),
    previewLikeNginx(),
    viteStaticCopy({
			targets: [
				{
					src: "node_modules/mupdf/dist/mupdf-wasm.wasm",
					dest: "node_modules/.vite/deps",
				},
        {
          // The ONNX runtime builds Transformers.js loads (see token-classification-model.ts).
          src: "node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded{,.asyncify}.{wasm,mjs}",
          dest: ".",
        },
			]
		}),
  ],
  server: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  },
  worker: {
    format: 'es',
  },
  build: {
    target: "esnext",
    minify: "esbuild",
    cssCodeSplit: true,
    sourcemap: false,
  },
  optimizeDeps: {
		exclude: ["mupdf"],
  },
});
