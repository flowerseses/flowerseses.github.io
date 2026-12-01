import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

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

  return {
    dir: { input: "src", output: "docs", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
  };
}
