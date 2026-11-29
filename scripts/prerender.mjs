// Renders the app to static HTML so crawlers and agents get real content without running JS.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

const file = new URL("../dist/index.html", import.meta.url);
const html = readFileSync(file, "utf8").replace("<!--app-html-->", render());
writeFileSync(file, html);
rmSync(new URL("../dist-ssr", import.meta.url), { recursive: true, force: true });
console.log("prerendered dist/index.html");
