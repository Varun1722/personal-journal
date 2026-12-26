/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_ROOT_URL || "http://localhost:3000",
  generateRobotsTxt: true,
  // Build time is not a real modification date, so don't claim it as one.
  autoLastmod: false,
  // Only pages worth landing on from a search result.
  exclude: [
    "/admin",
    "/admin/*",
    "/api/*",
    "/*.txt",
    "/*.png",
    "/*.ico",
    "/flashcards",
    "/gallery",
    "/hn",
    "/search",
    "/tags",
    "/tweet",
    "/wave",
    "/wiki",
  ],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }],
  },
};
