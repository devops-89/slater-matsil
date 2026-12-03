"use client";

import { Box } from "@mui/material";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ComponentType, memo, useMemo } from "react";
import HeroSlideContent from "./components/HeroSlideContent";
import { HeroBannerItem } from "./components/heroData";

interface HeroSwiperProps {
  banners: HeroBannerItem[];
  SlideContent?: ComponentType<{ val: HeroBannerItem; priority?: boolean }>;
}

const EMBLA_OPTIONS = { loop: true, align: "start" } as const;

const EMBLA_SX = {
  width: "100%",
  overflow: "hidden",
} as const;

const CONTAINER_SX = {
  display: "flex",
  flexDirection: "row",
} as const;

const SLIDE_SX = {
  flex: "0 0 100%",
  minWidth: 0,
  paddingRight: "20px",
} as const;

const HeroSwiper = memo(({ banners, SlideContent = HeroSlideContent }: HeroSwiperProps) => {
  const plugins = useMemo(
    () => [Autoplay({ delay: 3000, stopOnInteraction: false })],
    []
  );
  const [emblaRef] = useEmblaCarousel(EMBLA_OPTIONS, plugins);

  return (
    <Box className="embla" ref={emblaRef} sx={EMBLA_SX}>
      <Box className="embla__container" sx={CONTAINER_SX}>
        {banners.map((val, i) => (
          <Box className="embla__slide" key={`${val.title}-${i}`} sx={SLIDE_SX}>
            <SlideContent val={val} priority={i === 0} />
          </Box>
        ))}
      </Box>
    </Box>
  );
});

HeroSwiper.displayName = "HeroSwiper";

export default HeroSwiper;
