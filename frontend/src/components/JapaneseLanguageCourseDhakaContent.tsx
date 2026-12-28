import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import {
  CheckList,
  ContentsNav,
  FaqList,
  Section,
  Steps,
  SubHeading,
  type Faq,
} from "@/components/CourseArticle";
import { WHATSAPP_URL } from "@/data/contact";

const TOC = [
  { id: "why-choose", title: "Why Choose Our Course" },
  { id: "courses", title: "Our Japanese Language Courses" },
  { id: "modes", title: "Residential, Non-Residential and Online" },
  { id: "fees", title: "Course Fees" },
  { id: "visa-categories", title: "Who Can Join? Visa Categories" },
  { id: "jlpt-or-jft", title: "JLPT or JFT-Basic" },
  { id: "admission", title: "How to Get Admission" },
  { id: "faq", title: "FAQ" },
];

type FeeRow = { batch: string; course: string; duration: string; total: string; monthly: string };

const FEES: FeeRow[] = [
  {
    batch: "Day, 2.5 hours (10:00 AM – 12:30 PM or 2:00 PM – 4:30 PM)",
    course: "N5",
    duration: "3 months",
    total: "24,000",
    monthly: "8,000",
  },
  { batch: "Day, 2.5 hours", course: "N4", duration: "2 months", total: "16,000", monthly: "8,000" },
  { batch: "Day, 2.5 hours", course: "Skill course", duration: "2 months", total: "10,000", monthly: "5,000" },
  {
    batch: "Evening, 2 hours (7:00 PM – 9:00 PM)",
    course: "N5",
    duration: "4 months",
    total: "20,000",
    monthly: "5,000",
  },
  { batch: "Evening, 2 hours", course: "N4", duration: "3 months", total: "15,000", monthly: "5,000" },
  { batch: "Evening, 2 hours", course: "Skill course", duration: "2 months", total: "10,000", monthly: "5,000" },
  {
    batch: "Online, 2 hours (7:00 PM – 9:00 PM)",
    course: "N5",
    duration: "4 months",
    total: "16,000",
    monthly: "4,000",
  },
  { batch: "Online, 2 hours", course: "N4", duration: "3 months", total: "12,000", monthly: "4,000" },
  { batch: "Online, 2 hours", course: "Skill course", duration: "2 months", total: "8,000", monthly: "4,000" },
  {
    batch: "Day, 5 hours (10:00 AM – 12:30 PM and 2:30 PM – 4:30 PM)",
    course: "N5",
    duration: "3 months",
    total: "36,000",
    monthly: "12,000",
  },
  { batch: "Day, 5 hours", course: "N4", duration: "2 months", total: "24,000", monthly: "12,000" },
  { batch: "Day, 5 hours", course: "Skill course", duration: "2 months", total: "12,000", monthly: "6,000" },
  {
    batch: "Residential (food and accommodation)",
    course: "Six-month course",
    duration: "6 months",
    total: "1,50,000",
    monthly: "–",
  },
];

