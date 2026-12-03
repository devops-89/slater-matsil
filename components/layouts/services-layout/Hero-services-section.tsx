"use client";
import HeadingStar from "@/components/widgets/Heading-star";
import { usePageData } from "@/store/usePageData";
import { COLORS } from "@/utils/enum";
import { adelle, tradeGothic } from "@/utils/fonts";
import { getValidImageUrl } from "@/utils/mappers/commonMapper";
import { getUpdatedDetails } from "@/utils/storeUpdater";
import OptimizedImage from "@/components/widgets/common/OptimizedImage";
import { Box, Container, Grid, Typography } from "@mui/material";

const HeroServicesSection = ({ apiData }: { apiData?: any }) => {
  const { details: storeDetails } = usePageData();
  const details = apiData ? getUpdatedDetails("services", apiData) : storeDetails;

  const service_heroSection_data = details?.servicesPage?.heroSection;
  return (
    <Box sx={{ mt: { lg: 10, xs: 5 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ lg: 6, xs: 12 }}>
            {details?.servicesPage?.pageTitle && (
              <HeadingStar title={details?.servicesPage?.pageTitle} />
            )}
            <Typography
              sx={{
                fontSize: { lg: 45, xs: 30 },
                fontFamily: tradeGothic.style.fontFamily,
                fontWeight: 700,
                color: COLORS.BLACK,
                lineHeight: { lg: "71px", xs: "45px" },
                letterSpacing: "-1.68px",
                mt: 2,
              }}
            >
              {service_heroSection_data?.heading1}{" "}
              <Typography
                sx={{
                  fontSize: { lg: 45, xs: 30 },
                  fontFamily: tradeGothic.style.fontFamily,
                  color: COLORS.PRIMARY_BLUE,
                  fontWeight: 700,
                  lineHeight: { lg: "71px", xs: "45px" },
                  letterSpacing: "-1.68px",
                }}
                component={"span"}
              >
                {service_heroSection_data?.heading2}
              </Typography>
            </Typography>
            <Typography
              sx={{
                fontSize: { lg: 20, xs: 16 },
                fontFamily: adelle.style.fontFamily,
                color: COLORS.TEXT_PRIMARY_4,
                fontWeight: 400,
                lineHeight: { lg: "30px", xs: "24px" },
                mt: 2,
              }}
            >
              {service_heroSection_data?.description}
            </Typography>
          </Grid>
          <Grid size={{ lg: 6, xs: 12 }}>
            {service_heroSection_data?.img && (
              <OptimizedImage
                src={getValidImageUrl(service_heroSection_data?.img)}
                alt="Services hero"
                width={800}
                height={600}
                sizes="(max-width: 900px) 100vw, 50vw"
                priority
                style={{ width: "100%", height: "auto", margin: "auto", borderRadius: "16px" }}
              />
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroServicesSection;
