// JEMHelp website build configuration (Eleventy 3).
// Built by Claude on 2026-12-05 for Jim Mitchell's JEMHelp site redesign.
import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownItAnchor from "markdown-it-anchor";

export default function (eleventyConfig) {
  // Page addresses can be served from a sub-folder (for example a GitHub Pages
  // test address such as /jemhelp-site/). Set PATH_PREFIX when building.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Headings get stable ids so the table of contents and shared links work.
  eleventyConfig.amendLibrary("md", (md) => {
    md.set({ html: true, typographer: true });
    md.use(markdownItAnchor, {
      level: [2, 3],
      slugify: (s) =>
        s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")
          .replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-"),
    });
    // Links to other websites open in a new tab and are marked as external.
    const defaultOpen = md.renderer.rules.link_open ||
      ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
    md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
      const href = tokens[idx].attrGet("href") || "";
      if (/^https?:\/\//.test(href) && !/jemhelp\.net/.test(href)) {
        tokens[idx].attrSet("target", "_blank");
        tokens[idx].attrSet("rel", "noopener");
        tokens[idx].attrJoin("class", "ext");
      }
      return defaultOpen(tokens, idx, options, env, self);
    };
  });

  // Table of contents built from the page's level-2 headings.
  eleventyConfig.addFilter("toc", (html) => {
    const items = [...String(html).matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)]
      .map((m) => ({ id: m[1], text: m[2].replace(/<[^>]+>/g, "").trim() }));
    return items;
  });

  eleventyConfig.addFilter("readableDate", (d) => {
    if (!d) return "";
    // YAML turns 2026-12-05 into a Date; a quoted value stays a string.
    const dt = d instanceof Date ? d : new Date(String(d).slice(0, 10) + "T12:00:00Z");
    return dt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  });

  eleventyConfig.addFilter("isoDate", (d) => {
    if (!d) return "";
    const dt = d instanceof Date ? d : new Date(String(d).slice(0, 10) + "T12:00:00Z");
    return dt.toISOString().slice(0, 10);
  });

  // Pages in a section, in menu order.
  eleventyConfig.addFilter("inSection", (pages, section) =>
    pages.filter((p) => p.data.section === section && !p.data.hub && !p.data.hidden && !p.data.sub)
      .sort((a, b) => (a.data.order || 99) - (b.data.order || 99)));

  // Adds the sub-folder prefix (if any) to an address, for places the base plugin can't reach.
  eleventyConfig.addFilter("withPrefix", (u) => ((process.env.PATH_PREFIX || "/").replace(/\/$/, "") + u));

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
