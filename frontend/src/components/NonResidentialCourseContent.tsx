import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  CheckList,
  ContactCard,
  ContentsNav,
  FaqList,
  InfoTable,
  Section,
  Steps,
  SubHeading,
  type Faq,
} from "@/components/CourseArticle";

const TOC = [
  { id: "quick-facts", title: "Quick Facts" },
  { id: "about-course", title: "What Is the Non-Residential Course?" },
  { id: "what-you-get", title: "What You Get" },
  { id: "fees", title: "Course Fee and Class Time" },
  { id: "language-course", title: "N5 and N4 Course" },
  { id: "file-processing", title: "File Processing for Japan" },
  { id: "ssw-skill", title: "SSW Skill Training" },
  { id: "visas", title: "Which Visa Can You Prepare For?" },
  { id: "who-should-join", title: "Who Should Join?" },
  { id: "how-to-join", title: "How to Join" },
  { id: "why-ktti", title: "Why Choose KTTI?" },
  { id: "contact", title: "Contact KTTI" },
  { id: "faq", title: "FAQ" },
];

type FeeRow = { course: string; duration: string; total: string; monthly: string; withAdmission: string };

const ADMISSION_FEE = "BDT 3,000";

const CLASS_FEES: { title: string; intro: React.ReactNode; rows: FeeRow[] }[] = [
  {
    title: "2.5-Hour Day Class (10:00 AM – 12:30 PM or 2:00 PM – 4:30 PM)",
    intro: "This day Japanese class in Dhaka suits students and anyone who is free in the daytime.",
    rows: [
      { course: "N5", duration: "3 months", total: "BDT 24,000", monthly: "BDT 8,000", withAdmission: "BDT 27,000" },
      { course: "N4", duration: "2 months", total: "BDT 16,000", monthly: "BDT 8,000", withAdmission: "BDT 19,000" },
      { course: "Skill", duration: "Ask us", total: "BDT 10,000", monthly: "BDT 5,000", withAdmission: "BDT 13,000" },
    ],
  },
  {
    title: "5-Hour Day Class (10:00 AM – 12:30 PM and 2:30 PM – 4:30 PM)",
    intro: "This full day Japanese course is for learners who can give most of the day to study.",
    rows: [
      { course: "N5", duration: "3 months", total: "BDT 36,000", monthly: "BDT 12,000", withAdmission: "BDT 39,000" },
      { course: "N4", duration: "2 months", total: "BDT 24,000", monthly: "BDT 12,000", withAdmission: "BDT 27,000" },
      { course: "Skill", duration: "Ask us", total: "BDT 12,000", monthly: "BDT 6,000", withAdmission: "BDT 15,000" },
    ],
  },
  {
    title: "2-Hour Evening Class (7:00 PM – 9:00 PM)",
    intro:
      "Our evening Japanese class in Dhaka is a good Japanese language course for job holders and university students.",
    rows: [
      { course: "N5", duration: "4 months", total: "BDT 20,000", monthly: "BDT 5,000", withAdmission: "BDT 23,000" },
      { course: "N4", duration: "3 months", total: "BDT 15,000", monthly: "BDT 5,000", withAdmission: "BDT 18,000" },
      { course: "Skill", duration: "Ask us", total: "BDT 10,000", monthly: "BDT 5,000", withAdmission: "BDT 13,000" },
    ],
  },
  {
    title: "2-Hour Online Japanese Class (7:00 PM – 9:00 PM)",
    intro: "This online Japanese language course in Bangladesh is for learners who cannot travel to our campus.",
    rows: [
      { course: "N5", duration: "4 months", total: "BDT 16,000", monthly: "BDT 4,000", withAdmission: "BDT 19,000" },
      { course: "N4", duration: "3 months", total: "BDT 12,000", monthly: "BDT 4,000", withAdmission: "BDT 15,000" },
      { course: "Skill", duration: "Ask us", total: "BDT 8,000", monthly: "BDT 4,000", withAdmission: "BDT 11,000" },
    ],
  },
];

