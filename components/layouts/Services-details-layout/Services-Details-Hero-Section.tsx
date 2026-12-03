"use client";

import OptimizedImage from "@/components/widgets/common/OptimizedImage";
import { Box, Typography, Container } from "@mui/material";
import React from "react";
import heroImage from "@/services/details/practice-details-hero.jpg";
import { COLORS } from "@/utils/enum";
import { adelle, tradeGothic } from "@/utils/fonts";
import { usePageData } from "@/store/usePageData";
import { getValidImageUrl } from "@/utils/mappers/commonMapper";
import { getUpdatedDetails } from "@/utils/storeUpdater";
import { useParams } from "next/navigation";
import { generateSlug } from "@/utils/mappers/servicesMapper";

interface ServicesDetailsHeroSectionProps {
  apiData?: any;
  pageData?: any;
  slug?: string;
}

const ServicesDetailsHeroSection = ({ apiData, pageData, slug: propSlug }: ServicesDetailsHeroSectionProps) => {
  const params = useParams();
  const rawSlug = ((propSlug || (params?.slug as string) || "") as string).trim();
  const { details: storeDetails } = usePageData();
  const details = storeDetails || (apiData ? getUpdatedDetails("services", apiData) : null);
  
  const sections = pageData?.sections || apiData?.data3?.sections || [];
  const saSection = sections.find((s: any) => s.sectionKey === "service_areas");
  const freshServiceAreas = saSection?.data?.section_Data;

  const serviceAreas =
    freshServiceAreas ||
    details?.homepage?.service_area?.section_Data ||
    details?.servicesPage?.service_areas?.section_Data ||
    [];

  const normalize = (s: string) => {
    return (s || "")
      .toLowerCase()
      .trim()
      .replace(/[/\\_]+/g, "-")
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const currentService = serviceAreas.find((item: any) => {
    const itemSlug = (item.slug || "").trim();
    const titleSlug = generateSlug(item.title || "");
    return (
      itemSlug === rawSlug ||
      titleSlug === rawSlug ||
      normalize(itemSlug) === normalize(rawSlug) ||
      normalize(titleSlug) === normalize(rawSlug)
    );
  });

  const heroData = details?.servicesPage?.heroSection;
  const customHeroImg =
    currentService?.heroImageDownloadUrl ||
    currentService?.heroImg ||
    currentService?.heroImageUrl ||
    currentService?.imageDownloadUrl ||
    currentService?.img ||
    currentService?.imageUrl;

  const bgImg = customHeroImg
    ? getValidImageUrl(customHeroImg)
    : heroData?.img
    ? getValidImageUrl(heroData.img)
    : heroImage.src;

  return (
    <div>
      <Container>
        <Box
          sx={{
            height: { xs: "340px", sm: "420px", md: "80vh" },
            borderRadius: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            overflow: "hidden",
            position: "relative",
            bgcolor: "#0D3B46",
          }}
        >
          <OptimizedImage
            src={bgImg}
            fallbackSrc={heroImage}
            alt={currentService?.title || "Service Hero"}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            skeletonBg="rgba(255, 255, 255, 0.08)"
            containerSx={{ position: "absolute", inset: 0, zIndex: 0 }}
            style={{ objectFit: "cover", objectPosition: "center 20%" }}
          />
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              height: "100%",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              px: { xs: "20px", sm: "32px", md: "60px" },
              background: "rgba(0, 0, 0, 0.35)",
            }}
          >
            <Box sx={{ maxWidth: "550px" }}>
              <Box
                sx={{
                  backgroundColor: COLORS.PRIMARY_BLUE,
                  padding: { xs: "8px 18px", md: "12px 24px" },
                  borderRadius: "999px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: { xs: "auto", md: "56px" },
                  marginBottom: { xs: "16px", md: "24px" },
                }}
              >
                <Typography
                  sx={{
                    color: COLORS.WHITE,
                    fontFamily: adelle.style.fontFamily,
                    textAlign: "center",
                    fontSize: { xs: 13, sm: 15, md: 18 },
                    fontWeight: 400,
                    lineHeight: "24px",
                    letterSpacing: "-0.54px",
                  }}
                >
                  A RANGE OF PRACTICE AREAS
                </Typography>
              </Box>

              <Typography
                sx={{
                  color: COLORS.WHITE,
                  fontFamily: tradeGothic.style.fontFamily,
                  fontSize: { xs: 28, sm: 34, md: 48 },
                  fontWeight: 700,
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                }}
              >
                Global intellectual{" "}
                <Box
                  component="span"
                  sx={{
                    color: COLORS.PRIMARY_GREEN,
                  }}
                >
                  property
                </Box>{" "}
                services
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </div>
  );
};

export default ServicesDetailsHeroSection;
