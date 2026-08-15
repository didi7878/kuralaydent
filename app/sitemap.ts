import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
  {
    url: "https://www.kuralaydent.kz/",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    url: "https://www.kuralaydent.kz/chelyustno-licevoj-hirurg-astana",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: "https://www.kuralaydent.kz/issechenie-uzdechki-astana",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: "https://www.kuralaydent.kz/lechenie-kariesa-astana",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: "https://www.kuralaydent.kz/protezirovanie-zubov-astana",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: "https://www.kuralaydent.kz/udalenie-zubov-astana",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: "https://www.kuralaydent.kz/hudozhestvennaya-restavraciya-zubov-astana",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  },
];
}
    
    
