import { site } from "@/data/site";

export default function sitemap() {
  return [
    {
      url: site.url,
    },
    {
      url: `${site.url}/projects`,
    },
  ];
}
