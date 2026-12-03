"use client";
import StarBox from "@/components/widgets/common/Star-box";
import { usePageData } from "@/store/usePageData";
import { COLORS, PRACTICE_GROUP_TAB_DATA } from "@/utils/enum";
import { adelle, tradeGothic } from "@/utils/fonts";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import {
  Box,
  Button,
  Container,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useRef, useState } from "react";
import MeetPractitioners from "./Meet-Practitioners";

const PracticeGroupSection = () => {
  const { details } = usePageData();
  const tabData = useMemo(
    () => details?.practiceGroupPage?.practiceGroup_section?.tabData || [],
    [details]
  );

  const [active, setActive] = useState<string>(
    PRACTICE_GROUP_TAB_DATA.CIRCUITS_SYSTEMS_AND_SIGNAL_PROCESSING
  );

  const activeIndex = useMemo(() => {
    const idx = tabData.findIndex((item) => item.title === active);
    return idx !== -1 ? idx : 0;
  }, [tabData, active]);

  const data = tabData[activeIndex];

  const railRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const rail = railRef.current;
    const activePill = pillRefs.current[activeIndex];
    if (!rail || !activePill) return;

    const targetLeft =
      activePill.offsetLeft - (rail.clientWidth - activePill.clientWidth) / 2;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeIndex]);

  const handleTabChange = (tab: string) => {
    setActive(tab);
  };

  const handleStep = (direction: -1 | 1) => {
    if (tabData.length === 0) return;
    const nextIdx = (activeIndex + direction + tabData.length) % tabData.length;
    setActive(tabData[nextIdx].title);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;

    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    // Trigger tab switch only on clear horizontal swipes so vertical scrolling stays natural
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      handleStep(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div>
      <Container maxWidth="lg">
        <Box sx={{ position: "relative" }}>
          {/* Mobile full-width swipeable pill rail */}
          <Box sx={{ display: { xs: "block", md: "none" } }}>
            <Box
              ref={railRef}
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1.25,
                overflowX: "auto",
                scrollSnapType: "x proximity",
                WebkitOverflowScrolling: "touch",
                py: 0.5,
                px: 0.5,
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": { display: "none" },
              }}
            >
              {tabData.map((val, i) => {
                const isActive = activeIndex === i;
                return (
                  <Button
                    key={val.title || i}
                    ref={(el) => {
                      pillRefs.current[i] = el;
                    }}
                    onClick={() => handleTabChange(val.title)}
                    sx={{
                      flexShrink: 0,
                      maxWidth: "calc(100vw - 48px)",
                      scrollSnapAlign: "center",
                      color: isActive ? COLORS.PRIMARY_BLUE : COLORS.WHITE,
                      backgroundColor: isActive
                        ? COLORS.TRANSPARENT
                        : COLORS.PRIMARY_BLUE,
                      border: `2px solid ${COLORS.PRIMARY_BLUE}`,
                      borderRadius: "50px",
                      fontSize: 11.5,
                      lineHeight: 1.25,
                      fontFamily: adelle.style.fontFamily,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      textAlign: "center",
                      px: 2.25,
                      py: 1,
                      minHeight: 44,
                      whiteSpace: "normal",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        backgroundColor: isActive
                          ? COLORS.TRANSPARENT
                          : COLORS.PRIMARY_BLUE,
                      },
                    }}
                  >
                    {val.title}
                  </Button>
                );
              })}
            </Box>

            {tabData.length > 1 && (
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="center"
                spacing={1.5}
                sx={{ mt: 1, mb: 0.5 }}
              >
                <IconButton
                  aria-label="Previous practice group"
                  size="small"
                  onClick={() => handleStep(-1)}
                  sx={{
                    border: `1.5px solid ${COLORS.PRIMARY_BLUE}`,
                    color: COLORS.PRIMARY_BLUE,
                    width: 32,
                    height: 32,
                  }}
                >
                  <ChevronLeft fontSize="small" />
                </IconButton>

                <IconButton
                  aria-label="Next practice group"
                  size="small"
                  onClick={() => handleStep(1)}
                  sx={{
                    border: `1.5px solid ${COLORS.PRIMARY_BLUE}`,
                    color: COLORS.PRIMARY_BLUE,
                    width: 32,
                    height: 32,
                  }}
                >
                  <ChevronRight fontSize="small" />
                </IconButton>
              </Stack>
            )}
          </Box>

          {/* Desktop wrapped pill layout */}
          <Stack
            direction="row"
            flexWrap="wrap"
            justifyContent="center"
            alignItems="center"
            useFlexGap
            sx={{
              display: { xs: "none", md: "flex" },
              gap: { lg: 2.5, md: 1.75 },
            }}
          >
            {tabData.map((val, i) => {
              const isActive = activeIndex === i;
              return (
                <Button
                  key={val.title || i}
                  onClick={() => handleTabChange(val.title)}
                  sx={{
                    color: isActive ? COLORS.PRIMARY_BLUE : COLORS.WHITE,
                    backgroundColor: isActive
                      ? COLORS.TRANSPARENT
                      : COLORS.PRIMARY_BLUE,
                    border: "2px solid" + COLORS.PRIMARY_BLUE,
                    borderRadius: "50px",
                    fontSize: { lg: 16, md: 13 },
                    fontFamily: adelle.style.fontFamily,
                    fontWeight: 500,
                    textTransform: "uppercase",
                    px: { lg: 3.5, md: 2.5 },
                    py: 1.2,
                    minHeight: 52,
                    whiteSpace: "nowrap",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: isActive
                        ? COLORS.TRANSPARENT
                        : COLORS.PRIMARY_BLUE,
                    },
                  }}
                >
                  {val.title}
                </Button>
              );
            })}
          </Stack>
        </Box>
      </Container>

      <Box
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        sx={{
          backgroundColor: "#F8FCF5",
          p: { xs: 2.5, md: 4 },
          mt: { lg: 4, xs: 2 },
          touchAction: "pan-y",
        }}
      >
        <Container maxWidth="lg">
          {data?.groupNumber && data?.title && (
            <Typography
              sx={{
                fontSize: { lg: 32, xs: 22 },
                fontFamily: tradeGothic.style.fontFamily,
                color: COLORS.PRIMARY_BLUE,
                fontWeight: 700,
                mb: 2,
                textDecoration: "underline",
                textUnderlineOffset: "8px",
                textDecorationColor: COLORS.PRIMARY_GREEN,
              }}
            >
              {data.title}
            </Typography>
          )}
          <Grid
            container
            alignItems="flex-start"
            spacing={{ xs: 3, md: 4 }}
            sx={{ mt: { xs: 1, md: 4 } }}
          >
            <Grid size={{ lg: data?.description2 ? 6 : 12, xs: 12 }}>
              <Typography
                sx={{
                  fontSize: { lg: 22, xs: 17 },
                  fontFamily: tradeGothic.style.fontFamily,
                  color: COLORS.PRIMARY_BLUE,
                  fontWeight: 700,
                  lineHeight: { lg: "38px", xs: "26px" },
                  textAlign: "left",
                  mt: { xs: 1, lg: 6 },
                }}
              >
                {data?.description1}
              </Typography>
            </Grid>
            {data?.description2 && (
              <Grid size={{ lg: 6, xs: 12 }}>
                <StarBox bgColor={COLORS.PRIMARY_GREEN} />
                <Typography
                  sx={{
                    fontSize: { lg: 20, xs: 15 },
                    fontFamily: adelle.style.fontFamily,
                    fontWeight: 500,
                    lineHeight: { lg: "32px", xs: "24px" },
                    color: COLORS.TEXT_PRIMARY_4,
                    mt: 2,
                    textAlign: { xs: "left", md: "justify" },
                  }}
                >
                  {data?.description2}
                </Typography>
              </Grid>
            )}
          </Grid>
          <MeetPractitioners data={data?.data} />
        </Container>
      </Box>
    </div>
  );
};

export default PracticeGroupSection;
