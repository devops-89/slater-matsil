"use client";

import { Box, CircularProgress, Container, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { InsightControllers } from "@/api/insightControllers";
import NotFoundLayout from "@/components/layouts/not-found-layout";
import { INSIGHTS_DETAILS_DATA } from "@/public/data/insights-details-data";
import { useInsightDetails } from "@/store/useInsightDetails";
import { COLORS } from "@/utils/enum";
import { adelle, tradeGothic } from "@/utils/fonts";
import { generateSlug } from "@/utils/generateSlug";
import {
  computeInsightNavigation,
  InsightNavigation,
  mapBackendToInsightDetailState,
} from "@/utils/pageDataMapper";
import InsightsDetailsHeroSection from "./InsightsDetailsHeroSection";
import InsightsDetailsTabBar from "./InsightsDetailsTabBar";
import InsightsDetailsContentSection from "./InsightsDetailsContentSection";

interface InsightsDetailsLayoutProps {
  initialData?: any;
  initialNavigation?: InsightNavigation;
}

const InsightsDetailsLayout = ({
  initialData,
  initialNavigation,
}: InsightsDetailsLayoutProps) => {
  const params = useParams();
  const rawSlug = typeof params?.slug === "string" ? decodeURIComponent(params.slug).trim() : "";
  const [activeTab, setActiveTab] = useState(0); // 0 = About, 1 = Lawyer Rankings
  const { clearInsightDetailsData, data: storeData, setInsightDetailsData } = useInsightDetails();
  const [fallbackData, setFallbackData] = useState<any>(null);
  const [isLoadingFallback, setIsLoadingFallback] = useState(!initialData && !storeData);
  const [notFoundState, setNotFoundState] = useState(false);

  const matchedStoreData =
    storeData && (!rawSlug || String(storeData.slug || "").toLowerCase() === rawSlug.toLowerCase())
      ? storeData
      : null;
  const data = initialData || matchedStoreData || fallbackData;

  useEffect(() => {
    if (initialData) {
      setInsightDetailsData(initialData);
      setIsLoadingFallback(false);
      setNotFoundState(false);
    }
  }, [initialData, setInsightDetailsData]);

  useEffect(() => {
    if (initialData || matchedStoreData || !rawSlug) return;

    let isMounted = true;
    const loadInsight = async () => {
      setIsLoadingFallback(true);
      setNotFoundState(false);
      try {
        if (!isNaN(Number(rawSlug))) {
          const res = await InsightControllers.getInsightById(rawSlug).catch(() => null);
          const apiInsight =
            res?.data?.data?.data?.insight ||
            res?.data?.data?.insight ||
            res?.data?.data?.data ||
            res?.data?.data ||
            res?.data?.insight ||
            (res?.data?.id ? res.data : null);
          if (apiInsight && isMounted) {
            const mapped = mapBackendToInsightDetailState(apiInsight);
            if (mapped) {
              setFallbackData(mapped);
              setInsightDetailsData(mapped);
              return;
            }
          }
        }

        const staticMatch = INSIGHTS_DETAILS_DATA.find(
          (item) => item.slug.toLowerCase() === rawSlug.toLowerCase()
        );
        if (staticMatch && isMounted) {
          setFallbackData(staticMatch);
          setInsightDetailsData(staticMatch);
          return;
        }

        const listRes = await InsightControllers.getAllInsights({ limit: 1000 }).catch(() => null);
        const insights =
          listRes?.data?.data?.data?.insights ||
          listRes?.data?.data?.insights ||
          [];
        const target = rawSlug.toLowerCase();
        const matched = insights.find((item: any) => {
          const itemId = item?.id !== undefined && item?.id !== null ? String(item.id) : "";
          const itemSlug = (item?.slug || "").toLowerCase().trim();
          const titleSlug = generateSlug(item?.insightTitle || item?.title || "");
          return itemId === rawSlug || itemSlug === target || titleSlug === target;
        });

        if (matched && isMounted) {
          const mapped = mapBackendToInsightDetailState(matched);
          if (mapped) {
            setFallbackData(mapped);
            setInsightDetailsData(mapped);
            return;
          }
        }

        if (isMounted) {
          setNotFoundState(true);
        }
      } finally {
        if (isMounted) {
          setIsLoadingFallback(false);
        }
      }
    };

    loadInsight();
    return () => {
      isMounted = false;
    };
  }, [initialData, matchedStoreData, rawSlug, setInsightDetailsData]);

  const [navigation, setNavigation] = useState<InsightNavigation>(
    initialNavigation || { prev: null, next: null }
  );

  useEffect(() => {
    if (initialNavigation) {
      setNavigation(initialNavigation);
    }
  }, [initialNavigation]);

  useEffect(() => {
    if (!rawSlug) return;
    if (initialNavigation?.prev || initialNavigation?.next) return;

    let isMounted = true;
    const loadNavigation = async () => {
      try {
        const listRes = await InsightControllers.getAllInsights({ limit: 1000 }).catch(() => null);
        const insights =
          listRes?.data?.data?.data?.insights ||
          listRes?.data?.data?.insights ||
          [];
        if (insights.length > 0 && isMounted) {
          const nav = computeInsightNavigation(rawSlug, insights, false);
          if (nav.prev || nav.next) {
            setNavigation(nav);
            return;
          }
        }
        if (isMounted) {
          const staticNav = computeInsightNavigation(rawSlug, INSIGHTS_DETAILS_DATA, true);
          if (staticNav.prev || staticNav.next) {
            setNavigation(staticNav);
          }
        }
      } catch (err) {
        console.error("Failed to fetch insight navigation", err);
      }
    };

    loadNavigation();
    return () => {
      isMounted = false;
    };
  }, [rawSlug, initialNavigation]);

  useEffect(() => {
    if (data) {
      window.scrollTo(0, 0);
    }
  }, [data]);

  useEffect(() => {
    return () => {
      clearInsightDetailsData();
    };
  }, [clearInsightDetailsData]);

  if (!data) {
    if (isLoadingFallback) {
      return (
        <Box sx={{ bgcolor: "white", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CircularProgress sx={{ color: COLORS.PRIMARY_BLUE }} />
        </Box>
      );
    }
    if (notFoundState) {
      return <NotFoundLayout />;
    }
    return <Box sx={{ bgcolor: "white", minHeight: "100vh" }} />;
  }

  return (
    <Box sx={{ bgcolor: "white", minHeight: "100vh" }}>
      <InsightsDetailsHeroSection data={data} />
      <InsightsDetailsTabBar activeTab={activeTab} onTabChange={setActiveTab} />
      <InsightsDetailsContentSection activeTab={activeTab} data={data} />

      {/* Navigation Buttons */}
      {(navigation.prev || navigation.next) && (
        <Container maxWidth="lg" sx={{ mt: 8, mb: 10 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "center" }}
            spacing={{ xs: 3, sm: 2 }}
            sx={{
              py: 4,
              borderTop: `1px solid ${COLORS.PRIMARY_BLUE}20`,
              borderBottom: `1px solid ${COLORS.PRIMARY_BLUE}20`,
            }}
          >
            <Box sx={{ minWidth: { xs: 0, sm: "250px" }, flex: 1 }}>
              {navigation.prev && (
                <Link
                  href={`/insights/${navigation.prev.slug}`}
                  style={{ textDecoration: "none" }}
                >
                  <Stack direction="column" spacing={1}>
                    <Typography
                      sx={{
                        color: COLORS.PRIMARY_BLUE,
                        fontSize: 14,
                        fontFamily: tradeGothic.style.fontFamily,
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        opacity: 0.7,
                      }}
                    >
                      ← Previous Insight
                    </Typography>
                    <Typography
                      sx={{
                        color: COLORS.PRIMARY_BLUE,
                        fontSize: 18,
                        fontFamily: adelle.style.fontFamily,
                        fontWeight: 700,
                        maxWidth: "400px",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        "&:hover": { color: COLORS.PRIMARY_GREEN },
                        transition: "color 0.3s ease",
                      }}
                    >
                      {navigation.prev.name}
                    </Typography>
                  </Stack>
                </Link>
              )}
            </Box>
            <Box sx={{ minWidth: { xs: 0, sm: "250px" }, flex: 1, textAlign: { xs: "left", sm: "right" } }}>
              {navigation.next && (
                <Link
                  href={`/insights/${navigation.next.slug}`}
                  style={{ textDecoration: "none" }}
                >
                  <Stack direction="column" spacing={1} alignItems={{ xs: "flex-start", sm: "flex-end" }}>
                    <Typography
                      sx={{
                        color: COLORS.PRIMARY_BLUE,
                        fontSize: 14,
                        fontFamily: tradeGothic.style.fontFamily,
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        opacity: 0.7,
                      }}
                    >
                      Next Insight →
                    </Typography>
                    <Typography
                      sx={{
                        color: COLORS.PRIMARY_BLUE,
                        fontSize: 18,
                        fontFamily: adelle.style.fontFamily,
                        fontWeight: 700,
                        maxWidth: "400px",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        "&:hover": { color: COLORS.PRIMARY_GREEN },
                        transition: "color 0.3s ease",
                      }}
                    >
                      {navigation.next.name}
                    </Typography>
                  </Stack>
                </Link>
              )}
            </Box>
          </Stack>
        </Container>
      )}
    </Box>
  );
};

export default InsightsDetailsLayout;