/** Shared with the FAQPage structured data in the route's page.tsx. */
export const NON_RESIDENTIAL_FAQS: Faq[] = [
  {
    q: "How much is the Japanese language course fee in Dhaka at KTTI?",
    a: "The N5 monthly fee is BDT 8,000 for the 2.5-hour day class, BDT 12,000 for the 5-hour day class, BDT 5,000 for the evening class and BDT 4,000 online. The admission fee is BDT 3,000.",
  },
  {
    q: "Is there an evening Japanese class for job holders?",
    a: "Yes. It runs from 7:00 PM to 9:00 PM.",
  },
  {
    q: "Can I pay the course fee monthly?",
    a: "Yes. The course fee is paid month by month.",
  },
  {
    q: "How long does the JLPT N5 course take?",
    a: "It takes 3 months in day classes and 4 months in evening or online classes.",
  },
  {
    q: "How long does it take to learn Japanese for SSW?",
    a: "N5 and N4 together take about 5 months in day classes and 7 months in evening or online classes. Your test result depends on your practice.",
  },
  {
    q: "Can I learn Japanese online from Bangladesh?",
    a: "Yes. Our online class runs from 7:00 PM to 9:00 PM.",
  },
  {
    q: "Is skill training included in the language fee?",
    a: "No. Skill development has a separate payment.",
  },
  {
    q: "Does KTTI guarantee a visa or a job?",
    a: "No. KTTI trains and supports you. Employers and the authorities make the final decisions.",
  },
];

