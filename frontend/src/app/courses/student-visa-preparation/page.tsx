import type { Metadata } from "next";
import StudentVisaPreparationContent, { STUDENT_VISA_FAQS } from "@/components/StudentVisaPreparationContent";

const SITE_URL = "https://sswv.org";
const PAGE_URL = `${SITE_URL}/courses/student-visa-preparation/`;
const TITLE = "Japan Student Visa Preparation in Bangladesh | KTTI";
const DESCRIPTION =
  "Prepare to study in Japan from Bangladesh. Learn JLPT N5 and N4 at KTTI and understand COE, documents and the 2026 language rule.";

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
      mainEntity: STUDENT_VISA_FAQS.map(({ q, a }) => ({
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
        { "@type": "ListItem", position: 3, name: "Student Visa Preparation", item: PAGE_URL },
      ],
    },
  ],
};

export default function StudentVisaPreparationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <StudentVisaPreparationContent />
    </>
  );
}
