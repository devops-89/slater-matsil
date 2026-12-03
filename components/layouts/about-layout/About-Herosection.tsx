"use client";
import React from "react";
import HeadingStar from "@/components/widgets/Heading-star";
import OptimizedVideo from "@/components/widgets/common/OptimizedVideo";
import { usePageData } from "@/store/usePageData";
import { COLORS } from "@/utils/enum";
import { adelle, tradeGothic } from "@/utils/fonts";
import { Box, Container, Grid, Typography } from "@mui/material";
import { getUpdatedDetails } from "@/utils/storeUpdater";

const AboutHerosection = ({ apiData }: { apiData?: any }) => {
  const { details: storeDetails } = usePageData();
  const details = apiData ? getUpdatedDetails("about", apiData) : storeDetails;

  const apiVideoUrl = details?.aboutPage?.heroSection?.videoDownloadUrl;
  const fallbackVideoUrl =
    "https://q2mvljsahlkv8cmn.public.blob.vercel-storage.com/SlaterMatsil%20Website%20Video%20%28online-video-cutter.com%29.mp4";

  return (
    <Box sx={{ py: { lg: 8, xs: 4 } }}>
      <Container maxWidth="lg">
        <HeadingStar
          title={details?.aboutPage?.heroSection?.sectionTitle || ""}
        />

        <Grid container sx={{ mt: 4 }} spacing={{ lg: 4, xs: 2 }}>
          <Grid size={{ lg: 6, xs: 12 }}>
            <Typography
              sx={{
                fontSize: { lg: 30, xs: 20 },
                fontFamily: tradeGothic.style.fontFamily,
                fontWeight: 600,
                color: COLORS.PRIMARY_BLUE,
              }}
            >
              {details?.aboutPage?.heroSection?.heading}
            </Typography>
          </Grid>
          <Grid size={{ lg: 6, xs: 12 }}>
            <Typography
              sx={{
                fontSize: { lg: 20, xs: 15 },
                fontFamily: adelle.style.fontFamily,
                color: COLORS.TEXT_TERTIARY,
                fontWeight: 400,
                lineHeight: { lg: "31px", xs: "20px" },
                textAlign: { xs: "left", md: "justify" },
              }}
            >
              {details?.aboutPage?.heroSection?.description}
            </Typography>
          </Grid>
        </Grid>
        {/* <Box sx={{ mt: { lg: 10, xs: 5 } }}>
          <Image
            src={details?.aboutPage?.heroSection?.img || banner}
            alt=""
            style={{
              width: "100%",
              height: phone ? "40vh" : "90vh",
              borderRadius: "20px",
              objectFit: "cover",
            }}
          />
        </Box> */}
        <Grid container sx={{ mt: 14, mx: { lg: 12, xs: 0 } }}>
          <Grid size={12}>
            <OptimizedVideo
              src={apiVideoUrl}
              fallbackSrc={fallbackVideoUrl}
              aspectRatio="16 / 9"
              borderRadius="10px"
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutHerosection;