/** Shared with the FAQPage structured data in the route's page.tsx. */
export const JAPANESE_COURSE_FAQS: Faq[] = [
  {
    q: "How much does a Japanese language course cost in Bangladesh?",
    a: "At KTTI the Japanese language course fee starts from BDT 12,000 for the online N4 course and BDT 16,000 for the online N5 course. Non-residential classes in Dhaka range from BDT 15,000 to BDT 36,000, and the six-month residential course is BDT 1,50,000. An admission fee of BDT 3,000 applies.",
  },
  {
    q: "How long does it take to learn Japanese N5?",
    a: "At KTTI the JLPT N5 course takes three to four months, depending on the batch: 3 months in the day batches and 4 months in the evening and online batches.",
  },
  {
    q: "Where can I learn Japanese in Dhaka?",
    a: "You can learn Japanese in Dhaka at KTTI, the training institute of Kawaii Group, in day, evening, residential or online batches.",
  },
  {
    q: "What is JLPT N5?",
    a: "JLPT N5 is the most basic level of the Japanese Language Proficiency Test. It checks basic hiragana, katakana, simple kanji, grammar and everyday expressions.",
  },
  {
    q: "What is JFT-Basic?",
    a: "JFT-Basic is the Japan Foundation Test for Basic Japanese. It is a computer-based test that measures daily-life Japanese at A1, A2.1 and A2.2 (A2) levels and is used for the SSW and ESDP visas.",
  },
  {
    q: "JFT-Basic or JLPT: which is better for Japan?",
    a: "Both are accepted for different routes. JFT-Basic is popular for SSW and ESDP, and JLPT is widely recognised for study, work and long-term plans. Our team can help you choose.",
  },
  {
    q: "Is JLPT N5 required for a Japan student visa?",
    a: "Japanese language schools usually expect a basic level of Japanese, often around N5. Requirements differ by school and by embassy, so confirm with your chosen school. Our JLPT N5 course helps you reach this level.",
  },
  {
    q: "JLPT N4 or JFT-Basic for SSW?",
    a: "For SSW, candidates may qualify with JFT-Basic (A2) or JLPT N4, along with the skill test of their sector. The JFT A2 course and the JLPT N4 course both prepare you for this.",
  },
  {
    q: "Can I learn Japanese online in Bangladesh?",
    a: "Yes. KTTI offers a live online Japanese language course in the evening from 7:00 PM to 9:00 PM, so you can study from anywhere in Bangladesh.",
  },
  {
    q: "What is the eligibility for a Japanese language course in Bangladesh?",
    a: "Beginners are welcome. You do not need any previous Japanese knowledge to join the JLPT N5 course. For N4, you should have completed N5 or an equivalent level.",
  },
];

