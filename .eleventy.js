module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("assets");

  eleventyConfig.addGlobalData("currentYear", () => new Date().getFullYear());

  eleventyConfig.addFilter("uniqueTopics", (items) => [
    ...new Set(items.map((item) => item.topic)),
  ]);

  return {
    dir: {
      input: "src",
      output: "docs",
    },
  };
};
