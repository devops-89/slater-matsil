import { getCleanImageUrl, getValidImageUrl } from "./commonMapper";
import { generateSlug } from "../generateSlug";

export const mapInsightsStateToBackend = (state: any) => {
  return [
    {
      sectionKey: "insights_content",
      sectionType: "insights_content",
      sortOrder: 1,
      isVisible: true,
      data: {
        heroSectionData: {
          ...state.heroSectionData,
          imageUrl: getCleanImageUrl(state.heroSectionData?.key || state.heroSectionData?.imageUrl || state.heroSectionData?.img || "")
        },
        tab_data: state.tab_data || [],
        quickLinks: {
          title: state.quickLinks?.title || "Quick Links",
          data: (state.quickLinks?.data || []).map((item: any) => ({
            title: item.title,
            href: item.href,
            imageUrl: getCleanImageUrl(item.key || item.imageUrl || item.img || "")
          }))
        }
      }
    }
  ];
};

export const mapBlogsStateToBackend = (state: any) => {
  return [
    {
      sectionKey: "blogs_content",
      sectionType: "blogs_content",
      sortOrder: 1,
      isVisible: true,
      data: {
        heroSectionData: {
          heading: state.heroSectionData?.heading || "",
          subHeading: state.heroSectionData?.subHeading || ""
        }
      }
    }
  ];
};

export const mapBackendToBlogsState = (backendData: any, currentState: any) => {
  if (!backendData || !backendData.sections) return currentState;
  const section = backendData.sections.find((s: any) => s.sectionKey === "blogs_content");
  if (!section || !section.data) return currentState;

  const data = section.data;
  return {
    ...currentState,
    heroSectionData: {
      ...currentState.heroSectionData,
      heading: data.heroSectionData?.heading || currentState.heroSectionData?.heading || "",
      subHeading: data.heroSectionData?.subHeading || currentState.heroSectionData?.subHeading || ""
    }
  };
};

export const mapBackendToInsightsState = (backendData: any, currentState: any) => {
  if (!backendData || !backendData.sections) return currentState;
  const section = backendData.sections.find((s: any) => s.sectionKey === "insights_content");
  if (!section || !section.data) return currentState;

  const data = section.data;
  return {
    ...currentState,
    ...data,
    heroSectionData: {
      ...currentState.heroSectionData,
      ...data.heroSectionData,
      img: getValidImageUrl(data.heroSectionData?.imageDownloadUrl || data.heroSectionData?.img || data.heroSectionData?.imageUrl || ""),
      title: data.heroSectionData?.title || "",
      subTitle: data.heroSectionData?.subTitle || "",
    },
    quickLinks: {
      ...currentState.quickLinks,
      ...data.quickLinks,
      data: (data.quickLinks?.data || []).map((item: any) => ({
        ...item,
        img: getValidImageUrl(item.imageDownloadUrl || item.img || item.imageUrl || "")
      }))
    }
  };
};

export const mapBackendToInsightDetailState = (apiInsight: any) => {
  if (!apiInsight) return null;
  const secMap: any = {
    aboutProvidedBy: apiInsight.aboutProvidedBy || "Provided by",
    aboutProvidedByName: apiInsight.aboutProvidedByName || "Slater Matsil, LLP",
    region: apiInsight.region || "USA",
  };
  
  apiInsight.sections?.forEach((sec: any) => {
    if (sec.sectionType === "PRACTICE_AREAS") secMap.practiceAreas = { heading: sec.heading, content: sec.content };
    if (sec.sectionType === "PROFESSIONAL_MEMBERSHIPS") secMap.professionalMemberships = { heading: sec.heading, content: sec.content };
    if (sec.sectionType === "CAREER") secMap.career = { heading: sec.heading, content: sec.content };
    if (sec.sectionType === "PERSONAL") secMap.personal = { heading: sec.heading, content: sec.content };
    if (sec.sectionType === "CHAMBERS_REVIEW") secMap.ChamberssReview = { heading: sec.heading, content: sec.content };
    if (sec.sectionType === "STRENGTHS") secMap.strengths = { heading: sec.heading, content: sec.content };
    if (sec.sectionType === "ADDITIONAL_CONTENT" || sec.sectionType === "ADDITIONAL_INFORMATION") secMap.additionalInformation = { heading: sec.heading, content: sec.content };
    if (sec.sectionType === "MAIN_CONTENT" || sec.sectionType === "CLOSING_STATEMENT") secMap.closingStatement = { heading: sec.heading, content: sec.content };
    if (sec.sectionType === "MISC_AND_RESOURCES" || sec.sectionType === "RESOURCE") secMap.resource = { heading: sec.heading, content: sec.content, link: sec.link || "" };
  });

  return {
    slug: String(apiInsight.id),
    hero: {
      name: apiInsight.personName || "",
      band: apiInsight.bandRole || "",
      guide: apiInsight.guideOrganization || "",
      yearsRanked: apiInsight.yearsRankedDate || "",
      profileImage: apiInsight.imageDownloadUrl || apiInsight.imageUrl || "",
    },
    contact: apiInsight.contact || {
      firm: "SlaterMatsil, LLP",
      firmUrl: "www.slatermatsil.com",
      email: "info@slatermatsil.com",
      phone: "972 732 1001",
      shareLabel: "Share",
    },
    contentSections: secMap,
  };
};

