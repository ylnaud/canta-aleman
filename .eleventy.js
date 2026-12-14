// Canta Alemán — configuración de Eleventy (11ty).
// Genera la web estática en _site/ a partir de src/.
module.exports = function (eleventyConfig) {
  // Assets de la app (JS/CSS) tal cual, en /assets/
  eleventyConfig.addPassthroughCopy("src/assets");
  // PWA: service worker, manifest e icono en la raíz del sitio
  eleventyConfig.addPassthroughCopy({ "src/sw.js": "sw.js" });
  eleventyConfig.addPassthroughCopy({ "src/manifest.webmanifest": "manifest.webmanifest" });
  eleventyConfig.addPassthroughCopy({ "src/icon.svg": "icon.svg" });

  return {
    dir: {
      input: "src",
      output: "_site",
      data: "_data",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
