import { base } from "./model";
import { knownPaths } from "./routes";

const staticRoutes = new Set(knownPaths);
const dynamicPage =
  /^\/(?:webshop\/(?:product|categorie)|nieuws|beheer\/(?:producten|bestellingen|nieuws))\/[a-z0-9-]+$/i;

// Static hosts have no server route for records created after the build.
export function href(path: string) {
  if (
    process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" &&
    !staticRoutes.has(path) &&
    dynamicPage.test(path)
  ) {
    return base + "/demo/?pad=" + encodeURIComponent(path);
  }
  return base + (path === "/" ? "/" : path.replace(/\/$/, "") + "/");
}

export function browserPath() {
  const path =
    decodeURI(location.pathname.slice(base.length)).replace(/\/$/, "") || "/";
  const local = new URLSearchParams(location.search).get("pad");
  return path === "/demo" && local && dynamicPage.test(local) ? local : path;
}
