import Image from "@11ty/eleventy-img";
import path from "node:path";

// Turns "/assets/img/x.jpg" (or a CMS upload "/assets/uploads/x.jpg") into
// responsive WebP + JPEG with width/height set, so pages stay fast for Google.
async function image(src, alt = "", sizes = "100vw", cls = "", eager = false, widths = [480, 800, 1200]) {
  if (!src) return "";
  if (/^https?:\/\//.test(src)) {
    return `<img src="${src}" alt="${alt}" class="${cls}" loading="${eager ? "eager" : "lazy"}" decoding="async">`;
  }
  const file = path.join("src", src.replace(/^\//, ""));
  const meta = await Image(file, {
    widths: [...widths, "auto"].filter((w, i, a) => a.indexOf(w) === i),
    formats: ["webp", "jpeg"],
    outputDir: "_site/img/",
    urlPath: "/img/",
    sharpWebpOptions: { quality: 80 },
    sharpJpegOptions: { quality: 82, mozjpeg: true },
  });
  return Image.generateHTML(meta, {
    alt,
    sizes,
    class: cls || undefined,
    loading: eager ? "eager" : "lazy",
    decoding: "async",
    ...(eager ? { fetchpriority: "high" } : {}),
  });
}

// Absolute URL of the largest JPEG, for Open Graph and JSON-LD.
async function imageUrl(src, siteUrl) {
  if (!src) return "";
  if (/^https?:\/\//.test(src)) return src;
  const file = path.join("src", src.replace(/^\//, ""));
  const meta = await Image(file, { widths: [1200], formats: ["jpeg"], outputDir: "_site/img/", urlPath: "/img/" });
  return siteUrl.replace(/\/$/, "") + meta.jpeg[0].url;
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "assets/fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/Aya-Gamal-CV.pdf": "assets/Aya-Gamal-CV.pdf" });
  eleventyConfig.addPassthroughCopy({ "src/assets/uploads": "assets/uploads" });
  eleventyConfig.addPassthroughCopy({ "src/assets/og": "assets/og" });
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });
  eleventyConfig.ignores.add("src/static/**");

  eleventyConfig.addAsyncShortcode("image", image);
  eleventyConfig.addAsyncShortcode("imageUrl", imageUrl);

  eleventyConfig.addCollection("projects", (api) =>
    api
      .getFilteredByGlob("src/projects/*.md")
      .filter((p) => !p.data.draft)
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  eleventyConfig.addFilter("truthyValues", (o = {}) => Object.values(o).filter(Boolean));
  eleventyConfig.addFilter("byKind", (list = [], kind) =>
    (list || []).filter((g) => (kind === "image" ? !["desktop", "mobile"].includes(g.kind) : g.kind === kind)));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("abs", (p, base) => base.replace(/\/$/, "") + p);
  eleventyConfig.addFilter("youtubeId", (url = "") => {
    const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
    return m ? m[1] : "";
  });
  eleventyConfig.addFilter("plain", (s = "") => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
  eleventyConfig.addFilter("altUrl", (alts, lang, fallback) => ((alts || []).find((a) => a.lang === lang) || {}).url || fallback);
  eleventyConfig.addFilter("byUrl", (list, url) => (list.find((p) => p.url === url) || {}).data || {});
  eleventyConfig.addFilter("nextOf", (list, url) => {
    const i = list.findIndex((p) => p.url === url);
    return list[(i + 1) % list.length];
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
