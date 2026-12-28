import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Answer, CheckList, ContentsNav, FaqList, Section, Steps, SubHeading } from "@/components/CourseArticle";

const PHONE_DISPLAY = "+880 1617-047247";
const PHONE_HREF = "tel:+8801617047247";
const ADDRESS =
  "House 26/10, Level 8 & 9, Plot 13 & 15, Block-B, Zahurul Islam City, Main Road, Aftabnagar, Dhaka-1212";

const TOC = [
  { id: "what-is", title: "What Is a Weekly Mock Test?" },
  { id: "why-important", title: "Why It Is Important" },
  { id: "how-it-works", title: "How It Works" },
  { id: "progress", title: "Check Your Progress" },
  { id: "jlpt-help", title: "Help with JLPT Preparation" },
  { id: "online", title: "Online Weekly Mock Test" },
  { id: "jlpt-n5", title: "JLPT N5 Mock Test" },
  { id: "jlpt-n4", title: "JLPT N4 Mock Test" },
  { id: "jft-a1", title: "JFT Basic A1 Mock Test" },
  { id: "jft-a2", title: "JFT Basic A2 Mock Test" },
  { id: "jft-basic", title: "JFT Basic in Bangladesh" },
  { id: "jlpt-vs-jft", title: "JLPT vs JFT" },
  { id: "jobs-study", title: "Jobs, SSW and Study in Japan" },
  { id: "study-tips", title: "Simple Study Tips" },
  { id: "why-ktti", title: "Why Learn at KTTI?" },
  { id: "faq", title: "FAQ" },
];

/** Shared with the FAQPage structured data in the route's page.tsx. */
export const WEEKLY_MOCK_FAQS = [
  {
    q: "What is a weekly mock test?",
    a: "It is a short practice test taken every week on the lessons taught in that week.",
  },
  {
    q: "Who can join the weekly mock test at KTTI?",
    a: "Students of our Japanese language classes for JLPT N5, JLPT N4, JFT A1 and JFT A2.",
  },
  {
    q: "Is there a free JLPT mock test?",
    a: "Some free practice material is available online. But our weekly mock test is matched to your class lessons and comes with teacher feedback. Please contact us to learn how to join.",
  },
  {
    q: "Can I see my progress?",
    a: "Yes. After each test, you can see your progress report.",
  },
  {
    q: "How many questions in JLPT N5 and JLPT N4?",
    a: "The number can change a little each time. Please check the official sample questions.",
  },
  {
    q: "Which mock test should I take first?",
    a: "Beginners can start with the JLPT N5 mock test or the JFT Basic A1 mock test. After that, move to the JLPT N4 mock test or the JFT Basic A2 mock test.",
  },
];

const COMPARISON = [
  ["What it checks", "Japanese skills from N5 to N1", "Basic Japanese for daily life and work"],
  ["Test style", "Fixed test dates", "Computer-based test"],
  ["Level result", "N5, N4, N3, N2, N1", "A2 level pass mark"],
  ["Best for", "Study and work goals", "Many work goals such as SSW"],
];

