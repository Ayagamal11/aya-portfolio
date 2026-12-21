export default {
  layout: "project.njk",
  permalink: "/work/{{ page.fileSlug }}/",
  lang: "en",
  eleventyComputed: {
    alternates: (data) => [
      { lang: "en", url: `/work/${data.page.fileSlug}/` },
      { lang: "ar", url: `/ar/work/${data.page.fileSlug}/` },
    ],
  },
};
