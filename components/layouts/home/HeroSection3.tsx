"use client";

import { usePageData } from "@/store/usePageData";
import { COLORS } from "@/utils/enum";
import { getUpdatedDetails } from "@/utils/storeUpdater";
import { Box, Container } from "@mui/material";
import { ComponentType, useEffect, useMemo, useState } from "react";
import HeroSlideContent from "./components/HeroSlideContent";
import { buildHeroBanners, HeroBannerItem } from "./components/heroData";

const SECTION_SX = {
  height: "auto",
  minHeight: { xs: "auto", md: "460px", lg: "520px" },
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  mt: 2,
  mb: 4,
  py: { xs: 4, md: 4, lg: 5 },
  backgroundColor: COLORS.LIGHT_GREY,
  borderTop: "1px solid #000 ",
  borderBottom: "1px solid #000 ",
  position: "relative",
} as const;

const CONTAINER_SX = { position: "relative" } as const;

const CONTENT_WRAPPER_SX = {
  width: "100%",
  position: "relative",
  zIndex: 1,
} as const;

const HeroSection3 = ({ apiData }: { apiData?: Record<string, unknown> }) => {
  const { details: storeDetails } = usePageData();

  const details = useMemo(
    () => (apiData ? getUpdatedDetails("home", apiData) : storeDetails),
    [apiData, storeDetails]
  );

  const globalBanners = details?.homepage?.heroSection;
  const banners = useMemo(
    () => buildHeroBanners(globalBanners),
    [globalBanners]
  );

  const [SwiperComponent, setSwiperComponent] = useState<ComponentType<{
    banners: HeroBannerItem[];
  }> | null>(null);

  useEffect(() => {
    let active = true;
    import("./HeroSwiper").then((mod) => {
      if (active) {
        setSwiperComponent(() => mod.default);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <Box sx={SECTION_SX}>
      <Container maxWidth="lg" sx={CONTAINER_SX}>
        <Box sx={CONTENT_WRAPPER_SX}>
          {SwiperComponent ? (
            <SwiperComponent banners={banners} />
          ) : (
            banners.length > 0 && (
              <HeroSlideContent val={banners[0]} priority />
            )
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection3;