export default function WeeklyMockTestContent() {
  return (
    <div lang="en" className="bg-[#FAF7F5] min-h-screen">
      {/* Hero */}
      <div className="relative text-white pt-40 pb-28 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2000&auto=format&fit=crop"
            alt="Student writing notes while preparing for a test"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-8 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[1.1] drop-shadow-xl">
            Weekly Mock Test{" "}
            <span className="text-white/90 block mt-2">for Japanese Language Students in Bangladesh</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium text-white/95 leading-relaxed max-w-3xl drop-shadow-md mx-auto lg:mx-0">
            Do you want to know how well you are learning Japanese? The weekly mock test at Kawaii Group can help you.
          </p>
          <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-sm font-medium border-t border-white/30 pt-8">
            {[
              { label: "JLPT N5", href: "#jlpt-n5" },
              { label: "JLPT N4", href: "#jlpt-n4" },
              { label: "JFT Basic A1", href: "#jft-a1" },
              { label: "JFT Basic A2", href: "#jft-a2" },
            ].map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="block bg-black/30 hover:bg-[#A71728] backdrop-blur-md px-4 py-2 rounded-full transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Sidebar */}
          <ContentsNav items={TOC} />

          {/* Main content */}
          <article className="w-full lg:w-3/4 min-w-0 space-y-20 order-1 lg:order-2">
            <div className="text-lg text-neutral-700 leading-relaxed space-y-5">
              <p className="text-xl leading-relaxed">
                Our Japanese language weekly mock test is made for students of KTTI, the Kawaii Tredmig Training
                Institute, in Bangladesh.
              </p>
              <p>
                Every week, our teachers teach new lessons in class. At the end of the week, you take a test on those
                same lessons. After the test, you see your result and your own progress report.
              </p>
              <p>
                This page explains how our weekly mock test Japanese language course system works. You can take a JLPT
                N5 mock test, a JLPT N4 mock test, a JFT Basic A2 mock test or a JFT A2 mock test with us. We also have
                JFT Basic A1 tests for beginners.
              </p>
            </div>

            <Section id="what-is" title="What Is a Weekly Mock Test?">
              <p>
                A weekly mock test is a short practice exam that you take every week. It checks the lessons you learned
                in that week. It is like a small version of the real exam.
              </p>
              <p>
                At Kawaii Group, every Japanese language weekly mock test is a teacher prepared mock test. Our teachers
                make the questions from the topics they teach in class. This is a weekly test based on class lessons, so
                you only practise what you have really studied.
              </p>
              <p>
                This is a simple weekly assessment language course method. It keeps you active, and it keeps your
                learning on track. Each test is also a Japanese language skill assessment. Think of it as a small
                language proficiency mock exam that you take every week.
              </p>
            </Section>

            <Section id="why-important" title="Why Weekly Mock Test Is Important for Japanese Language">
              <p>Why weekly mock test is important for Japanese language? Here are the main reasons:</p>
              <CheckList
                items={[
                  {
                    lead: "You find weak points early.",
                    text: "You know what to fix before it becomes a big problem.",
                  },
                  {
                    lead: "You remember more.",
                    text: "Regular tests help you keep vocabulary, grammar and kanji in your mind.",
                  },
                  {
                    lead: "You get used to the exam.",
                    text: "You learn the style and the time limit of the real test.",
                  },
                  { lead: "You build confidence.", text: "Small wins every week make you stronger." },
                  { lead: "You see your progress.", text: "You can compare this week with last week." },
                ]}
              />
              <p>
                Short and regular tests work better than one big test at the end. This is why a weekly mock test is a
                smart habit for every Japanese learner.
              </p>
            </Section>

            <Section id="how-it-works" title="How Our Weekly Mock Test Japanese Language Course Works">
              <p>Our weekly mock test Japanese language course plan has four easy steps.</p>
              <Steps
                items={[
                  { lead: "Learn in class.", text: "Your teacher teaches the lessons of the week." },
                  {
                    lead: "Take the test.",
                    text: "The teacher prepares the weekly mock test from what was taught.",
                  },
                  { lead: "Get your result.", text: "You get your mock test result and feedback." },
                  {
                    lead: "Check your progress.",
                    text: "You open your progress report and see what to improve.",
                  },
                ]}
              />
              <p>
                At KTTI, we have experienced Japanese teachers. This expert Japanese teacher mock test is built from the
                exact topics that were taught that week. So the test is fair, clear and useful.
              </p>
            </Section>

            <Section id="progress" title="How to Check Progress in Japanese Language Learning">
              <p>
                How to check progress in Japanese language learning? Many students do not know how well they are doing.
                With us, it is easy.
              </p>
              <p>
                After each weekly mock test, you can see your Japanese language student progress report. Your mock test
                progress report shows your score, your strong areas and the areas that need more practice. It is student
                performance tracking Japanese language learners can understand and use by themselves.
              </p>
              <p>
                You also get mock test result and feedback from your teacher. This helps you plan your next week of
                study.
              </p>
            </Section>

            <Section id="jlpt-help" title="How Does Weekly Mock Test Help JLPT Preparation?">
              <p>
                How does weekly mock test help JLPT preparation? Each week, you practise vocabulary, grammar, reading
                and listening. Over time, these small steps build the skills you need for the real exam.
              </p>
              <p>
                You also learn how to use your time well. This makes your Japanese language test preparation stronger.
                It can help you improve JLPT score step by step.
              </p>
            </Section>

            <Section id="online" title="Online Weekly Mock Test Japanese for Bangladesh Students">
              <p>
                Our online weekly mock test Japanese option makes practice easy. You can take the online weekly mock
                test Japanese from our website, at a place that is comfortable for you.
              </p>
              <p>
                Looking for a Japanese mock test online Bangladesh students can trust? KTTI is here to help. Our
                Japanese mock test online Bangladesh service is made for learners who want regular practice with real
                teacher support.
              </p>
              <Answer q="Where can I take Japanese mock test in Bangladesh?">
                You can take it with Kawaii Group KTTI. Our Japanese language mock test is part of your course, so you
                do not need to look for random tests on the internet.
              </Answer>
              <p>
                The Japanese language test online and the Japanese language practice test on this page follow your class
                lessons. Some students search for &quot;japanese vasha mock test&quot; (
                <span lang="bn">জাপানি ভাষা মক টেস্ট</span>). It means the same thing: a Japanese language mock test.
              </p>
              <p>
                When you take a Japanese mock test online Bangladesh learners can use, you save time. You can practise
                at home, then see your result and progress report.
              </p>
            </Section>

            <Section id="jlpt-n5" title="JLPT N5 Mock Test in Bangladesh">
              <p>
                Our JLPT N5 mock test is for beginners. JLPT N5 is the first and easiest level of the Japanese-Language
                Proficiency Test. We offer the JLPT N5 mock test Bangladesh students need, every week.
              </p>
              <p>
                The JLPT N5 weekly mock test follows your class lessons. You can also take our JLPT N5 online mock test
                as part of the online weekly mock test Japanese system.
              </p>
              <Answer q="What is JLPT N5?">
                It tests basic Japanese: simple words, basic grammar, easy reading and short listening.
              </Answer>

              <SubHeading>What Is Inside Our JLPT N5 Practice Test?</SubHeading>
              <p>Our JLPT N5 practice test has these parts:</p>
              <CheckList
                items={[
                  { lead: "JLPT N5 vocabulary test:", text: "common words for daily life." },
                  { lead: "JLPT N5 grammar test:", text: "basic sentence patterns." },
                  { lead: "JLPT N5 kanji test:", text: "easy and common kanji." },
                  { lead: "JLPT N5 reading practice:", text: "short and simple texts." },
                  { lead: "JLPT N5 listening practice:", text: "short talks and questions." },
                ]}
              />
              <p>
                Some students call this a JLPT N5 model test. After each test, you get a JLPT N5 mock test with answers
                and feedback, so you can learn from your mistakes. You also get a JLPT N5 progress report.
              </p>

              <SubHeading>JLPT N5 Exam Format, Question Pattern and Passing Marks</SubHeading>
              <p>
                The JLPT N5 exam format has three main parts: vocabulary, grammar with reading, and listening. The JLPT
                N5 question pattern is mostly multiple choice. The number of questions can change a little, so please
                check the official sample questions.
              </p>
              <Answer q="JLPT N5 passing marks:">
                the total score is 180, and the pass mark is 80. You also need to reach a minimum score in each section.
                Rules can change, so always check the official JLPT website before your exam.
              </Answer>

              <SubHeading>JLPT N5 Exam Preparation Bangladesh Students Can Follow</SubHeading>
              <Answer q="How to prepare for JLPT N5?">
                Learn hiragana and katakana first. Then study basic words, grammar and kanji. Practise listening every
                day. Take the JLPT N5 mock test every week and check your progress report.
              </Answer>
              <Answer q="How long does it take to learn JLPT N5?">
                It depends on your study time and your class schedule. With regular classes and weekly practice, many
                learners prepare in a few months.
              </Answer>
              <Answer q="How to pass JLPT N5 in first attempt?">
                Study every week, do not skip the weekly mock test, fix your weak areas and practise listening often.
                Our JLPT N5 exam preparation Bangladesh program is built on this method, and you can join our JLPT N5
                course Bangladesh students trust.
              </Answer>
              <p>
                Many students search for JLPT N5 mock test Bangla (<span lang="bn">জেএলপিটি এন৫ মক টেস্ট</span>). You
                can join our class and take the same JLPT N5 mock test with teacher support.
              </p>
            </Section>

            <Section id="jlpt-n4" title="JLPT N4 Mock Test in Bangladesh">
              <p>
                After N5, many students move to N4. Our JLPT N4 mock test checks your basic Japanese at a higher level.
                We offer the JLPT N4 mock test Bangladesh learners need, with a JLPT N4 weekly mock test that matches
                your classes.
              </p>
              <Answer q="What is JLPT N4?">
                It tests basic Japanese with more words, more grammar and longer reading and listening than N5.
              </Answer>

              <SubHeading>JLPT N4 Practice Test and Online Mock Test</SubHeading>
              <p>Our JLPT N4 practice test and JLPT N4 online mock test cover:</p>
              <CheckList
                items={[
                  { text: "JLPT N4 vocabulary test" },
                  { text: "JLPT N4 grammar test" },
                  { text: "JLPT N4 reading practice" },
                  { text: "JLPT N4 listening practice" },
                ]}
              />
              <p>
                Some students call it a JLPT N4 model test. You also get a JLPT N4 mock test with answers, so you can
                see your mistakes and learn from them. This is part of our online weekly mock test Japanese plan.
              </p>

              <SubHeading>JLPT N4 Exam Format, Question Pattern and Passing Marks</SubHeading>
              <p>
                The JLPT N4 exam format is like N5: vocabulary, grammar with reading, and listening. The JLPT N4
                question pattern is mostly multiple choice, but the texts are longer.
              </p>
              <Answer q="JLPT N4 passing marks:">
                the total score is 180 and the pass mark is 90. You also need a minimum score in each section. Please
                check the official JLPT website for the latest rules.
              </Answer>

              <SubHeading>JLPT N4 Exam Preparation Bangladesh Students Need</SubHeading>
              <Answer q="How to prepare for JLPT N4?">
                Review N5 first. Then learn new grammar, new kanji and more vocabulary. Practise reading and listening
                every week. Take the JLPT N4 mock test every week and use the feedback.
              </Answer>
              <p>
                Our JLPT N4 exam preparation Bangladesh program and JLPT N4 course Bangladesh classes follow this plan.
                Students who search for JLPT N4 mock test Bangla can also join and practise with us.
              </p>
            </Section>

            <Section id="jft-a1" title="JFT Basic A1 Mock Test">
              <p>
                JFT Basic is a test by the Japan Foundation. It checks basic Japanese for daily life and work in Japan.
                JFT Basic A1 is the starting step for new learners.
              </p>
              <p>
                Our JFT Basic A1 mock test, also called the JFT A1 mock test, helps you build a strong base. We offer a
                JFT A1 mock test Bangladesh learners can take every week. The JFT A1 weekly mock test follows your class
                lessons.
              </p>
              <p>
                The JFT A1 practice test and the JFT Basic A1 online test are part of our JFT A1 course Bangladesh
                students can join. Our JFT Basic A1 exam preparation helps you move to A2 with confidence.
              </p>
              <Answer q="JFT A1 exam format and question pattern:">
                JFT Basic is a computer-based test. The JFT A1 exam format and JFT A1 question pattern focus on script
                and vocabulary, conversation and expression, listening and reading.
              </Answer>
              <Answer q="JFT A1 passing score:">
                The official JFT Basic score is out of 250, and the usual pass mark is 200, which shows A2 level. Use A1
                practice to reach this goal. Please check the official website for the latest rules.
              </Answer>
            </Section>

            <Section id="jft-a2" title="JFT Basic A2 Mock Test and JFT A2 Mock Test">
              <p>
                The JFT Basic A2 mock test is for students who are ready for the next step. The JFT A2 mock test checks
                if you can understand and use simple Japanese for daily life and work.
              </p>
              <p>
                We offer a JFT A2 mock test Bangladesh students can take with our teachers. The JFT A2 weekly mock test
                follows your lessons. You can also use the JFT Basic A2 online test, which is part of our online weekly
                mock test Japanese plan.
              </p>
              <p>
                The JFT A2 practice test and the JFT Basic A2 mock test help you get used to the style of the real exam.
                Our JFT Basic A2 exam preparation and JFT A2 course Bangladesh classes are made for this goal.
              </p>

              <SubHeading>JFT A2 Exam Format, Question Pattern and Passing Score</SubHeading>
              <p>
                The JFT A2 exam format has four parts: script and vocabulary, conversation and expression, listening and
                reading. The JFT A2 question pattern is multiple choice. The JFT A2 passing score is 200 out of 250.
                Check the official website for the latest rules.
              </p>
            </Section>

            <Section id="jft-basic" title="JFT Basic Mock Test, Practice and Exam in Bangladesh">
              <p>
                Our JFT Basic mock test and JFT Basic mock test Bangladesh service help you practise the whole exam
                style. You can also use a JFT Basic practice test online with our weekly plan. If you want to know about
                the JFT Basic exam Bangladesh students can take, ask our team.
              </p>
              <Answer q="What is JFT Basic?">It is a basic Japanese test for daily life and work.</Answer>
              <Answer q="How many questions in JFT Basic?">
                The number and time can change, so check the official guide.
              </Answer>
              <Answer q="How to prepare for JFT Basic?">
                Learn daily words, listen to simple Japanese, and take the JFT Basic A2 mock test every week.
              </Answer>
              <Answer q="How to pass JFT Basic exam?">Study regularly and use your weekly feedback.</Answer>
            </Section>

            <Section id="jlpt-vs-jft" title="JLPT vs JFT: What Is the Difference?">
              <p>
                What is the difference between JLPT and JFT? Both are Japanese tests, but they have different goals.
              </p>
              <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-neutral-100">
                <table className="w-full min-w-[520px] text-left text-base border-collapse">
                  <thead>
                    <tr className="bg-[#A71728] text-white">
                      <td className="p-5" />
                      <th scope="col" className="p-5 font-bold">JLPT</th>
                      <th scope="col" className="p-5 font-bold">JFT Basic</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {COMPARISON.map(([label, jlpt, jft]) => (
                      <tr key={label}>
                        <th scope="row" className="p-5 font-bold text-neutral-900">{label}</th>
                        <td className="p-5">{jlpt}</td>
                        <td className="p-5">{jft}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>Please check the official websites for the latest dates and rules.</p>
              <Answer q="What is the difference between JFT A1 and A2?">
                A1 is for complete beginners. A2 is a little higher, and you can handle simple daily talk and reading.
              </Answer>
              <Answer q="JFT or JLPT: which is better for Bangladeshi students?">
                It depends on your goal. Some work paths accept JFT Basic, and some accept JLPT N4. Some study paths
                prefer JLPT. Always check the exact rule for your plan.
              </Answer>
            </Section>

            <Section id="jobs-study" title="Japanese Language for Jobs, SSW and Study in Japan">
              <p>
                Many students want Japan jobs from Bangladesh, and Japanese language is the first step. Japanese
                language for SSW Bangladesh students often means JFT Basic or JLPT N4. The Japan study visa Japanese
                language requirement is different for each school and each course. Please always check the latest
                official rules.
              </p>
              <Answer q="Where to take JLPT exam in Bangladesh?">
                Please check the official JLPT website and your local exam center. The JLPT exam Bangladesh dates change
                by year, so please confirm the JLPT exam date Bangladesh from the official source.
              </Answer>
            </Section>

            <Section id="study-tips" title="Practice Every Day: Simple Study Tips">
              <p>A weekly mock test works best with daily practice. Here are easy ways to prepare:</p>
              <CheckList
                items={[
                  { text: "Do a Japanese vocabulary quiz every day." },
                  { text: "Do Japanese grammar practice with short sentences." },
                  { text: "Do Japanese listening practice for 15 minutes." },
                  { text: "Do Japanese kanji practice a few characters a day." },
                  { text: "Do Japanese reading comprehension practice with short texts." },
                  { text: "Take a hiragana katakana test to check the basics." },
                ]}
              />
              <p>
                These habits support your Japanese exam preparation Bangladesh goals and your Japanese language test
                preparation.
              </p>
            </Section>

            <Section id="why-ktti" title="Why Learn Japanese at KTTI, Kawaii Group?">
              <p>
                Kawaii Group is a company in Bangladesh. KTTI, also called Kawaii Training Institute or Kawaii Tredmig
                Training Institute, runs{" "}
                <Link href="/courses/japanese-language-courses/" className="text-[#A71728] font-bold underline">
                  Japanese language courses
                </Link>{" "}
                for JLPT N5, JLPT N4, JFT A1 and JFT A2.
              </p>
              <p>
                Many students look for the best Japanese language institute in Bangladesh. At KTTI, we focus on clear
                teaching, regular tests and honest feedback.
              </p>
              <Answer q="Is Kawaii Group a good Japanese language institute?">
                We believe good learning comes from experienced teachers, a clear plan and a weekly mock test that shows
                your real progress.
              </Answer>
              <SubHeading>What You Get at KTTI Bangladesh</SubHeading>
              <CheckList
                items={[
                  { text: "A Japanese language course Bangladesh students can follow." },
                  { text: "A Japanese language course in Dhaka with trained teachers." },
                  { text: "A Japanese language training center Dhaka learners can visit." },
                  { text: "Weekly tests made by teachers." },
                  { text: "A clear Japanese language student progress report." },
                  { text: "KTTI JLPT and KTTI JFT preparation in one place." },
                ]}
              />
              <p>
                With the Kawaii Group Japanese language course, you do not study alone. Our KTTI Japanese language
                course gives you classes, a weekly mock test and feedback. Whether you want to learn Japanese in
                Bangladesh or search for a Japani vasha course Bangladesh option, we are ready to help. Kawaii Group
                Bangladesh wants to see you succeed.
              </p>
            </Section>

            <Section id="faq" title="Frequently Asked Questions">
              <FaqList faqs={WEEKLY_MOCK_FAQS} />
            </Section>

            {/* Closing call to action */}
            <section id="join" className="scroll-mt-32 bg-[#A71728] text-white rounded-3xl p-8 sm:p-12 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black uppercase leading-tight">
                Join the Weekly Mock Test at KTTI Today
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-white/95">
                <p>
                  Take the next step in your Japanese journey. Join the Japanese language weekly mock test at Kawaii
                  Group KTTI. Practise every week with our weekly mock test Japanese language course plan. Take the JLPT
                  N5 mock test, the JLPT N4 mock test, the JFT Basic A2 mock test or the JFT A2 mock test and see your
                  progress grow.
                </p>
                <p>
                  If you want a Japanese mock test online Bangladesh learners can trust, or an online weekly mock test
                  Japanese with real teacher support, contact KTTI today.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-[#A71728] rounded-full font-bold hover:bg-neutral-100 transition-colors"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call us: {PHONE_DISPLAY}
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-white/60 rounded-full font-bold hover:bg-white/10 transition-colors"
                >
                  Contact KTTI
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </div>
              <address className="not-italic flex items-start gap-3 border-t border-white/30 pt-6">
                <MapPin className="w-5 h-5 shrink-0 mt-1" aria-hidden="true" />
                {ADDRESS}
              </address>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
