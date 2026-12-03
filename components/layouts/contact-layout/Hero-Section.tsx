"use client";
import { usePageData } from "@/store/usePageData";
import { COLORS } from "@/utils/enum";
import { adelle, tradeGothic } from "@/utils/fonts";
import { Circle } from "@mui/icons-material";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import OptimizedImage from "@/components/widgets/common/OptimizedImage";
import { getUpdatedDetails } from "@/utils/storeUpdater";
const HeroSection = ({ apiData }: { apiData?: any }) => {
  const { details: storeDetails } = usePageData();
  const details = apiData ? getUpdatedDetails("contact", apiData) : storeDetails;
  return (
    <Box>
      <Container maxWidth="lg">
        <Box
          sx={{
            backgroundColor: "#ECF8F8",
            borderRadius: "32px",
            padding: { lg: 10, xs: 5 },
          }}
        >
          <Grid container alignItems={"center"}>
            <Grid size={{ lg: 6, xs: 12 }}>
              <Typography
                sx={{
                  fontSize: { lg: 72, xs: 40 },
                  fontFamily: tradeGothic.style.fontFamily,
                  color: COLORS.PRIMARY_BLUE,
                  lineHeight: "72px",
                  fontWeight: 700,
                }}
              >
                {details?.contactPage?.hero_section_data?.heading}
              </Typography>
              <Typography
                sx={{
                  color: COLORS.TEXT_PRIMARY_4,
                  fontFamily: adelle.style.fontFamily,
                  fontSize: { lg: 24, xs: 16 },
                  fontWeight: 600,
                  lineHeight: { lg: "36px", xs: "24px" },
                  mt: { lg: 3, xs: 2 },
                }}
              >
                {details?.contactPage?.hero_section_data?.description}
              </Typography>

              <Stack direction={"row"} alignItems={"center"} spacing={2} mt={2}>
                <Circle sx={{ color: COLORS.PRIMARY_BLUE, width: 10 }} />
                <Box
                  sx={{
                    backgroundColor: COLORS.PRIMARY_BLUE,
                    width: 100,
                    height: 5,
                    borderRadius: "5px",
                  }}
                ></Box>
              </Stack>
            </Grid>
            <Grid size={{ lg: 6, xs: 12 }}>
              {details?.contactPage?.hero_section_data?.img && (
                <Box sx={{ width: "100%", aspectRatio: "4/3", position: "relative" }}>
                  <OptimizedImage
                    src={details?.contactPage?.hero_section_data?.img}
                    alt="Contact Hero Image"
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 50vw"
                    style={{ objectFit: "cover", borderRadius: 20 }}
                  />
                </Box>
              )}
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
