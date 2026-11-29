import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/static": "static" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/.nojekyll": ".nojekyll" });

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
