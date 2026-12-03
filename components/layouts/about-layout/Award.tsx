"use client";

import { usePageData } from "@/store/usePageData";
import OptimizedImage from "@/components/widgets/common/OptimizedImage";
import { Box, CircularProgress, Container, Grid, Typography } from "@mui/material";
import { useRef } from "react";
import { Public } from "@mui/icons-material";

import { COLORS } from "@/utils/enum";
import { tradeGothic } from "@/utils/fonts";
import dynamic from "next/dynamic";

const GlobeLoadingPlaceholder = () => (
  <Box
    sx={{
      width: "100%",
      height: "550px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
    }}
  >
    <Box sx={{ position: "relative", display: "inline-flex" }}>
      <CircularProgress
        size={64}
        thickness={4}
        sx={{ color: COLORS.PRIMARY_GREEN }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Public sx={{ color: COLORS.PRIMARY_BLUE, fontSize: 28 }} />
      </Box>
    </Box>
    <Typography
      sx={{
        fontFamily: tradeGothic.style.fontFamily,
        fontWeight: 700,
        fontSize: 16,
        color: COLORS.PRIMARY_BLUE,
      }}
    >
      Loading Globe...
    </Typography>
  </Box>
);

const ThreeEarth = dynamic(() => import("@/components/widgets/Three-Earth"), {
  ssr: false,
  loading: () => <GlobeLoadingPlaceholder />,
});

const Award = () => {
  const { details } = usePageData();

  return (
    <Box sx={{ pb: { lg: 10, xs: 5 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={7} alignItems="center">
          <Grid
            size={{ lg: 6, xs: 12 }}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "550px",
            }}
          >
            <ThreeEarth height="550px" />
          </Grid>

          <Grid size={{ lg: 6, xs: 12 }}>
            <Typography
              sx={{
                fontSize: { lg: "40px", xs: "25px" },
                fontFamily: tradeGothic.style.fontFamily,
                fontWeight: 700,
                letterSpacing: "-3px",
                lineHeight: { lg: "55px", xs: "35px" },
                color: COLORS.PRIMARY_BLUE,
              }}
            >
              {details?.aboutPage?.AWARDSPROPS?.heading1}
            </Typography>
            <Typography
              sx={{
                color: COLORS.BLACK,
                fontSize: { lg: 35, xs: 25 },
                fontFamily: tradeGothic.style.fontFamily,
                fontWeight: 700,
                letterSpacing: "-2px",
                lineHeight: { lg: "55px", xs: "35px" },
                ml: 1,
                position: "relative",
                zIndex: 1,
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: "10px",
                  left: "-4px",
                  right: "-8px",
                  height: { lg: "20px", xs: "10px" },
                  backgroundColor: COLORS.PRIMARY_GREEN,
                  opacity: 0.4,
                  zIndex: -1,
                  transform: "rotate(-2deg)",
                  width: { lg: 350, xs: 200 },
                  borderRadius: "20px",
                },
              }}
            >
              {details?.aboutPage?.AWARDSPROPS?.heading2}
            </Typography>
            <Grid container spacing={3} sx={{ mt: 5 }}>
              {(details?.aboutPage?.AWARDSPROPS?.awards_img || []).map(
                (val: any, i: number) => (
                  <Grid size={{ lg: 4, xs: 6 }} key={i}>
                    <Box
                      sx={{
                        height: "100px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {val?.imageDownloadUrl || val?.img?.src || val?.img ? (
                        <OptimizedImage
                          src={
                            val?.imageDownloadUrl || val?.img?.src || val?.img
                          }
                          alt="Award logo"
                          width={100}
                          height={100}
                          skeletonVariant="rounded"
                          style={{
                            objectFit: "contain",
                            maxWidth: "100%",
                            maxHeight: "100%",
                          }}
                        />
                      ) : null}
                    </Box>
                  </Grid>
                ),
              )}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Award;
