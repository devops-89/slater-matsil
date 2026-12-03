import type { Metadata } from "next";
import ContactLayout from "@/components/layouts/contact-layout";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Slater Matsil | Contact Us",
  description: "Contact our offices in Dallas, Texas to consult with our intellectual property legal professionals.",
};

import StoreInitializer from "../../components/providers/StoreInitializer";
import { getBackendOrigin } from "@/utils/serverBackend";

async function getContactData() {
  try {
    const backendUrl = getBackendOrigin();
    const res = await fetch(`${backendUrl}/api/pages/10`, { cache: "no-store" }).catch(() => null);
    const data = res ? await res.json().catch(() => null) : null;
    return { data10: data?.data?.data || data?.data };
  } catch (error) {
    return { data10: null };
  }
}

export default async function Page() {
  const apiData = await getContactData();
  return (
    <>
      <StoreInitializer pageType="contact" apiData={apiData} />
      <ContactLayout apiData={apiData} />
    </>
  );
}
