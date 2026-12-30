export default function(eleventyConfig) {
  eleventyConfig.addCollection("archives", function(collectionApi) {
    return collectionApi.getFilteredByGlob("contenus/archives/*.md");
  });

  // Collection des photographies et documents
eleventyConfig.addCollection("mediatheque", function(collectionApi) {
  return collectionApi.getFilteredByGlob("contenus/mediatheque/*.md");
});

  // Conserver les ressources du site
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("admin");

  // Conserver les fichiers CSS et JavaScript
  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("script.js");
  eleventyConfig.addPassthroughCopy("jeu-extraits.js");
  eleventyConfig.addPassthroughCopy("newsletter-config.js");

  // Conserver les fichiers des jeux
  eleventyConfig.addPassthroughCopy("extraits-tome-1.json");
  eleventyConfig.addPassthroughCopy("extraits-tome-2.json");
  eleventyConfig.addPassthroughCopy("extraits-echo-origines.json");

  // Conserver les pages HTML existantes
  eleventyConfig.addPassthroughCopy("index.html");
  eleventyConfig.addPassthroughCopy("loup-rouge.html");
  eleventyConfig.addPassthroughCopy("aigles.html");
  eleventyConfig.addPassthroughCopy("avis-lecteurs.html");
  eleventyConfig.addPassthroughCopy("eclats-vie-1.html");
  eleventyConfig.addPassthroughCopy("eclats-vie-2.html");
  eleventyConfig.addPassthroughCopy("echo-origines.html");
  eleventyConfig.addPassthroughCopy("merci.html");


  return {
    dir: {
      input: ".",
      includes: "_includes",
      output: "_site"
    },
    templateFormats: ["md", "njk"]
  };
}
