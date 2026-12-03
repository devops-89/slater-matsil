"use client";

import { COLORS } from "@/utils/enum";
import { adelle, tradeGothic } from "@/utils/fonts";
import { Box, Button, Grid, Typography } from "@mui/material";
import Link from "next/link";
import { memo } from "react";
import HeroBannerImage from "./HeroBannerImage";
import { HeroBannerItem } from "./heroData";

interface HeroSlideContentProps {
  val: HeroBannerItem;
  priority?: boolean;
}

const TEXT_COLUMN_SX = {
  width: "100%",
  p: { xs: 1, md: 0 },
} as const;

const TITLE_SX = {
  fontSize: { xs: 24, sm: 28, md: 34, lg: 42, xl: 46 },
  color: COLORS.PRIMARY_BLUE,
  lineHeight: 1.2,
  fontWeight: 700,
  fontFamily: tradeGothic.style.fontFamily,
  textAlign: { xs: "center", md: "left" },
} as const;

const DESCRIPTION_SX = {
  fontSize: { xs: 14, sm: 15, md: 16, lg: 18 },
  color: COLORS.BLACK,
  fontWeight: 500,
  lineHeight: 1.5,
  mt: { xs: 1.5, md: 2, lg: 3 },
  width: { md: "95%", lg: "85%" },
  textAlign: { xs: "center", md: "justify" },
} as const;

const CTA_WRAPPER_SX = {
  display: "flex",
  justifyContent: { xs: "center", md: "flex-start" },
} as const;

const CTA_BUTTON_SX = {
  backgroundColor: COLORS.PRIMARY_BLUE,
  color: COLORS.WHITE,
  fontFamily: adelle.style.fontFamily,
  fontSize: { xs: 14, md: 15, lg: 16 },
  fontWeight: 700,
  lineHeight: "24px",
  textTransform: "uppercase",
  mt: { xs: 2, md: 3 },
  borderRadius: 20,
  width: { xs: 160, md: 180, lg: 200 },
  p: 1.2,
  "&:hover": {
    backgroundColor: COLORS.PRIMARY_BLUE,
  },
} as const;

const IMAGE_BOX_SX = {
  width: "100%",
  height: {
    xs: "220px",
    sm: "280px",
    md: "320px",
    lg: "370px",
    xl: "420px",
  },
  maxWidth: { xs: "100%", md: "520px" },
  mx: "auto",
  position: "relative",
} as const;

const HeroSlideContent = memo(({ val, priority = false }: HeroSlideContentProps) => (
  <Grid
    container
    alignItems="center"
    spacing={{ xs: 3, md: 4, lg: 5 }}
    direction={{ xs: "column-reverse", md: "row" }}
  >
    <Grid size={{ md: 6, xs: 12 }} sx={TEXT_COLUMN_SX}>
      <Typography sx={TITLE_SX}>{val.title}</Typography>
      <Typography sx={DESCRIPTION_SX}>{val.description}</Typography>
      <Box sx={CTA_WRAPPER_SX}>
        <Button component={Link} href="/about-us" sx={CTA_BUTTON_SX}>
          Learn More
        </Button>
      </Box>
    </Grid>
    <Grid size={{ md: 6, xs: 12 }}>
      <Box sx={IMAGE_BOX_SX}>
        <HeroBannerImage
          src={val.img}
          fallbackSrc={val.fallbackImg}
          alt={val.title || "slider image"}
          priority={priority}
        />
      </Box>
    </Grid>
  </Grid>
));

HeroSlideContent.displayName = "HeroSlideContent";

export default HeroSlideContent;
