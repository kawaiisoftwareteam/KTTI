import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  Answer,
  CheckList,
  ContactCard,
  ContentsNav,
  FaqList,
  Section,
  Steps,
  SubHeading,
  type Faq,
} from "@/components/CourseArticle";

const TOC = [
  { id: "quick-answer", title: "Quick Answer" },
  { id: "rules-2026", title: "New Rules 2026" },
  { id: "courses", title: "Our N5 and N4 Courses" },
  { id: "why-learn", title: "Why Learn Japanese First?" },
  { id: "steps", title: "Step by Step" },
  { id: "coe", title: "What Is a COE?" },
  { id: "documents", title: "Documents Checklist" },
  { id: "cost", title: "Student Visa Cost" },
  { id: "part-time-work", title: "Part-Time Work" },
  { id: "who-can-join", title: "Who Can Join?" },
  { id: "why-ktti", title: "Why Choose KTTI?" },
  { id: "contact", title: "Contact KTTI" },
  { id: "faq", title: "FAQ" },
  { id: "official-information", title: "Official Information" },
];

const COURSES = [
  {
    name: "N5 Japanese course",
    bestFor: "New learners",
    learn: "Hiragana, katakana, basic kanji, simple grammar, daily words, listening",
  },
  {
    name: "N4 Japanese course",
    bestFor: "Students who have finished N5 level",
    learn: "More kanji and grammar, longer reading, daily conversation",
  },
];

const OFFICIAL_SITES = [
  { name: "Embassy of Japan in Bangladesh", href: "https://www.bd.emb-japan.go.jp/itpr_en/visa.html" },
  { name: "Immigration Services Agency of Japan", href: "https://www.moj.go.jp/isa/" },
  { name: "VFS Global, Japan Visa Application Centre", href: "https://visa.vfsglobal.com/bgd/en/jpn" },
];

/** Shared with the FAQPage structured data in the route's page.tsx. */
export const STUDENT_VISA_FAQS: Faq[] = [
  {
    q: "Can I get a Japan student visa without JLPT?",
    a: "It may be possible. A school interview or another accepted test can show your A1 level. Ask your school which proof it accepts.",
  },
  {
    q: "Is N5 enough for a Japan student visa?",
    a: "N5 can meet the basic language rule for a language school. Your COE and visa also depend on your documents, sponsor and study plan.",
  },
  {
    q: "How long does it take to learn JLPT N5?",
    a: "It depends on your class hours and practice. Many students need a few months. Ask us about the current course length.",
  },
  {
    q: "How long does Japan student visa processing take?",
    a: "The COE often takes about one to three months. The visa step in Dhaka often takes about one week, but it can take longer.",
  },
  {
    q: "Do I need IELTS to study in Japan?",
    a: "Japanese language schools usually do not ask for IELTS. Some English-taught university programs may ask for it.",
  },
  {
    q: "Where do I apply for a Japan visa in Bangladesh?",
    a: "You apply through VFS Global in Dhaka. The Embassy of Japan in Bangladesh makes the visa decision.",
  },
];

