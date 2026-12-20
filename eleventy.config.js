// Eleventy build configuration.
// Source lives in src/, the built site goes to _site/ (served by nginx, see Dockerfile).
import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  // True for preview builds (npm run preview); used to keep previews out of search engines
  eleventyConfig.addGlobalData("isPreview", !!process.env.PREVIEW);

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

  // "On this page" menu: plain <h2> headings in an article body get an id, and are listed.
  // Headings with a class (e.g. call-out boxes) are left out on purpose.
  const slug = (text) => text.replace(/<[^>]+>/g, "").toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  eleventyConfig.addFilter("withHeadingIds", (html = "") =>
    html.replace(/<h2>(.*?)<\/h2>/g, (_, text) => `<h2 id="${slug(text)}">${text}</h2>`)
  );
  eleventyConfig.addFilter("headings", (html = "") =>
    [...html.matchAll(/<h2>(.*?)<\/h2>/g)].map(([, text]) => ({ id: slug(text), text: text.replace(/<[^>]+>/g, "") }))
  );

  // Preview builds (npm run preview) rewrite site-root links such as "/css/base.css" or "/blog/"
  // into relative links, so the built pages also work when opened from a sub-folder
  // (e.g. a private preview link) instead of the top of a domain.
  if (process.env.PREVIEW) {
    eleventyConfig.addTransform("relative-links", function (html) {
      if (!this.page.outputPath || !this.page.outputPath.endsWith(".html")) return html;
      const rel = this.page.outputPath.replace(/^\.?\/?_preview\//, "");
      const depth = rel.split("/").length - 1;
      const up = "../".repeat(depth);
      return html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, path) => {
        let [file, hash = ""] = path.split("#");
        if (file === "" || file.endsWith("/")) file += "index.html";
        return `${attr}="${up}${file}${hash ? "#" + hash : ""}"`;
      });
    });
  }

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
