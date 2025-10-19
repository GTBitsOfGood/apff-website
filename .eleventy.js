module.exports = function(eleventyConfig) {
  // Copy CMS admin and assets straight through to _site
  eleventyConfig.addPassthroughCopy({ "admin": "admin" });
  eleventyConfig.addPassthroughCopy({ "assets": "assets" });

  // Ignore reference/documentation files
  eleventyConfig.ignores.add("task.md");
  eleventyConfig.ignores.add("figma.md");
  eleventyConfig.ignores.add("CLAUDE.md");
  eleventyConfig.ignores.add("README.md");

  // Set input/output
  return {
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"]
  };
};
