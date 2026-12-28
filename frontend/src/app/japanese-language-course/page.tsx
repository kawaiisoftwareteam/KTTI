import type { Metadata } from "next";
import JapaneseLanguageCourseDhakaContent, { JAPANESE_COURSE_FAQS } from "@/components/JapaneseLanguageCourseDhakaContent";

const SITE_URL = "https://sswv.org";
const PAGE_URL = `${SITE_URL}/japanese-language-course/`;
const TITLE = "Japanese Language Course in Dhaka | JLPT N5, N4, JFT | KTTI";
const DESCRIPTION =
  "Join the Japanese language course in Dhaka at KTTI, Kawaii Group. JLPT N5, N4, JFT A1 & A2 classes – residential, non-residential & online. Check fees.";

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
      mainEntity: JAPANESE_COURSE_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Japanese Language Course", item: PAGE_URL },
      ],
    },
  ],
};

export default function JapaneseLanguageCoursePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <JapaneseLanguageCourseDhakaContent />
    </>
  );
}
