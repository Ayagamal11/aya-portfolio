// Arabic version of every project page, built from the same project files.
const pick = (d, k) => d.p?.data?.[`${k}_ar`] || d.p?.data?.[k];
export default {
  eleventyComputed: {
    title: (d) => pick(d, "title"),
    type: (d) => pick(d, "type"),
    description: (d) => pick(d, "description"),
    cover: (d) => d.p?.data?.cover,
    categories: (d) => d.p?.data?.categories || [],
    tools: (d) => d.p?.data?.tools || "",
    live_url: (d) => d.p?.data?.live_url || "",
    projDate: (d) => d.p?.data?.date,
    alternates: (d) => [
      { lang: "en", url: d.p?.url },
      { lang: "ar", url: `/ar/work/${d.p?.page?.fileSlug}/` },
    ],
  },
};
