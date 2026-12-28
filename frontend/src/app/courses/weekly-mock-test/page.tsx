import type { Metadata } from "next";
import WeeklyMockTestContent, { WEEKLY_MOCK_FAQS } from "@/components/WeeklyMockTestContent";

const SITE_URL = "https://sswv.org";
const PAGE_URL = `${SITE_URL}/courses/weekly-mock-test/`;
const TITLE = "Japanese Weekly Mock Test in Bangladesh | JLPT & JFT | KTTI";
const DESCRIPTION =
  "Weekly Japanese mock test for KTTI students in Bangladesh. Practise JLPT N5, JLPT N4, JFT Basic A1 and A2 with teacher feedback and a progress report.";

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
      mainEntity: WEEKLY_MOCK_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Courses", item: `${SITE_URL}/courses/` },
        { "@type": "ListItem", position: 3, name: "Weekly Mock Test", item: PAGE_URL },
      ],
    },
  ],
};

export default function WeeklyMockTestPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <WeeklyMockTestContent />
    </>
  );
}
