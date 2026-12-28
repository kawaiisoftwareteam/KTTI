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
  { id: "about-course", title: "What Is Our Residential Course?" },
  { id: "basic-course", title: "15-Day Basic Course" },
  { id: "fees", title: "Course Fee and Payment Plan" },
  { id: "language-course", title: "N5, N4 and JFT-Basic" },
  { id: "file-processing", title: "File Processing for Japan" },
  { id: "ssw-student-visa", title: "SSW and Student Visa" },
  { id: "typical-day", title: "A Typical Day" },
  { id: "stay-food-safety", title: "Stay, Food and Safety" },
  { id: "outside-dhaka", title: "Students Outside Dhaka" },
  { id: "how-to-join", title: "How to Join" },
  { id: "what-to-bring", title: "What to Bring" },
  { id: "why-ktti", title: "Why Choose KTTI?" },
  { id: "contact", title: "Contact KTTI" },
  { id: "faq", title: "FAQ" },
];

/** Shared with the FAQPage structured data in the route's page.tsx. */
export const RESIDENTIAL_FAQS: Faq[] = [
  {
    q: "Is there a Japanese language course in Dhaka with hostel and food?",
    a: "Yes. KTTI’s residential course includes stay and meals.",
  },
  {
    q: "How much does a residential Japanese course cost at KTTI?",
    a: "The 6-month course is BDT 150,000. The 15-day basic course is BDT 7,500, including stay and food.",
  },
  {
    q: "Can I pay the course fee in installments?",
    a: "Yes. You pay BDT 100,000 in the first month and BDT 50,000 in the second month.",
  },
  {
    q: "What happens if I do not pass the 15-day exam?",
    a: "You do not need to continue to the 6-month course.",
  },
  {
    q: "Can I learn Japanese from zero?",
    a: "Yes. Beginners can start with the 15-day basic course.",
  },
  {
    q: "How long does it take to learn Japanese for SSW?",
    a: "It depends on your level and practice. Our residential course runs for 6 months after the basic course. Passing a test is not automatic.",
  },
  {
    q: "Does KTTI guarantee a visa or a job in Japan?",
    a: "No. KTTI trains and supports you. Employers and the authorities make the final decisions.",
  },
];