export default function StudentVisaPreparationContent() {
  return (
    <div lang="en" className="bg-[#FAF7F5] min-h-screen">
      {/* Hero */}
      <div className="relative text-white pt-40 pb-28 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Stock photo. When a real KTTI class photo replaces it, use the alt text
              "Students learning JLPT N5 Japanese at KTTI in Bangladesh". */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2000&auto=format&fit=crop"
            alt="Students studying together"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-8 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[1.1] drop-shadow-xl">
            Japan Student Visa Preparation <span className="text-white/90 block mt-2">in Bangladesh</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium text-white/95 leading-relaxed max-w-3xl drop-shadow-md mx-auto lg:mx-0">
            Do you want to study in Japan from Bangladesh? Your Japan student visa preparation should start with the
            Japanese language.
          </p>
          <div className="flex justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-4 bg-[#A71728] hover:bg-[#86101E] rounded-full font-bold transition-colors"
            >
              Ask about the next batch
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <ContentsNav items={TOC} />

          <article className="w-full lg:w-3/4 min-w-0 space-y-20 order-1 lg:order-2">
            <p className="text-xl text-neutral-700 leading-relaxed">
              KTTI, the training institute of Kawaii Group, offers a{" "}
              <Link href="/japanese-language-course/" className="text-[#A71728] font-bold underline">
                Japanese language course in Bangladesh
              </Link>{" "}
              for two levels: JLPT N5 and JLPT N4.
            </p>

            <Section id="quick-answer" title="Quick Answer: What Do You Need for a Japan Student Visa?">
              <p>
                To get a student visa for Japan from Bangladesh, you usually need admission to a school in Japan, a
                Certificate of Eligibility (COE), a valid passport and supporting documents. For a Japanese language
                school, you must also show basic Japanese ability (A1 level, such as JLPT N5) with a test certificate or
                a school interview.
              </p>
            </Section>

            <Section id="rules-2026" title="New Japan Student Visa Rules 2026: Japanese Language Requirement">
              <p>
                The Japan student visa requirements changed in 2026 for language school applicants. From the October
                2026 intake, a 150-hour study certificate alone is not enough. You need one of these:
              </p>
              <CheckList
                items={[
                  { text: "JLPT N5 or higher" },
                  { text: "JFT-Basic with A1 level or higher" },
                  { text: "Another test accepted by Japan’s Immigration Services Agency" },
                  { text: "An interview by your Japanese language school that confirms A1 level" },
                ]}
              />
              <p>
                Some university graduates may not need this proof. Ask your school if this applies to you. Rules can
                change, so always check the latest information before you apply.
              </p>
              <Answer q="Is JLPT N5 required for a Japan student visa?">
                It is one accepted way, but not the only way. The Embassy of Japan in Bangladesh says it does not prefer
                one accepted test over another.
              </Answer>
            </Section>

            <Section id="courses" title="Our Japanese Language Courses: N5 and N4">
              <p>
                We teach Japanese for beginners in easy steps. You do not need to know any Japanese before you join the
                N5 course.
              </p>
              <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-neutral-100">
                <table className="w-full text-left text-sm sm:text-base border-collapse">
                  <thead>
                    <tr className="bg-[#A71728] text-white">
                      <th scope="col" className="px-3 sm:px-5 py-4 font-bold">Course</th>
                      <th scope="col" className="px-3 sm:px-5 py-4 font-bold">Best for</th>
                      <th scope="col" className="px-3 sm:px-5 py-4 font-bold">What you learn</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {COURSES.map((course) => (
                      <tr key={course.name}>
                        <th scope="row" className="px-3 sm:px-5 py-4 font-bold text-neutral-900">{course.name}</th>
                        <td className="px-3 sm:px-5 py-4">{course.bestFor}</td>
                        <td className="px-3 sm:px-5 py-4">{course.learn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <SubHeading>JLPT N5 Course in Bangladesh</SubHeading>
              <p>
                Our JLPT N5 course in Bangladesh helps you build a strong base. You learn to read hiragana and katakana,
                introduce yourself and understand simple Japanese. This is the first step of JLPT N5 preparation for a
                student visa.
              </p>
              <SubHeading>JLPT N4 Course in Bangladesh</SubHeading>
              <p>
                Our JLPT N4 course in Bangladesh is the next step. N4 is not the minimum level for a language school
                visa. But better Japanese can help you in class, in daily life and when you look for a part-time job.
              </p>
            </Section>

            <Section id="why-learn" title="Why Learn Japanese Before You Go to Japan?">
              <CheckList
                items={[
                  { text: "You can prepare for your school interview." },
                  { text: "You can understand signs, shops and train stations." },
                  { text: "You can follow your classes from the first day." },
                  { text: "You can feel more confident in a new country." },
                ]}
              />
            </Section>

            <Section id="steps" title="How to Get a Japan Student Visa from Bangladesh: Step by Step">
              <Steps
                items={[
                  { text: "Learn Japanese. Start your Japanese language training at N5 level." },
                  { text: "Take a test or prepare for your school interview." },
                  { text: "Choose a Japanese language school in Japan and apply for admission." },
                  { text: "Prepare your documents and your sponsor’s papers." },
                  { text: "Your school applies for your COE in Japan." },
                  {
                    text: "After you get the COE, apply for the visa through VFS Global, the Japan Visa Application Centre in Dhaka.",
                  },
                  { text: "Get your visa and prepare to travel." },
                ]}
              />
            </Section>

            <Section id="coe" title="What Is a COE (Certificate of Eligibility)?">
              <p>
                A Certificate of Eligibility for Japan is a document from Japanese immigration. It shows that you meet
                the conditions for your purpose of stay. Your school usually applies for it. It often takes about one to
                three months. A COE is valid for three months, and it does not guarantee a visa.
              </p>
            </Section>

            <Section id="documents" title="Japan Student Visa Documents Checklist">
              <p>
                Your school and VFS Global will give you the final list. These documents required for a Japan student
                visa are common:
              </p>
              <CheckList
                items={[
                  { text: "Valid passport" },
                  { text: "Visa application form and recent photo" },
                  { text: "Certificate of Eligibility (COE)" },
                  { text: "Admission letter from your school" },
                  { text: "Academic certificates, such as SSC, HSC, diploma or degree" },
                  { text: "Japanese language certificate, if you have one" },
                  { text: "Statement of purpose (your reason for study)" },
                  { text: "Sponsor’s income and bank documents" },
                ]}
              />
              <p>Give only true and correct documents. False papers can lead to refusal.</p>
            </Section>

            <Section id="cost" title="Japan Student Visa Cost from Bangladesh">
              <p>
                Your total cost includes more than the visa. Plan for your Japanese course fee, test fee, school
                tuition, living costs, air ticket and the VFS Global service charge. Costs differ by school and city.
                Check the current charge on the VFS Global website before you apply.
              </p>
            </Section>

            <Section id="part-time-work" title="Part-Time Work for Students in Japan">
              <Answer q="Can you work part-time in Japan on a student visa?">
                Yes, but you first need official permission. The usual limit is 28 hours per week. Longer hours may be
                allowed during long school holidays. Study must be your main purpose. Do not plan to pay all your costs
                from part-time work.
              </Answer>
            </Section>

            <Section id="who-can-join" title="Who Can Join Our Student Visa Preparation?">
              <CheckList
                items={[
                  { text: "HSC or diploma students who want to study in Japan after HSC" },
                  { text: "Graduates who want to join a Japanese language school in Japan" },
                  { text: "Beginners who want to learn Japanese in Dhaka or elsewhere in Bangladesh" },
                ]}
              />
              <p>
                Admission rules are different for each school in Japan. Check age, education and study gap rules with
                your chosen school.
              </p>
            </Section>

            <Section id="why-ktti" title="Why Choose KTTI?">
              <CheckList
                items={[
                  { text: "A clear focus on two levels: N5 and N4" },
                  { text: "A simple learning path for beginners" },
                  { text: "Lessons that support your goal to study in Japan" },
                ]}
              />
              <p>
                KTTI teaches the Japanese language. No training institute can promise a visa. The final decision is made
                by the Japanese authorities.
              </p>
            </Section>

            <ContactCard title="Start Your Japan Study Journey Today">
              Are you looking for a Japanese language institute in Bangladesh? Contact KTTI to ask about class time,
              course fee and the next N5 or N4 batch.
            </ContactCard>

            <Section id="faq" title="Frequently Asked Questions (FAQ)">
              <FaqList faqs={STUDENT_VISA_FAQS} />
            </Section>

            <Section id="official-information" title="Official Information">
              <p>
                Check the latest rules on the websites of the Embassy of Japan in Bangladesh, the Immigration Services
                Agency of Japan and VFS Global before you apply.
              </p>
              <ul className="space-y-3">
                {OFFICIAL_SITES.map((site) => (
                  <li key={site.href}>
                    <a
                      href={site.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#A71728] font-bold underline"
                    >
                      {site.name}
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </Section>
          </article>
        </div>
      </div>
    </div>
  );
}