/** Six columns on wider screens; phones fold them into three so nothing is cut off. */
function FeeTable({ rows }: { rows: FeeRow[] }) {
  const wide = "hidden md:table-cell px-4 py-4";
  const narrow = "md:hidden block font-normal text-neutral-600";
  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-neutral-100">
      <table className="w-full text-left text-sm sm:text-base border-collapse">
        <thead>
          <tr className="bg-[#A71728] text-white">
            <th scope="col" className="px-4 py-4 font-bold">Course</th>
            <th scope="col" className={`${wide} font-bold`}>Duration</th>
            <th scope="col" className="px-4 py-4 font-bold">Total course fee</th>
            <th scope="col" className="px-4 py-4 font-bold">Per month</th>
            <th scope="col" className={`${wide} font-bold`}>Admission fee</th>
            <th scope="col" className={`${wide} font-bold`}>Total with admission</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {rows.map((row) => (
            <tr key={row.course}>
              <th scope="row" className="px-4 py-4 font-bold text-neutral-900 align-top">
                {row.course}
                <span className={narrow}>{row.duration}</span>
              </th>
              <td className={wide}>{row.duration}</td>
              <td className="px-4 py-4 align-top">
                {row.total}
                <span className={narrow}>{row.withAdmission} with admission</span>
              </td>
              <td className="px-4 py-4 align-top font-bold text-[#A71728]">{row.monthly}</td>
              <td className={wide}>{ADMISSION_FEE}</td>
              <td className={`${wide} font-bold text-neutral-900`}>{row.withAdmission}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function NonResidentialCourseContent() {
  return (
    <div lang="en" className="bg-[#FAF7F5] min-h-screen">
      {/* Hero */}
      <div className="relative text-white pt-40 pb-28 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Stock photo. When a real KTTI class photo replaces it, use the alt text
              "Evening Japanese class at KTTI in Dhaka". */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2000&auto=format&fit=crop"
            alt="Student writing notes at a desk"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-8 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[1.1] drop-shadow-xl">
            Non-Residential Japanese Language Course in Dhaka:{" "}
            <span className="text-white/90 block mt-3 text-2xl md:text-3xl lg:text-4xl">
              Day, Evening and Online Classes
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <a
              href="#fees"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#A71728] hover:bg-[#86101E] rounded-full font-bold transition-colors"
            >
              Fees and class times
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="#how-to-join"
              className="inline-flex items-center justify-center px-7 py-4 border border-white/60 hover:bg-white/10 rounded-full font-bold transition-colors"
            >
              How to join
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <ContentsNav items={TOC} />

          <article className="w-full lg:w-3/4 min-w-0 space-y-20 order-1 lg:order-2">
            <div className="text-lg text-neutral-700 leading-relaxed space-y-5">
              <p className="text-xl leading-relaxed">
                KTTI offers a non-residential Japanese language course in Dhaka for people who live at home. You can
                choose a day class, an evening class or a live online Japanese class.
              </p>
              <p>
                The Japanese language course fee in Dhaka starts from BDT 5,000 per month for on-campus classes and BDT
                4,000 per month online. You pay the course fee month by month.
              </p>
            </div>

            <Section id="quick-facts" title="Quick Facts">
              <InfoTable
                head={["Class type", "Class time", "N5 monthly fee"]}
                rows={[
                  ["2.5-hour day class", "10:00 AM – 12:30 PM or 2:00 PM – 4:30 PM", "BDT 8,000"],
                  ["5-hour day class", "10:00 AM – 12:30 PM and 2:30 PM – 4:30 PM", "BDT 12,000"],
                  ["2-hour evening class", "7:00 PM – 9:00 PM", "BDT 5,000"],
                  ["2-hour online class", "7:00 PM – 9:00 PM", "BDT 4,000"],
                ]}
              />
            </Section>

            <Section id="about-course" title="What Is the Non-Residential Course?">
              <p>
                You join class and then go home, or you study online from home. There is no hostel or meal cost. KTTI is
                the Japanese language training institute of Kawaii Group, a Bangladesh-Japan joint company. We focus on
                quality and want our learners to represent Bangladesh well in Japan.
              </p>
              <p>
                Need a place to stay? See our{" "}
                <Link href="/residential-facility/" className="text-[#A71728] font-bold underline">
                  residential course
                </Link>
                .
              </p>
            </Section>

            <Section id="what-you-get" title="What You Get With This Course">
              <CheckList
                items={[
                  { text: "Experienced Japanese teachers" },
                  { text: "Full Japanese language course for N5 and N4" },
                  { text: "File processing support for Japan" },
                  { text: "Weekly mock test" },
                  { text: "Mock interview from Japan, based on your SSW skill area" },
                  { text: "SSW skill development (separate payment)" },
                ]}
              />
            </Section>

            <Section id="fees" title="Japanese Language Course Fee and Class Time">
              <p>
                Each course has a one-time admission fee of BDT 3,000 shown below. The N5 and N4 course fees are
                non-refundable.
              </p>
              {CLASS_FEES.map((item) => (
                <div key={item.title} className="space-y-5">
                  <SubHeading>{item.title}</SubHeading>
                  <p>{item.intro}</p>
                  <FeeTable rows={item.rows} />
                </div>
              ))}
              <SubHeading>How Monthly Payment Works</SubHeading>
              <p>
                The course fee is paid in monthly installments. For example, the evening N5 course is BDT 5,000 per
                month for 4 months. You also pay the admission fee of BDT 3,000 when you join.
              </p>
            </Section>

            <Section id="language-course" title="Full Japanese Language Course: N5 and N4">
              <InfoTable
                head={["Level", "What you learn", "Useful for"]}
                rows={[
                  [
                    "JLPT N5",
                    "Hiragana, katakana, basic kanji, simple grammar, listening and speaking",
                    "Beginners and student visa",
                  ],
                  [
                    "JLPT N4",
                    "More kanji and grammar, longer reading, daily conversation",
                    "SSW visa and further study",
                  ],
                ]}
              />
              <p>
                Our JLPT N5 course in Dhaka starts from zero. Our JLPT N4 course in Dhaka is the next step. These classes
                include JLPT preparation and Japanese speaking practice.
              </p>
              <SubHeading>Weekly Mock Test</SubHeading>
              <p>
                You take a{" "}
                <Link href="/courses/weekly-mock-test/" className="text-[#A71728] font-bold underline">
                  mock test
                </Link>{" "}
                every week. Your teacher shows your mistakes, so you can fix them early.
              </p>
              <SubHeading>Japanese Interview Preparation: Mock Interview From Japan</SubHeading>
              <p>
                The{" "}
                <Link href="/courses/online-mock-interview/" className="text-[#A71728] font-bold underline">
                  mock interview
                </Link>{" "}
                is part of your language course. It is taken from Japan and follows your SSW skill area. You practise
                Japanese interview questions, clear answers and polite manners. Our goal is to help you pass your
                Japanese company interview on the first try. We cannot guarantee the result.
              </p>
            </Section>

            <Section id="file-processing" title="File Processing for Japan">
              <p>
                We do not only teach the language. Our file processing support helps you prepare your documents so you
                are ready for your Japan application. Always give true documents. The Japanese authorities make the visa
                decision.
              </p>
            </Section>

            <Section id="ssw-skill" title="SSW Skill Training in Bangladesh">
              <p>
                Our skill development course follows your Specified Skilled Worker (SSW) sector. It has a separate fee,
                shown as “Skill” in the tables above. Ask us which SSW sectors are open now.
              </p>
              <p>
                For most SSW fields, you need JLPT N4 or JFT-Basic at A2 level, and you must pass a skills test for your
                field.
              </p>
            </Section>

            <Section id="visas" title="Which Visa Can You Prepare For?">
              <CheckList
                items={[
                  { text: "Student visa" },
                  { text: "SSW (Specified Skilled Worker) visa" },
                  { text: "Employment for Skill Development Program (ESDP), which starts in April 2027" },
                  { text: "Engineer / Specialist in Humanities / International Services visa" },
                ]}
              />
              <p>
                Each visa has its own rules. A Japanese course alone does not make you eligible. Talk to our team about
                your education and work background.
              </p>
            </Section>

            <Section id="who-should-join" title="Who Should Join?">
              <CheckList
                items={[
                  { text: "People who live in Dhaka or nearby" },
                  { text: "Job holders looking for a part time Japanese course" },
                  { text: "University and college students" },
                  { text: "SSW and student visa candidates who do not need a hostel" },
                  { text: "Learners in other districts who choose the online class" },
                ]}
              />
            </Section>

            <Section id="how-to-join" title="How to Join">
              <Steps
                items={[
                  { text: "Contact KTTI and tell us your goal." },
                  { text: "Choose your class type and time." },
                  { text: "Pay the admission fee and the first month’s fee." },
                  { text: "Start your class and take your weekly mock test." },
                  { text: "Prepare your file and join the mock interview." },
                ]}
              />
              <Link
                href="/courses/japanese-language-courses/"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#A71728] text-white hover:bg-[#86101E] rounded-full text-base font-bold transition-colors"
              >
                Register for a class
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </Section>

            <Section id="why-ktti" title="Why Choose KTTI Japanese Language School in Dhaka?">
              <CheckList
                items={[
                  { text: "Experienced Japanese teachers" },
                  { text: "A Bangladesh-Japan joint company behind the institute" },
                  { text: "Day, evening and online options" },
                  { text: "Language, skill, file and interview support" },
                  { text: "Clear course fees and honest information" },
                ]}
              />
            </Section>

            <ContactCard title="Join the Next Batch">
              Looking for a Japanese language institute in Bangladesh? Contact KTTI for the next batch date and open
              seats.
            </ContactCard>

            <Section id="faq" title="Frequently Asked Questions">
              <FaqList faqs={NON_RESIDENTIAL_FAQS} />
            </Section>
          </article>
        </div>
      </div>
    </div>
  );
}
