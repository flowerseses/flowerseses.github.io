import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import fs from "node:fs";

const ALBUMS_FILE = new URL("./src/_data/albums.json", import.meta.url);
let cache = { mtime: 0, byKey: null, byName: null };

function photoIndex() {
  const { mtimeMs } = fs.statSync(ALBUMS_FILE);
  if (mtimeMs === cache.mtime) return cache;
  const byKey = Object.create(null);
  const byName = Object.create(null);
  for (const album of JSON.parse(fs.readFileSync(ALBUMS_FILE, "utf8"))) {
    for (const image of album.images) {
      const rec = { ...image, album: album.slug, albumTitle: album.title };
      byKey[`${album.slug}/${image.file}`] = rec;
      (byName[image.file] ??= []).push(rec);          // bare filename -> candidates
    }
  }
  cache = { mtime: mtimeMs, byKey, byName };
  return cache;
}

function resolvePhoto(key) {
  const { byKey, byName } = photoIndex();
  if (byKey[key]) return byKey[key];
  const hits = byName[key] ?? [];
  if (hits.length === 1) return hits[0];               // unique filename is enough
  if (hits.length > 1)
    throw new Error(`photo "${key}" is in ${hits.map((h) => h.album).join(", ")} — write "album/${key}"`);
  throw new Error(`photo "${key}" is not listed in src/_data/albums.json`);
}

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const anchor = (file) =>
  file.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/static": "static" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/.nojekyll": ".nojekyll" });
  const isoDate = (d) => new Date(d).toISOString().slice(0, 10);

  eleventyConfig.addFilter("htmlDateString", isoDate);
  eleventyConfig.addFilter("date", isoDate);          // alias: keeps existing {{ x | date }} working
  eleventyConfig.addFilter("readableDate", (d) =>
    new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(d))
  );
  // Rewrites every <img> in the output. No shortcodes, no plugin in templates.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp"],
    widths: [480, 1024, 1600],
    htmlOptions: {
      imgAttributes: { alt: "", loading: "lazy", decoding: "async" },
      fallback: "largest",
    },
  });

    eleventyConfig.addShortcode("photo", function (key, caption) {
    const p = resolvePhoto(key);
    const id = anchor(p.file);
    return `<figure class="post-photo" id="fig-${id}">
<a href="/photos/${p.album}/#p-${id}"><img src="/photos/${p.album}/${p.file}" alt="${esc(p.alt)}" sizes="(min-width: 42em) 40rem, 92vw" eleventy:widths="480,960" loading="lazy" decoding="async"></a>
<figcaption>${esc(caption ?? p.alt)}</figcaption>
</figure>`;
  });

  eleventyConfig.addPairedShortcode("row", (content, cls = "") =>
    `<div class="row ${cls}">${content}</div>`);

  return {
    dir: { input: "src", output: "docs", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
  };
}