export interface InsightNavItem {
  slug: string;
  name: string;
}

export interface InsightNavigation {
  prev: InsightNavItem | null;
  next: InsightNavItem | null;
}

const getExternalInsightUrl = (insight: any): string => {
  const raw =
    insight?.externalUrl ||
    insight?.url ||
    insight?.link ||
    insight?.redirectUrl ||
    (typeof insight?.title === "string" &&
    (insight.title.startsWith("http") || insight.title.startsWith("/"))
      ? insight.title
      : "") ||
    "";
  return typeof raw === "string" ? raw.trim() : "";
};

export const computeInsightNavigation = (
  currentSlug: string,
  items: any[],
  isStaticList = false
): InsightNavigation => {
  const normalizedTarget = decodeURIComponent(currentSlug || "").trim().toLowerCase();
  if (!normalizedTarget || !Array.isArray(items) || items.length === 0) {
    return { prev: null, next: null };
  }

  const ordered = isStaticList
    ? items
    : [...items]
        .sort((a, b) => {
          const orderA = a?.order !== undefined && a?.order !== null ? Number(a.order) : 999999;
          const orderB = b?.order !== undefined && b?.order !== null ? Number(b.order) : 999999;
          return orderA - orderB;
        })
        .filter((item) => {
          const slug = item?.id !== undefined && item?.id !== null ? String(item.id) : (item?.slug || "");
          const isCurrent =
            slug.toLowerCase() === normalizedTarget ||
            (item?.slug || "").toLowerCase().trim() === normalizedTarget;
          return isCurrent || !getExternalInsightUrl(item);
        });

  const seenSlugs = new Set<string>();
  const rawNavList = ordered
    .map((item) => {
      if (isStaticList) {
        const slug = String(item.slug || "").trim();
        const baseName =
          item.hero?.name || item.hero?.guide || slug || "View Insight";
        return {
          slug,
          baseName: String(baseName).trim(),
          person: String(item.hero?.name || "").trim(),
          guide: String(item.hero?.guide || "").trim(),
          years: String(item.hero?.yearsRanked || "").trim(),
        };
      }
      const slug =
        item?.id !== undefined && item?.id !== null
          ? String(item.id).trim()
          : String(item?.slug || "").trim();
      const baseName =
        item?.insightTitle ||
        item?.title ||
        item?.personName ||
        item?.guideOrganization ||
        "View Insight";
      return {
        slug,
        baseName: String(baseName).trim(),
        person: String(item?.personName || item?.name || "").trim(),
        guide: String(item?.guideOrganization || item?.guide || "").trim(),
        years: String(item?.yearsRankedDate || item?.yearsRanked || "").trim(),
      };
    })
    .filter((entry) => {
      if (!entry.slug) return false;
      const key = entry.slug.toLowerCase();
      if (seenSlugs.has(key)) return false;
      seenSlugs.add(key);
      return true;
    });

  const nameCounts = new Map<string, number>();
  for (const entry of rawNavList) {
    const k = entry.baseName.toLowerCase();
    nameCounts.set(k, (nameCounts.get(k) || 0) + 1);
  }

  const navList: InsightNavItem[] = rawNavList.map((entry) => {
    const isDuplicateTitle = (nameCounts.get(entry.baseName.toLowerCase()) || 0) > 1;
    if (!isDuplicateTitle) {
      return { slug: entry.slug, name: entry.baseName };
    }

    const lowerBase = entry.baseName.toLowerCase();
    const extras: string[] = [];
    if (entry.person && !lowerBase.includes(entry.person.toLowerCase())) {
      extras.push(entry.person);
    }
    if (entry.guide && !lowerBase.includes(entry.guide.toLowerCase())) {
      extras.push(entry.guide);
    }
    if (
      extras.length === 0 &&
      entry.years &&
      !lowerBase.includes(entry.years.toLowerCase())
    ) {
      extras.push(entry.years);
    }

    const disambiguated =
      extras.length > 0
        ? `${entry.baseName} — ${extras.join(" • ")}`
        : entry.baseName;

    return { slug: entry.slug, name: disambiguated };
  });

  const currentIndex = navList.findIndex(
    (entry, idx) =>
      entry.slug.toLowerCase() === normalizedTarget ||
      generateSlug(entry.name) === normalizedTarget ||
      generateSlug(rawNavList[idx]?.baseName || "") === normalizedTarget
  );

  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: currentIndex > 0 ? navList[currentIndex - 1] : null,
    next: currentIndex < navList.length - 1 ? navList[currentIndex + 1] : null,
  };
};
