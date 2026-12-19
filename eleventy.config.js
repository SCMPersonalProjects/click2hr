// Eleventy build configuration.
// Source lives in src/, the built site goes to _site/ (served by nginx, see Dockerfile).
import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  // Copy static files through unchanged
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  // Dates: "24 October 2026" for readers, ISO for machines
  eleventyConfig.addFilter("readableDate", (date) =>
    new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));

  // Render short Markdown strings from front matter (e.g. FAQ answers)
  const md = markdownIt({ html: true });
  eleventyConfig.addFilter("markdown", (text = "") => md.render(String(text)));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
