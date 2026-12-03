import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { preload } from "react-dom";
import { Box } from "@mui/material";
import InsightsDetailsLayout from "@/components/layouts/insights-details-layout/Index";
import InsightDetailsStoreInitializer from "@/components/providers/InsightDetailsStoreInitializer";
import { INSIGHTS_DETAILS_DATA } from "@/public/data/insights-details-data";
import { generateSlug } from "@/utils/generateSlug";
import {
  computeInsightNavigation,
  InsightNavigation,
  mapBackendToInsightDetailState,
} from "@/utils/pageDataMapper";
import { getBackendOrigin } from "@/utils/serverBackend";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }> | { slug: string };
};

function unwrapInsightPayload(data: any) {
  return (
    data?.data?.data?.insight ||
    data?.data?.insight ||
    data?.data?.data ||
    data?.data ||
    data?.insight ||
    (data?.id ? data : null)
  );
}

function findStaticInsight(slug: string) {
  const normalized = slug.toLowerCase().trim();
  return (
    INSIGHTS_DETAILS_DATA.find(
      (item) => item.slug.toLowerCase() === normalized
    ) || null
  );
}

async function fetchBackendInsightsList(backendUrl: string) {
  const listRes = await fetch(
    `${backendUrl}/api/insights/all?limit=1000&orderType=asc`,
    { next: { revalidate: 60 } }
  ).catch(() => null);
  if (!listRes) return { ok: false, insights: [] as any[] };
  if (!listRes.ok) return { ok: false, insights: [] as any[] };
  const listData = await listRes.json().catch(() => null);
  const insights =
    listData?.data?.data?.insights ||
    listData?.data?.insights ||
    listData?.insights ||
    [];
  return { ok: true, insights };
}

const getInsightData = cache(async function getInsightData(
  rawSlug: string
): Promise<{
  insight: any;
  navigation: InsightNavigation;
  definitelyNotFound: boolean;
}> {
  const slug = decodeURIComponent(rawSlug || "").trim();
  const emptyNav: InsightNavigation = { prev: null, next: null };
  if (!slug) {
    return { insight: null, navigation: emptyNav, definitelyNotFound: true };
  }

  const backendUrl = getBackendOrigin();
  const isNumeric = !isNaN(Number(slug));
  let hadReachableResponse = false;

  try {
    const [detailRes, listResult] = await Promise.all([
      isNumeric
        ? fetch(`${backendUrl}/api/insights/${slug}`, {
            cache: "no-store",
          }).catch(() => null)
        : Promise.resolve(null),
      fetchBackendInsightsList(backendUrl),
    ]);

    if (detailRes) {
      hadReachableResponse = true;
      if (detailRes.ok) {
        const data = await detailRes.json().catch(() => null);
        const apiInsight = unwrapInsightPayload(data);
        if (apiInsight) {
          const mapped = mapBackendToInsightDetailState(apiInsight);
          const nav = listResult.ok
            ? computeInsightNavigation(slug, listResult.insights, false)
            : emptyNav;
          return {
            insight: mapped,
            navigation: nav,
            definitelyNotFound: false,
          };
        }
      }
    }

    // Check static insights data for string slugs (or fallback)
    const staticInsight = findStaticInsight(slug);
    if (staticInsight) {
      return {
        insight: staticInsight,
        navigation: computeInsightNavigation(slug, INSIGHTS_DETAILS_DATA, true),
        definitelyNotFound: false,
      };
    }

    // Fallback: match against all backend insights (by id, slug, or title slug)
    if (listResult.ok) {
      hadReachableResponse = true;
      const target = slug.toLowerCase();
      const matched = listResult.insights.find((item: any) => {
        const itemId =
          item?.id !== undefined && item?.id !== null ? String(item.id) : "";
        const itemSlug = (item?.slug || "").toLowerCase().trim();
        const titleSlug = generateSlug(item?.insightTitle || item?.title || "");
        return itemId === slug || itemSlug === target || titleSlug === target;
      });

      if (matched) {
        let fullInsight = matched;
        if (matched.id) {
          const matchedRes = await fetch(
            `${backendUrl}/api/insights/${matched.id}`,
            { cache: "no-store" }
          ).catch(() => null);
          if (matchedRes?.ok) {
            const matchedData = await matchedRes.json().catch(() => null);
            const unwrapped = unwrapInsightPayload(matchedData);
            if (unwrapped) fullInsight = unwrapped;
          }
        }
        return {
          insight: mapBackendToInsightDetailState(fullInsight),
          navigation: computeInsightNavigation(
            String(matched.id ?? slug),
            listResult.insights,
            false
          ),
          definitelyNotFound: false,
        };
      }

      return { insight: null, navigation: emptyNav, definitelyNotFound: true };
    }

    return {
      insight: null,
      navigation: emptyNav,
      definitelyNotFound: hadReachableResponse && isNumeric,
    };
  } catch (error) {
    console.error("Error fetching insight data", error);
    return { insight: null, navigation: emptyNav, definitelyNotFound: false };
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const { insight } = await getInsightData(slug);

  if (!insight) {
    return {
      title: "Insight Details | Slater Matsil",
      description: "Read our latest legal insights and publications.",
    };
  }

  const title = insight.hero?.guide || insight.hero?.name || "Insight Details";
  const desc =
    insight.contentSections?.practiceAreas?.content ||
    insight.contentSections?.closingStatement?.content ||
    "Read our latest legal insights and publications.";
  const plainDesc = desc.replace(/<[^>]*>/g, "").trim();
  return {
    title: `${title} | Slater Matsil`,
    description:
      plainDesc.length > 155 ? `${plainDesc.slice(0, 155)}...` : plainDesc,
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const { insight, navigation, definitelyNotFound } = await getInsightData(slug);

  if (!insight && definitelyNotFound) {
    notFound();
  }

  if (insight?.hero?.profileImage && typeof insight.hero.profileImage === "string") {
    preload(insight.hero.profileImage, {
      as: "image",
      fetchPriority: "high",
    });
  }

  return (
    <Box>
      <InsightDetailsStoreInitializer apiData={insight} />
      <InsightsDetailsLayout
        key={slug}
        initialData={insight}
        initialNavigation={navigation}
      />
    </Box>
  );
}