export default function JapaneseLanguageCourseDhakaContent() {
  return (
    <div lang="en" className="bg-[#FAF7F5] min-h-screen">
      {/* Hero */}
      <div className="relative text-white pt-40 pb-28 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2000&auto=format&fit=crop"
            alt="Scenic view of Japan"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-8 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[1.1] drop-shadow-xl">
            Japanese Language Course in Dhaka at KTTI<span className="sr-only"> – </span>
            <span className="text-white/90 block mt-3 text-2xl md:text-3xl lg:text-4xl">
              JLPT N5, N4, JFT A1 &amp; A2 Training
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4">
            <a
              href="#fees"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#A71728] hover:bg-[#86101E] rounded-full font-bold transition-colors"
            >
              Check fees
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="#admission"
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
                KTTI, the training institute of Kawaii Group, runs a complete Japanese language course in Dhaka for
                students, job seekers and skilled workers who want to go to Japan.
              </p>
              <p>
                Whether you plan to study in Japan, work under the SSW visa, or join the Employment for Skill
                Development Program (ESDP), our Japanese language course in Dhaka prepares you with the right language
                level, the right skills and real exam practice. We teach the JLPT N5 course, the JLPT N4 course, the JFT
                A1 course and the JFT A2 course in residential, non-residential and online batches.
              </p>
            </div>

            <Section id="why-choose" title="Why Choose Our Japanese Language Course in Dhaka?">
              <p>
                Most institutes only teach the language. At KTTI we train the whole candidate, so you are ready for the
                exam, the interview and life in Japan. Every student of our Japanese language course in Dhaka gets:
              </p>
              <CheckList
                items={[
                  {
                    lead: "Weekly mock test –",
                    text: "a regular test every week so you know exactly where you stand before the real JLPT or JFT-Basic exam.",
                  },
                  {
                    lead: "Weekly conversation practice –",
                    text: "speaking sessions in Japanese, so you gain confidence and not only textbook knowledge.",
                  },
                  {
                    lead: "Mock interview –",
                    text: "interview practice alongside the language course, especially useful for SSW, ESDP and job candidates.",
                  },
                  {
                    lead: "Full skill development –",
                    text: "for SSW and ESDP candidates we run a separate skill training course until the skill is fully developed.",
                  },
                  {
                    lead: "Flexible batches –",
                    text: "morning, afternoon, evening, weekend-friendly timing and online classes for learners across Bangladesh.",
                  },
                ]}
              />
              <p>
                See how our{" "}
                <Link href="/courses/weekly-mock-test/" className="text-[#A71728] font-bold underline">
                  weekly mock test
                </Link>{" "}
                and{" "}
                <Link href="/courses/online-mock-interview/" className="text-[#A71728] font-bold underline">
                  online mock interview
                </Link>{" "}
                work.
              </p>
            </Section>

            <Section id="courses" title="Our Japanese Language Courses">
              <SubHeading>JLPT N5 Course in Dhaka</SubHeading>
              <p>
                The JLPT N5 course is the starting point for every beginner. You learn hiragana, katakana, basic kanji,
                essential grammar, daily vocabulary, reading and listening. Our JLPT N5 course is the best choice if you
                have never studied Japanese before and want to learn Japanese in Bangladesh step by step. It is also the
                base for the Japan student visa and for many job applications.
              </p>
              <SubHeading>JLPT N4 Course in Dhaka</SubHeading>
              <p>
                After N5, the JLPT N4 course takes you to the next level with more grammar, more kanji, longer reading
                passages and faster listening. The JLPT N4 course is important for candidates who want a stronger
                profile for the SSW visa or for better jobs in Japan. Students who complete our N5 batch can continue
                directly into the JLPT N4 course.
              </p>
              <SubHeading>JFT A1 Course</SubHeading>
              <p>
                The Japan Foundation Test for Basic Japanese (JFT-Basic) is a computer-based test. From August 2026 it
                assesses A1, A2.1 and A2.2 (A2) levels. Our JFT A1 course trains beginners for the A1 level, which is
                the level generally expected at the start of work under the Employment for Skill Development Program,
                launching in April 2027. The JFT A1 course covers daily-life Japanese, workplace expressions, and
                computer-based test practice.
              </p>
              <SubHeading>JFT A2 Course</SubHeading>
              <p>
                The JFT A2 course is for candidates who aim for a higher JFT-Basic level, which is widely used for the
                SSW (Specified Skilled Worker) visa. Our JFT A2 course focuses on reading, listening, vocabulary and
                situation-based questions, with weekly mock tests in the real exam style.
              </p>
              <SubHeading>Skill Development Course for SSW and ESDP</SubHeading>
              <p>
                Language alone does not get you a job in Japan. KTTI also runs skill development training for candidates
                going on the SSW and ESDP visas, so they are ready for the workplace, not only for the test.
              </p>
            </Section>

            <Section id="modes" title="Residential, Non-Residential and Online Japanese Language Course">
              <CheckList
                items={[
                  {
                    lead: "Residential course:",
                    text: "a six-month course with food and accommodation at KTTI, ideal for candidates from outside Dhaka who want to focus fully on study.",
                  },
                  {
                    lead: "Non-residential course:",
                    text: "daytime and evening classes for students living in or near Dhaka.",
                  },
                  {
                    lead: "Online course:",
                    text: "live online classes in the evening, so you can learn Japanese online from anywhere in Bangladesh.",
                  },
                ]}
              />
            </Section>

            <Section id="fees" title="Japanese Language Course Fees in Dhaka">
              <p>
                Below are the current Japanese language course fees at KTTI. Every course has a one-time admission fee
                of BDT 3,000. All course fees are non-refundable.
              </p>
              <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-neutral-100">
                <table className="w-full text-left text-sm sm:text-base border-collapse">
                  <thead>
                    <tr className="bg-[#A71728] text-white">
                      <th scope="col" className="px-3 sm:px-5 py-4 font-bold">Batch and Time</th>
                      <th scope="col" className="px-3 sm:px-5 py-4 font-bold">Course</th>
                      <th scope="col" className="hidden sm:table-cell px-5 py-4 font-bold">Duration</th>
                      <th scope="col" className="px-3 sm:px-5 py-4 font-bold text-right">Total Fee (BDT)</th>
                      <th scope="col" className="hidden sm:table-cell px-5 py-4 font-bold text-right">Per Month (BDT)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {FEES.map((row) => (
                      <tr key={`${row.batch}-${row.course}`}>
                        <td className="px-3 sm:px-5 py-4">{row.batch}</td>
                        <td className="px-3 sm:px-5 py-4 font-bold text-neutral-900">{row.course}
                          {/* Phones: duration and monthly fee move under the course and total */}
                          <span className="sm:hidden block font-normal text-neutral-600">{row.duration}</span>
                        </td>
                        <td className="hidden sm:table-cell px-5 py-4 whitespace-nowrap">{row.duration}</td>
                        <td className="px-3 sm:px-5 py-4 text-right tabular-nums font-bold text-[#A71728]">
                          {row.total}
                          {row.monthly !== "–" && (
                            <span className="sm:hidden block font-normal text-neutral-600">{row.monthly} / month</span>
                          )}
                        </td>
                        <td className="hidden sm:table-cell px-5 py-4 text-right tabular-nums">{row.monthly}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
                <strong className="text-neutral-900">Check your readiness first:</strong> every candidate can register
                at KTTI and pay BDT 2,500 to assess whether they are ready for Japan. Candidates who also want to stay
                in our hostel can do so for BDT 5,000 for 15 days.
              </p>
            </Section>

            <Section id="visa-categories" title="Who Can Join? Visa Categories We Prepare For">
              <p>
                Candidates can go to Japan through four visa categories, and our Japanese language course in Dhaka
                supports all of them:
              </p>
              <CheckList
                items={[
                  { lead: "Student visa –", text: "language preparation, starting with the JLPT N5 course." },
                  {
                    lead: "SSW (Specified Skilled Worker) –",
                    text: "JFT A2 course or JLPT N4 course, plus skill training.",
                  },
                  {
                    lead: "ESDP (Employment for Skill Development Program) –",
                    text: "JFT A1 course or JLPT N5 course, plus skill training.",
                  },
                  {
                    lead: "Engineer / Specialist in Humanities / International Services –",
                    text: "Japanese language and interview preparation.",
                  },
                ]}
              />
            </Section>

            <Section id="jlpt-or-jft" title="JLPT or JFT-Basic: Which Is Better for Japan?">
              <p>
                JLPT is held on fixed dates and is accepted widely for study and work. JFT-Basic is computer-based with
                immediate results and is used for the SSW and ESDP visas. For SSW, either the JFT A2 course or the JLPT
                N4 course can be your route. If you are unsure, KTTI counselors will guide you to the right course after
                your readiness check. Always confirm the latest requirements with the official Japanese authorities,
                because rules can change.
              </p>
            </Section>

            <Section id="admission" title="How to Get Admission in Our Japanese Language Course in Dhaka">
              <Steps
                items={[
                  {
                    text: "Choose your course (JLPT N5, JLPT N4, JFT A1 or JFT A2) and your mode (residential, non-residential or online).",
                  },
                  {
                    text: "Register at KTTI and pay the BDT 2,500 readiness assessment fee if you want to check your level first.",
                  },
                  { text: "Pay the admission fee of BDT 3,000 and the first month's course fee." },
                  {
                    text: "Join the new batch and start your weekly classes, mock tests and conversation practice.",
                  },
                ]}
              />
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/courses/japanese-language-courses/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#A71728] text-white hover:bg-[#86101E] rounded-full text-base font-bold transition-colors"
                >
                  Register for a batch
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#A71728] text-[#A71728] hover:bg-[#A71728]/5 rounded-full text-base font-bold transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              </div>
            </Section>

            <Section id="faq" title="Frequently Asked Questions">
              <FaqList faqs={JAPANESE_COURSE_FAQS} />
            </Section>
          </article>
        </div>
      </div>
    </div>
  );
}
