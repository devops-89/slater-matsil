"use client";
import { useState, useEffect } from "react";
import { usePageData } from "@/store/usePageData";
import { COLORS } from "@/utils/enum";
import OptimizedImage from "@/components/widgets/common/OptimizedImage";
import { Box, IconButton, useMediaQuery, useTheme, Skeleton } from "@mui/material";
import { IoArrowBack, IoArrowForward } from "react-icons/io5";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const ImageCarousel = () => {
  const { details } = usePageData();
  const theme = useTheme();
  const dynamicImages = details?.careerPage?.career_hero_section?.carouselImages;
  
  const getValidSrc = (img: any) => {
    if (!img) return null;
    const src = img?.imageDownloadUrl || img?.imgUrl || img?.img || img?.src || (typeof img === 'string' ? img : null);
    if (!src || src === "undefined") return null;
    return src;
  };

  const displayImages = (dynamicImages && dynamicImages.length > 0) ? dynamicImages : [];
  const validImages = displayImages.map((img: any) => ({
    original: img,
    src: getValidSrc(img)
  })).filter((item: any) => item.src !== null);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.down("lg"));

  if (!mounted) {
    return (
      <Box
        sx={{
          width: "100%",
          height: { xs: "350px", md: "500px" },
          boxSizing: "content-box",
          py: { xs: 4, md: 10 },
          px: { xs: 2, md: 6 },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            width: "100%",
            maxWidth: "900px",
            height: "100%",
            borderRadius: { xs: "25px", md: "50px" },
            bgcolor: "rgba(13, 95, 110, 0.08)",
          }}
        />
      </Box>
    );
  }

  if (validImages.length === 0) return null;

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: { xs: "350px", md: "500px" },
        boxSizing: "content-box",
        py: { xs: 4, md: 10 },
        overflow: "hidden",
        "& .swiper": {
          overflow: "visible !important",
          width: "100%",
          maxWidth: "1600px",
          margin: "0 auto",
          px: { xs: 2, md: 4 },
          height: "100%",
        },
        "& .swiper-wrapper": {
          display: "flex",
          flexDirection: "row",
          height: "100%",
        },
        "& .swiper-slide": {
          flexShrink: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: 0.4,
          transform: "scale(0.85)",
          height: "100%",
        },
        "& .swiper-slide-active": {
          opacity: 1,
          transform: "scale(1.05)",
          zIndex: 2,
        },
        // Custom Pagination Styling
        "& .swiper-pagination-bullet": {
          width: "10px",
          height: "10px",
          backgroundColor: COLORS.PRIMARY_BLUE,
          opacity: 0.2,
          transition: "all 0.3s ease",
        },
        "& .swiper-pagination-bullet-active": {
          width: "35px",
          borderRadius: "10px",
          opacity: 1,
          backgroundColor: COLORS.PRIMARY_BLUE,
        },
      }}
    >
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        grabCursor={true}
        loop={true}
        centeredSlides={true}
        slidesPerView={isMobile ? 1.5 : isTablet ? 2.5 : 1.5}
        spaceBetween={isMobile ? 20 : 40}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        navigation={{
          prevEl: ".prev-btn",
          nextEl: ".next-btn",
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        className="multiSwiper"
        style={{ height: "100%", display: "flex", overflow: "hidden" }}
      >
        {validImages.map((item: any, i: number) => (
          <SwiperSlide key={i} style={{ flexShrink: 0, height: "100%" }}>
            <Box
              sx={{
                width: "100%",
                height: "100%",
                borderRadius: { xs: "25px", md: "50px" },
                overflow: "hidden",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
                position: "relative",
                transition: "box-shadow 0.4s ease",
                ".swiper-slide-active &": {
                  boxShadow: "0 40px 80px -20px rgba(0, 56, 101, 0.35)",
                },
              }}
            >
              <OptimizedImage
                src={item.src}
                alt={`Slide ${i + 1}`}
                fill
                priority={i < 4}
                sizes="(max-width: 768px) 80vw, (max-width: 1200px) 50vw, 33vw"
                style={{
                  objectFit: "cover",
                  objectPosition: "top center", 
                }}
              />
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      {!isMobile && (
        <>
          <IconButton
            className="prev-btn"
            sx={{
              position: "absolute",
              left: "40px",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 10,
              width: "55px",
              height: "55px",
              backgroundColor: "white",
              boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
              color: COLORS.PRIMARY_BLUE,
              "&:hover": {
                backgroundColor: COLORS.PRIMARY_BLUE,
                color: "white",
                transform: "translateY(-50%) scale(1.1)",
              },
            }}
          >
            <IoArrowBack size={24} />
          </IconButton>
          <IconButton
            className="next-btn"
            sx={{
              position: "absolute",
              right: "40px",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 10,
              width: "55px",
              height: "55px",
              backgroundColor: "white",
              boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
              color: COLORS.PRIMARY_BLUE,
              "&:hover": {
                backgroundColor: COLORS.PRIMARY_BLUE,
                color: "white",
                transform: "translateY(-50%) scale(1.1)",
              },
            }}
          >
            <IoArrowForward size={24} />
          </IconButton>
        </>
      )}
    </Box>
  );
};

export default ImageCarousel;
