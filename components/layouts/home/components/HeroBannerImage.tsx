"use client";

import OptimizedImage from "@/components/widgets/common/OptimizedImage";
import slider4 from "@/home/slider/slider4_opt.webp";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { StaticImageData } from "next/image";
import { memo } from "react";

interface HeroBannerImageProps {
  src?: string | StaticImageData;
  fallbackSrc?: StaticImageData | string;
  alt: string;
  priority: boolean;
}

const IMAGE_CONTAINER_SX = {
  width: "100%",
  height: "100%",
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;

const IMAGE_STYLE = { objectFit: "cover", borderRadius: 20 } as const;

const HeroBannerImage = memo(
  ({ src, fallbackSrc = slider4, alt, priority }: HeroBannerImageProps) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const targetSrc = isMobile ? fallbackSrc : src || fallbackSrc;

    return (
      <Box sx={IMAGE_CONTAINER_SX}>
        <OptimizedImage
          src={targetSrc}
          fallbackSrc={fallbackSrc}
          alt={alt}
          fill
          sizes="(max-width:900px) 100vw, 50vw"
          style={IMAGE_STYLE}
          priority={priority}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          quality={60}
        />
      </Box>
    );
  }
);

HeroBannerImage.displayName = "HeroBannerImage";

export default HeroBannerImage;
