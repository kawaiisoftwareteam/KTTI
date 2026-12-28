import type { Metadata } from "next";
import NonResidentialCourseContent, { NON_RESIDENTIAL_FAQS } from "@/components/NonResidentialCourseContent";

const SITE_URL = "https://sswv.org";
const PAGE_URL = `${SITE_URL}/non-residential-course/`;
const TITLE = "Japanese Course in Dhaka: Day, Evening & Online | KTTI";
const DESCRIPTION =
  "Non-residential Japanese language course in Dhaka. Day, evening and online N5 and N4 classes from BDT 4,000 per month. Mock interview from Japan.";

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
      mainEntity: NON_RESIDENTIAL_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Non-Residential Course", item: PAGE_URL },
      ],
    },
  ],
};

export default function NonResidentialCoursePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NonResidentialCourseContent />
    </>
  );
}
