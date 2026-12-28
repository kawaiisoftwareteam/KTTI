import type { Metadata } from "next";
import OnlineMockInterviewContent, { ONLINE_MOCK_FAQS } from "@/components/OnlineMockInterviewContent";

const SITE_URL = "https://sswv.org";
const PAGE_URL = `${SITE_URL}/courses/online-mock-interview/`;
const TITLE = "Online Mock Interview | Live Japanese Mock Interview from Japan | KTTI";
const DESCRIPTION =
  "Practice a Japanese mock interview with live interviewers from Japan. KTTI by Kawaii Group helps N5 and N4 students beat nerves before the real interview.";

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
      mainEntity: ONLINE_MOCK_FAQS.map(({ q, a }) => ({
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
        { "@type": "ListItem", position: 3, name: "Online Mock Interview", item: PAGE_URL },
      ],
    },
  ],
};

export default function OnlineMockInterviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <OnlineMockInterviewContent />
    </>
  );
}
