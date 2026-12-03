import slider4 from "@/home/slider/slider4_opt.webp";
import slider5 from "@/home/slider/slider5.webp";
import slider6 from "@/home/slider/slider6.webp";
import { StaticImageData } from "next/image";

export interface HeroBannerItem {
  title: string;
  description: string;
  img: string | StaticImageData;
  fallbackImg: StaticImageData;
}

export interface ApiHeroSlide {
  title?: string;
  description?: string;
  imageDownloadUrl?: string | { url?: string } | null;
  imageUrl?: string | { url?: string } | null;
  image?: string | { url?: string } | null;
}

export const DEFAULT_HERO_BANNERS: ReadonlyArray<{
  img: StaticImageData;
  title: string;
  description: string;
}> = [
  {
    img: slider4,
    title: "Protecting the Ideas That Change the World.",
    description:
      "Partnering with the world’s leading innovators to protect their most valuable intellectual property and secure their competitive advantage globally. ",
  },
  {
    img: slider5,
    title: "Leadership for the Technologies of Tomorrow",
    description:
      "Strategic IP counsel for innovations derived from the world's largest R&D investments.",
  },
  {
    img: slider6,
    title: "IP Without Borders. Strategy Without Compromise.",
    description:
      "Delivering intellectual property solutions for clients across more than 50 countries.",
  },
];

export function resolveHeroImageUrl(
  imageField: string | { url?: string } | null | undefined
): string | null {
  if (!imageField || imageField === "deleted") return null;

  const rawUrl =
    typeof imageField === "string"
      ? imageField
      : typeof imageField === "object" && imageField.url
        ? imageField.url
        : "";

  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const normalized =
    !trimmed.startsWith("http") &&
    !trimmed.startsWith("/") &&
    trimmed.includes("s3")
      ? `https://${trimmed}`
      : trimmed;

  return normalized.replace(/ /g, "%20");
}

export function buildHeroBanners(globalBanners: unknown): HeroBannerItem[] {
  const apiSlides = Array.isArray(globalBanners) ? globalBanners : [];

  return DEFAULT_HERO_BANNERS.map((def, idx) => {
    const apiSlide: ApiHeroSlide = apiSlides[idx] || {};
    return {
      title: apiSlide.title || def.title,
      description: apiSlide.description || def.description,
      img:
        resolveHeroImageUrl(
          apiSlide.imageDownloadUrl || apiSlide.imageUrl || apiSlide.image
        ) || def.img,
      fallbackImg: def.img,
    };
  });
}
