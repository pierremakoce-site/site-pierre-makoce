export default function(eleventyConfig) {
  // Affichage des dates en français
eleventyConfig.addFilter("dateFr", function(date) {
  if (!date) return "";

  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Paris"
  }).format(new Date(date));
});
  eleventyConfig.addCollection("archives", function(collectionApi) {
    return collectionApi.getFilteredByGlob("contenus/archives/*.md");
  });

  // Collection des photographies et documents
eleventyConfig.addCollection("mediatheque", function(collectionApi) {
  return collectionApi.getFilteredByGlob("contenus/mediatheque/*.md");
});

// Collection des romans
eleventyConfig.addCollection("romans", function(collectionApi) {
  return collectionApi.getFilteredByGlob("contenus/romans/*.md");
});

// Collection des actualités littéraires
eleventyConfig.addCollection("actualites", function(collectionApi) {
  return collectionApi.getFilteredByGlob("contenus/actualites/*.md");
});

// Collection du bureau de l'auteur
eleventyConfig.addCollection("bureau", function(collectionApi) {
  return collectionApi.getFilteredByGlob("contenus/bureau/*.md");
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
