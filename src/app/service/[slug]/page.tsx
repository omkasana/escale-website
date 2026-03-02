import { SERVICE } from "@/utils/constant/route";
import ServiceClient from "./ServiceClient";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { s } from "framer-motion/client";

async function getService(slug: string) {
    const response = await getRequest(SERVICE.SERVICE_BY_ID + slug);
    return response;
}


/* ---------------- SEO METADATA ---------------- */
export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
) {
  const { slug } = await props.params;

  const response = await getService(slug);
  const service = response?.data;

  if (!service) {
    return {
      title: "Service Not Found | Escale Solutions",
      robots: { index: false, follow: false },
    };
  }

  console.log("Service Data for Metadata:", service);
  const metaTitle =
    service.seoInfo?.metaTitle || service.title || "Service | Escale Solutions";

  const metaDescription =
    service.seoInfo?.metaDescription ||
    service.description ||
    "Explore our professional services at Escale Solutions.";

  const keywords = service.seoInfo?.metaTags || [];

  const url = `https://www.escalesolutions.com/service/${service.slug}`;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords,

    alternates: {
      canonical: url,
    },

    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url,
      siteName: "Escale Solutions",
      type: "article",
    },

    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

/* ---------------- PAGE ---------------- */
export default async function Page(
  props: { params: Promise<{ slug: string }> }
) {
  const { slug } = await props.params; // ✅ REQUIRED

  const response = await getService(slug);

  return <ServiceClient service={response?.data} />;
}