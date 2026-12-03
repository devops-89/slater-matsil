"use client";
import { Box, Skeleton } from "@mui/material";
import dynamic from "next/dynamic";
import HeroSection3 from "./HeroSection3";
import LazyLoad from "../../widgets/common/LazyLoad";

const sectionFallback = (height: string) => () => (
  <Skeleton
    variant="rectangular"
    animation="wave"
    sx={{
      width: "100%",
      height,
      borderRadius: 2,
      bgcolor: "rgba(13, 95, 110, 0.05)",
    }}
  />
);

// Wrap dynamic imports with webpack magic comments to completely stop Next.js from preloading their JS chunks over the network
const DynamicAbout = dynamic(() => import(/* webpackPreload: false */ /* webpackPrefetch: false */ "./AboutSection"), { ssr: false, loading: sectionFallback("400px") });
const DynamicMetrics = dynamic(() => import(/* webpackPreload: false */ /* webpackPrefetch: false */ "./MetricsSection"), { ssr: false, loading: sectionFallback("400px") });
const DynamicInsights = dynamic(() => import(/* webpackPreload: false */ /* webpackPrefetch: false */ "../../widgets/Insights-section"), { ssr: false, loading: sectionFallback("400px") });
const DynamicServiceAreas = dynamic(() => import(/* webpackPreload: false */ /* webpackPrefetch: false */ "../../widgets/Service-Areas"), { ssr: false, loading: sectionFallback("400px") });
const DynamicWhoWeServe = dynamic(() => import(/* webpackPreload: false */ /* webpackPrefetch: false */ "./Who-We-Serve"), { ssr: false, loading: sectionFallback("600px") });
const DynamicContact = dynamic(() => import(/* webpackPreload: false */ /* webpackPrefetch: false */ "./ContactSection"), { ssr: false, loading: sectionFallback("300px") });

const HomeLayout = ({ apiData }: { apiData?: any }) => {
  return (
    <Box sx={{ width: "100%" }}>
      <HeroSection3 apiData={apiData} />
      
      {/* Load below fold sections dynamically when scrolled into view */}
      <LazyLoad minHeight="400px">
        <DynamicAbout />
      </LazyLoad>

      <LazyLoad minHeight="400px">
        <DynamicMetrics />
      </LazyLoad>
      
      <LazyLoad minHeight="400px">
        <DynamicServiceAreas limit={6} />
      </LazyLoad>
      
      <LazyLoad minHeight="600px">
        <DynamicWhoWeServe />
      </LazyLoad>
      
      <LazyLoad minHeight="400px">
        <DynamicInsights />
      </LazyLoad>
      
      <LazyLoad minHeight="300px">
        <DynamicContact />
      </LazyLoad>
    </Box>
  );
};

export default HomeLayout;
