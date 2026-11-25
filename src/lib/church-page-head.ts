const siteOrigin = "https://rccgjppnworg.lovable.app";

type ChurchPageMetadata = {
  title: string;
  description: string;
  path: string;
};

export function churchPageHead({ title, description, path }: ChurchPageMetadata) {
  const pageTitle = `${title} | RCCG Jesus People Parish`;
  const url = `${siteOrigin}${path}`;

  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}