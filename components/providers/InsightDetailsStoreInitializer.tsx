"use client";

import { useEffect } from "react";
import { useInsightDetails } from "@/store/useInsightDetails";

type InsightDetailsStoreInitializerProps = {
  apiData: any;
};

export default function InsightDetailsStoreInitializer({
  apiData,
}: InsightDetailsStoreInitializerProps) {
  useEffect(() => {
    if (apiData) {
      useInsightDetails.setState({ data: apiData });
    }
  }, [apiData]);

  return null;
}