export default function ResidentialFacilityContent() {
  return (
    <div lang="en" className="bg-[#FAF7F5] min-h-screen">
      {/* Hero */}
      <div className="relative text-white pt-40 pb-28 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Stock photo. When a real KTTI classroom photo replaces it, use the alt text
              "Students in a Japanese-style classroom at KTTI residential course in Dhaka". */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?q=80&w=2000&auto=format&fit=crop"
            alt="Cherry blossoms over a river in Japan at night"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-8 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[1.1] drop-shadow-xl">
            Residential Japanese Language Course in Dhaka:{" "}
            <span className="text-white/90 block mt-3 text-2xl md:text-3xl lg:text-4xl">
              Stay, Study and Get Ready for Japan
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <a
              href="#basic-course"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#A71728] hover:bg-[#86101E] rounded-full font-bold transition-colors"
            >
              Start with 15 days
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="#fees"
              className="inline-flex items-center justify-center px-7 py-4 border border-white/60 hover:bg-white/10 rounded-full font-bold transition-colors"
            >
              Fee and payment plan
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
                KTTI offers a residential Japanese language course in Dhaka, where you live, eat and study in one place.
                It is a Japanese language course with accommodation and food, weekly mock tests, a mock interview from
                Japan and file processing support.
              </p>
              <p>
                The residential Japanese course fee is BDT 150,000 for 6 months, paid in two parts. Before that, you
                join a 15-day basic course to see if this path is right for you.
              </p>
            </div>

            <Section id="quick-facts" title="Quick Facts">
              <InfoTable
                head={["Item", "Details"]}
                rows={[
                  ["First step", "15-day basic course, BDT 7,500 (stay and food included)"],
                  ["Main course", "6 months residential"],
                  ["Main course fee", "BDT 150,000 (BDT 100,000 + BDT 50,000)"],
                  ["Japanese levels", "JLPT N5, N4 and JFT-Basic preparation"],
                  ["For", "SSW visa and student visa candidates"],
                  ["Batch size", "30 learners"],
                  ["New batch", "Every 6 to 8 weeks"],
                ]}
              />
            </Section>

            <Section id="about-course" title="What Is Our Residential Japanese Course?">
              <p>
                It is our main programme. KTTI is the Japanese language training institute of Kawaii Group, a
                Bangladesh-Japan joint company. You stay at our dormitory and attend morning classes. The rest of the
                day supports self-study and speaking practice. This Japanese language course with hostel is made for
                people who want to focus fully on Japan.
              </p>
              <p>
                We care about quality. Our aim is to prepare skilled and well-mannered people who represent Bangladesh
                well in Japan.
              </p>
            </Section>

            <Section id="basic-course" title="Start With Our 15-Day Basic Japanese Course">
              <p>
                The full course needs your time, money and effort. So first, stay with us for 15 days. You learn basic
                Japanese, follow our rules and study with our teachers. Then you can judge if our teaching method works
                for you.
              </p>
              <InfoTable
                head={["15-day basic course", "Fee"]}
                rows={[
                  ["Course fee", "BDT 2,500"],
                  ["Dormitory (stay and food)", "BDT 5,000"],
                  ["Total", "BDT 7,500"],
                ]}
                total
              />
              <p>
                After 15 days, you take an exam. The result shows you and our teachers if you are ready to continue. If
                you pass, you can join the 6-month residential course. If you do not pass, you do not need to continue.
              </p>
            </Section>

            <Section id="fees" title="Residential Japanese Course Fee and Payment Plan">
              <p>
                The fee for the 6-month residential course is BDT 150,000 (1.5 lakh taka). You pay it in two
                installments:
              </p>
              <InfoTable
                head={["Installment", "When", "Amount"]}
                rows={[
                  ["1st", "First month", "BDT 100,000"],
                  ["2nd", "Second month", "BDT 50,000"],
                  ["Total", "", "BDT 150,000"],
                ]}
                total
              />
              <SubHeading>What is included in the fee?</SubHeading>
              <CheckList
                items={[
                  { text: "6 months of accommodation and food" },
                  { text: "Full Japanese language course" },
                  { text: "File processing support for Japan" },
                  { text: "Weekly mock test" },
                  { text: "Mock interview from Japan, based on your SSW skill area" },
                ]}
              />
              <p>
                Ask our team which costs are not included, such as official test fees or travel costs, before you pay.
              </p>
            </Section>

            <Section id="language-course" title="Full Japanese Language Course: N5, N4 and JFT-Basic">
              <p>
                You can start as a beginner. You learn hiragana, katakana, kanji, grammar, listening and Japanese
                speaking practice. We help with JLPT N5 and N4 preparation and JFT-Basic preparation.
              </p>
              <SubHeading>Speak Japanese Every Day in an Immersion Setting</SubHeading>
              <p>
                Many learners can read more than they can speak. In our Japanese immersion setting, you use Japanese in
                class and with your batchmates after class. You practise greetings, asking for help and daily talk.
                Mistakes are a normal part of learning.
              </p>
              <SubHeading>Japanese-Style Classrooms and Discipline</SubHeading>
              <p>
                In our Japanese-style classrooms, you learn how to greet your teacher, ask a question politely and work
                as a team. You also build habits linked to Japanese work culture: being on time, keeping clean and
                respecting others.
              </p>
              <SubHeading>Weekly Mock Test</SubHeading>
              <p>
                Every week you take a{" "}
                <Link href="/courses/weekly-mock-test/" className="text-[#A71728] font-bold underline">
                  mock test
                </Link>
                . You see your weak points early and work on them with your teacher.
              </p>
              <SubHeading>Mock Interview From Japan</SubHeading>
              <p>
                The{" "}
                <Link href="/courses/online-mock-interview/" className="text-[#A71728] font-bold underline">
                  mock interview
                </Link>{" "}
                is part of your language course. It is taken from Japan and matches your SSW skill area. You practise
                Japanese interview questions, clear answers and good manners. Our goal is to help you pass your Japanese
                company interview on the first try. The final result depends on you and the employer.
              </p>
            </Section>

            <Section id="file-processing" title="File Processing for Japan">
              <p>
                We do more than teach Japanese. Our file processing support helps you prepare your documents for your
                Japan application, so you are ready for each step. Give only true documents. Visa decisions are made by
                the Japanese authorities.
              </p>
            </Section>

            <Section id="ssw-student-visa" title="SSW Training and Student Visa Preparation">
              <SubHeading>For SSW visa candidates</SubHeading>
              <p>
                For most Specified Skilled Worker (SSW) fields, you need JFT-Basic at A2 level or JLPT N4, and you must
                also pass a skills test for your field. Our SSW Japanese course in Bangladesh prepares you for the
                language part and interview.
              </p>
              <SubHeading>For student visa candidates</SubHeading>
              <p>
                A Japanese language school in Japan asks for basic Japanese (A1 level). You can show it with a test such
                as JLPT N5 or JFT-Basic, or through an interview by the school. Read more about{" "}
                <Link href="/courses/student-visa-preparation/" className="text-[#A71728] font-bold underline">
                  student visa preparation
                </Link>
                .
              </p>
            </Section>

            <Section id="typical-day" title="A Typical Day in Our Residential Course">
              <InfoTable
                head={["Time", "Activity"]}
                rows={[
                  ["Morning", "Japanese classes with your batch"],
                  ["After class", "Meal and rest"],
                  ["Afternoon and evening", "Self-study, speaking practice and homework"],
                  ["Every week", "Mock test and review"],
                ]}
              />
            </Section>

            <Section id="stay-food-safety" title="Stay, Food and Safety">
              <p>
                Your dormitory and meals are arranged by KTTI. You do not need to search for a mess or a hostel. Ask us
                for the written rules on entry times, visitors, phone use, cleanliness, health and emergencies. Parents
                and guardians are welcome to visit before admission.
              </p>
            </Section>

            <Section id="outside-dhaka" title="Japanese Course for Students Outside Dhaka">
              <p>
                Are you from Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur or Mymensingh? Our Japanese
                language training center with hostel gives you a place to stay while you study. If you live in Dhaka,
                you may also ask about our{" "}
                <Link href="/japanese-language-course/" className="text-[#A71728] font-bold underline">
                  non-residential or online course
                </Link>
                .
              </p>
            </Section>

            <Section id="how-to-join" title="How to Join">
              <Steps
                items={[
                  { text: "Contact KTTI and tell us your goal: SSW or student visa." },
                  { text: "Visit our facility with your family, or ask for photos and a video." },
                  { text: "Join the 15-day basic course." },
                  { text: "Take the exam." },
                  { text: "If you pass, join the 6-month course and pay the 1st installment." },
                  { text: "Pay the 2nd installment in the second month." },
                ]}
              />
            </Section>

            <Section id="what-to-bring" title="What to Bring">
              <CheckList
                items={[
                  { text: "NID or passport copy and passport-size photos" },
                  { text: "Clothes, towel and personal items" },
                  { text: "Notebook and pens" },
                  { text: "Phone or laptop for study" },
                  { text: "Your regular medicine, if any" },
                ]}
              />
            </Section>

            <Section id="why-ktti" title="Why Choose KTTI?">
              <CheckList
                items={[
                  { text: "Bangladeshi and Japanese teachers" },
                  { text: "A Bangladesh-Japan joint company behind the institute" },
                  { text: "Trial first, full course later" },
                  { text: "Language, mock tests, interview practice and file support in one place" },
                  { text: "Honest information and no false promises" },
                ]}
              />
            </Section>

            <ContactCard title="Start With the 15-Day Course">
              Contact KTTI for the next batch date of our Japanese language boarding course.
            </ContactCard>

            <Section id="faq" title="Frequently Asked Questions">
              <FaqList faqs={RESIDENTIAL_FAQS} />
            </Section>
          </article>
        </div>
      </div>
    </div>
  );
}
