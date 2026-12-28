import type { Metadata } from "next";
import ResidentialFacilityContent, { RESIDENTIAL_FAQS } from "@/components/ResidentialFacilityContent";

const SITE_URL = "https://sswv.org";
const PAGE_URL = `${SITE_URL}/residential-facility/`;
const TITLE = "Residential Japanese Course in Dhaka | Stay & Meals | KTTI";
const DESCRIPTION =
  "Residential Japanese language course in Dhaka with stay and food. 15-day trial course, then 6 months of training, mock tests and file support.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    siteName: "Kawaii Tredmig Training Institute",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: RESIDENTIAL_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Residential Facility", item: PAGE_URL },
      ],
    },
  ],
};

export default function ResidentialFacilityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ResidentialFacilityContent />
    </>
  );
}
