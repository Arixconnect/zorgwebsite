import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
if (!/^(\/[a-zA-Z0-9_-]+)*$/.test(prefix)) throw Error("Ongeldig basispad");
const result = spawnSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      PREVIEW_EXPORT: "1",
      NEXT_PUBLIC_STATIC_PREVIEW: "1",
      NEXT_PUBLIC_BASE_PATH: prefix,
    },
  },
);
if (result.status !== 0) process.exit(result.status || 1);
writeFileSync("out/.nojekyll", "");
const missing = readFileSync("out/404.html", "utf8");
const fallback = `<script>(()=>{const base=${JSON.stringify(prefix)};const path=location.pathname.slice(base.length).replace(/\\/$/,'');if(/^\\/(webshop\\/(product|categorie)|nieuws|beheer\\/(producten|bestellingen|nieuws))\\/[a-z0-9-]+$/i.test(path))location.replace(base+'/demo/?pad='+encodeURIComponent(path))})()</script>`;
writeFileSync("out/404.html", missing.replace("</head>", fallback + "</head>"));
