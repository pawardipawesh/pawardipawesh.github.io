import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = [
  ["/", "index.html"],
  ["/work.html", "work.html"],
  ["/testimonials.html", "testimonials.html"],
  ["/projects.html", "projects.html"],
  ["/learning.html", "learning.html"],
  ["/technical-papers.html", "technical-papers.html"],
  ["/blogs.html", "blogs.html"],
  ["/achievements.html", "achievements.html"],
  ["/contact.html", "contact.html"],
];

const vite = await createServer({
  configFile: path.join(root, "vite.config.mjs"),
  root,
  appType: "custom",
  logLevel: "silent",
  server: { middlewareMode: true },
});

try {
  const { App } = await vite.ssrLoadModule("/src/App.jsx");
  for (const [pathname, file] of pages) {
    const target = path.join(root, "dist", "client", file);
    const html = await readFile(target, "utf8");
    const markup = renderToString(createElement(App, { pathname }));
    const prerendered = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    if (prerendered === html) throw new Error(`Could not find the app root in ${file}`);
    await writeFile(target, prerendered);
  }
} finally {
  // The middleware-only SSR server may leave Vite's close promise pending in
  // GitHub Actions even after all prerendered files are written. Do not leave
  // an unsettled top-level await in this short-lived build process.
  void vite.close().catch((error) => {
    console.error("Could not close the Vite prerender server cleanly:", error);
    process.exitCode = 1;
  });
}

console.log(`Prerendered ${pages.length} pages for search crawlers and fast first paint.`);
