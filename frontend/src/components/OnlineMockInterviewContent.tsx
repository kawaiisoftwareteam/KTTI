import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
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
  { id: "what-is", title: "What Is a Japanese Mock Interview?" },
  { id: "why-important", title: "Why It Is Important" },
  { id: "how-it-works", title: "How It Works" },
  { id: "what-is-different", title: "What Makes Us Different" },
  { id: "who-can-join", title: "Who Can Join?" },
  { id: "pathways", title: "Preparation for Each Pathway" },
  { id: "anxiety", title: "Beat Interview Anxiety" },
  { id: "common-mistakes", title: "Common Mistakes" },
  { id: "common-questions", title: "Common Interview Questions" },
  { id: "japanese-level", title: "Which Japanese Level?" },
  { id: "language-course", title: "Japanese Language Course" },
  { id: "coaching", title: "Interview Coaching" },
  { id: "booking", title: "Pricing, Demo and Booking" },
  { id: "about-ktti", title: "About KTTI and Kawaii Group" },
  { id: "faq", title: "FAQ" },
];

const INTERVIEW_QUESTIONS = [
  ["Jikoshoukai o onegaishimasu.", "Please introduce yourself."],
  ["Shibou douki o oshiete kudasai.", "Please tell us your reason for applying."],
  ["Naze Nihon ni ikitai desu ka?", "Why do you want to go to Japan?"],
  ["Nihongo wa dono kurai benkyou shimashita ka?", "How long have you studied Japanese?"],
  ["Shourai no yume wa nan desu ka?", "What is your dream for the future?"],
  ["Shitsumon wa arimasu ka?", "Do you have any questions?"],
];

/** Shared with the FAQPage structured data in the route's page.tsx. */
export const ONLINE_MOCK_FAQS: Faq[] = [
  {
    q: "Best place in Bangladesh to practice Japanese interview online?",
    a: "Choose a provider that offers live Japanese interviewers, expert teachers and written feedback. KTTI offers all three, so you practise in real conditions and improve after every session. Your practice happens from home, which saves travel time and cost.",
  },
  {
    q: "Japanese mock interview with real Japanese interviewer Bangladesh: is it available?",
    a: "Yes. At KTTI your interviewer connects live from Japan and asks questions the way a real interviewer would. You answer in Japanese, receive feedback and repeat until you feel confident.",
  },
  {
    q: "Does KTTI offer Japanese mock interview?",
    a: "Yes. Sessions run online, are guided by experienced teachers and include feedback and scoring. Learners from our N5 and N4 courses usually join first, and other learners can ask our team about registration.",
  },
  {
    q: "Who conducts the mock interview at KTTI?",
    a: "Native Japanese interviewers connect directly from Japan. KTTI's Japanese teachers prepare you before the session and help you review the feedback afterwards.",
  },
  {
    q: "Where can I practice a Japanese mock interview in Bangladesh?",
    a: "You can join KTTI online from any district of Bangladesh. You only need a phone or computer, a stable internet connection and a quiet place to speak.",
  },
  {
    q: "Which institute in Bangladesh offers N5 N4 course with mock interview?",
    a: "KTTI, run by Kawaii Group, teaches N5 and N4 Japanese and adds live practice interviews with interviewers from Japan, so language learning and interview training stay in one place.",
  },
  {
    q: "Which Japanese mock interview service in Bangladesh is trusted?",
    a: "Trust comes from real interviewers, qualified teachers and visible student progress. Ask any provider to show all three, and ask KTTI for a demo to judge the quality yourself.",
  },
  {
    q: "Is there a Japanese mock interview with feedback in Bangladesh?",
    a: "Yes. After each KTTI session you receive a score and notes on pronunciation, manners, answer content and confidence, so you always know your next step.",
  },
  {
    q: "Is online mock interview effective for Japan visa?",
    a: "Yes. Many real interviews, including a Japan visa interview, are also held online, so practising on video builds the right habits and removes screen anxiety. You learn to look at the camera, speak clearly and stay calm.",
  },
  {
    q: "How long does a mock interview take?",
    a: "Session length depends on your package and level. Ask our team to confirm the current duration when you register.",
  },
  {
    q: "How to prepare for a Japanese interview from Bangladesh?",
    a: "Study basic Japanese, write your self-introduction, learn polite expressions and join live mock sessions. After every session, review your feedback and fix one weakness at a time.",
  },
  {
    q: "Step by step Japanese interview preparation for Bangladeshi students",
    a: "First, learn N5 and N4 basics. Second, build your self-introduction. Third, practise common questions. Fourth, join mock sessions. Fifth, fix your mistakes and repeat until your answers feel natural.",
  },
  {
    q: "How can a Bangladeshi student prepare for a Japanese language school interview?",
    a: "Prepare your study plan, finances and future goals in simple Japanese. Then rehearse with a live interviewer so the real conversation feels familiar. Japan student visa interview preparation should be part of that plan.",
  },
  {
    q: "How to introduce yourself in a Japanese interview?",
    a: "Greet politely, say your name, age and hometown, mention your study, add one personal strength and finish with a polite closing. Keep sentences short and speak slowly.",
  },
  {
    q: "What questions are asked in a Japanese language school interview?",
    a: "Expect questions about your reason for studying in Japan, your plan after graduation, your Japanese study and how you will pay for your stay.",
  },
  {
    q: "What questions are asked in an SSW interview in Japan?",
    a: "Interviewers often ask about your work experience, skills, health, safety awareness and reason for choosing Japan. A Japanese mock interview for SSW specified skilled worker candidates helps you answer these calmly.",
  },
  {
    q: "How to overcome fear in a Japanese interview?",
    a: "Practise out loud, join repeated mock sessions and breathe slowly before you answer. Fear shrinks every time you complete a session successfully.",
  },
  {
    q: "How much Japanese is needed for a Japan interview?",
    a: "It depends on the visa and employer. Many pathways expect basic ability around N5 or N4, so confirm your requirement first and plan your study around it.",
  },
  {
    q: "Can N5 students give a Japanese interview?",
    a: "Yes, if they prepare simple answers. A clear introduction and short, polite sentences are a good start, and our teachers can build your answers with you.",
  },
  {
    q: "Is N4 enough for Japan job interview?",
    a: "N4 is a strong base for many entry-level roles, but the final requirement depends on the employer and the visa category. Always confirm before you apply.",
  },
  {
    q: "Japanese interview e ki ki prosno kora hoy?",
    a: "Mostly your introduction, reason for applying, study, family, future plan and simple daily-life questions.",
  },
  {
    q: "Japanese interview kivabe prepare nibo?",
    a: "Start with a clear self-introduction, then practise with a mock interviewer and fix mistakes one by one.",
  },
  {
    q: "Japanese mock interview ki ar keno dorkar?",
    a: "It is a practice interview that removes fear, so your real interview goes smoothly.",
  },
  {
    q: "Japan interview er jonno koto level Japanese lage?",
    a: "Many cases need N5 or N4 level, but always check your own visa and employer requirement.",
  },
];

export default function OnlineMockInterviewContent() {
  return (
    <div lang="en" className="bg-[#FAF7F5] min-h-screen">
      {/* Hero */}
      <div className="relative text-white pt-40 pb-28 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2000&auto=format&fit=crop"
            alt="Person using a laptop for an online session"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-8 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[1.1] drop-shadow-xl">
            Online Mock Interview:{" "}
            <span className="text-white/90 block mt-2">Japanese Mock Interview for Bangladeshi Students</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium text-white/95 leading-relaxed max-w-3xl drop-shadow-md mx-auto lg:mx-0">
            Feeling nervous about your Japan interview? Our online mock interview puts you in front of real interviewers
            who join live from Japan.
          </p>
          <div className="flex justify-center lg:justify-start">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 px-7 py-4 bg-[#A71728] hover:bg-[#86101E] rounded-full font-bold transition-colors"
            >
              Book your session
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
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
                You practise, receive honest feedback and walk into the real interview calm, confident and ready.
              </p>
              <p>
                This service comes from KTTI (Kawaii Tredmig Training Institute), the training institute of Kawaii
                Group. At KTTI, expert teachers run Japanese language courses for N5 and N4 learners. Our mock interview
                programme is the next step, because every Japan interview Bangladesh students attend starts with the
                same challenge: nerves.
              </p>
              <p>
                Whether you need Japanese interview preparation for a job, a language school or a visa, this page shows
                the full path. Our online Japanese mock interview in Bangladesh is built for beginners and job seekers
                alike, and this online Japanese mock interview in Bangladesh runs entirely from your own home.
              </p>
            </div>

            <Section id="what-is" title="What Is a Japanese Mock Interview?">
              <p>
                A Japanese mock interview is a full practice interview that copies the real one: the same kind of
                questions, the same formal manners and the same pressure. An interviewer speaks with you in Japanese,
                listens to your answers, and then gives feedback and a score so you know exactly what to improve before
                the real day.
              </p>
            </Section>

            <Section id="why-important" title="Why Is Mock Interview Important for Japan?">
              <p>
                Because the interview is where many good students lose their chance. A learner may study Japanese for
                months, yet freeze in front of an unfamiliar interviewer. Nervousness makes the voice shake, the answers
                short and the memory blank, so the real interview goes badly even though the student knew the answers.
              </p>
              <p>
                A mock interview fixes this. After you have faced a Japanese interviewer several times, the real day no
                longer feels new. Fear goes down, answers become natural and confidence grows with every session. Good
                Japanese interview practice turns fear into habit. For a serious Japan job interview, that calm is often
                the difference between selection and rejection.
              </p>
            </Section>

            <Section id="how-it-works" title="How Our Online Mock Interview Works">
              <Steps
                items={[
                  {
                    lead: "Join KTTI.",
                    text: "Most students come from our Japanese language classes, and outside learners are welcome too.",
                  },
                  {
                    lead: "Prepare the basics.",
                    text: "Your teacher helps you build your self-introduction, your reason for applying and your everyday answers.",
                  },
                  {
                    lead: "Meet your interviewer.",
                    text: "The session is held on video, and the interviewer connects directly from Japan.",
                  },
                  {
                    lead: "Receive feedback.",
                    text: "You get a score and clear notes on pronunciation, manners, content and confidence.",
                  },
                  {
                    lead: "Repeat until you feel ready.",
                    text: "Every session lowers your fear and sharpens your answers.",
                  },
                ]}
              />
              <p>
                Think of it as a mock interview Japan employers and schools would recognise. Our mock interview
                Bangladesh programme is built around that standard.
              </p>
            </Section>

            <Section id="what-is-different" title="What Makes Our Sessions Different">
              <CheckList
                items={[
                  {
                    lead: "Live mock interview with Japan based interviewer:",
                    text: "every session happens in real time, with no pre-recorded videos.",
                  },
                  {
                    lead: "Japanese mock interview with Japanese interviewer:",
                    text: "you speak with a native Japanese interviewer, the kind of person who may interview you for real.",
                  },
                  {
                    lead: "Interview feedback and scoring:",
                    text: "you can see your progress session by session.",
                  },
                  {
                    lead: "Japanese speaking practice:",
                    text: "you get used to answering out loud at natural speed.",
                  },
                  {
                    lead: "Japanese pronunciation practice:",
                    text: "sounds that can confuse a listener are corrected early.",
                  },
                  {
                    lead: "KTTI mock interview:",
                    text: "a structured session with a clear start, a real interview flow and a feedback review.",
                  },
                  {
                    lead: "Interview practice online:",
                    text: "all you need is a phone or laptop, stable internet and a quiet room. A mock interview Bangladesh learners can join from any district saves travel time and cost.",
                  },
                ]}
              />
            </Section>

            <Section id="who-can-join" title="Who Can Join?">
              <p>
                We offer Japanese interview practice online for Bangladeshi students and job seekers at every stage of
                the Japan journey. Choose the path that matches your goal:
              </p>
              <CheckList
                items={[
                  {
                    lead: "Japanese mock interview for language school student visa:",
                    text: "for learners applying to a Japanese language school.",
                  },
                  {
                    lead: "Japan student visa interview preparation:",
                    text: "questions about your study plan, finances and future goals, practised calmly.",
                  },
                  {
                    lead: "Japanese mock interview for SSW specified skilled worker:",
                    text: "for candidates aiming at the Specified Skilled Worker Japan visa, where the Japanese language interview is a key step.",
                  },
                  {
                    lead: "Japanese mock interview for caregiver kaigo job:",
                    text: "for people who want to work in Japan's care sector.",
                  },
                  {
                    lead: "Japanese mock interview for technical intern TITP:",
                    text: "practice for the Technical Intern Training Program.",
                  },
                  {
                    lead: "Japan work visa interview Bangladesh candidates need:",
                    text: "the same method, adapted to workplace questions.",
                  },
                  {
                    lead: "Mock interview for Japan job from Bangladesh:",
                    text: "practice for company interviews, from simple introductions to workplace questions.",
                  },
                ]}
              />
              <p>
                Not sure which group you belong to? Our teachers will guide you before your first session and plan your
                Japanese interview preparation with you.
              </p>
            </Section>

            <Section id="pathways" title="Preparation for Each Pathway">
              <SubHeading>Language school route</SubHeading>
              <p>
                Japan language school interview preparation Bangladesh learners need includes your nihongo gakkou
                interview answers, your study plan and your certificate of eligibility COE story. Japan visa interview
                questions are usually simple, but a nervous answer can still cost you, so we prepare that too. Our Japan
                student visa interview preparation also covers polite manners and clear, short answers.
              </p>
              <SubHeading>SSW route</SubHeading>
              <p>
                Our SSW interview preparation Bangladesh programme covers skills, safety and workplace manners, and our
                Japanese mock interview for SSW specified skilled worker sessions let you rehearse the real Japanese
                language interview. Tokutei Ginou interview Bangladesh candidates (Tokutei Ginou is the Japanese name of
                the SSW visa) practise the same flow.
              </p>
              <SubHeading>Care and caregiver route</SubHeading>
              <p>Caregiver Japan interview Bangladesh applicants practise kind, clear and polite answers.</p>
              <SubHeading>Technical intern route</SubHeading>
              <p>
                The Technical Intern Training Program interview focuses on discipline, teamwork and willingness to
                learn.
              </p>
            </Section>

            <Section id="anxiety" title="Interview Anxiety Japan Bangladesh Students Feel, and How to Beat It">
              <p>
                Nervousness is normal. Almost every learner feels it before a Japan job interview. A Japan visa
                interview can feel intimidating, and a Japan interview Bangladesh candidates attend online is just as
                stressful as one in person. The problem starts when fear controls your answers. Here is how to overcome
                nervousness in Japanese interview situations, step by step:
              </p>
              <Steps
                items={[
                  {
                    text: "Make Japanese interview practice a regular habit and say your answers out loud, not only in your head.",
                  },
                  { text: "Sit through full mock sessions so the format feels familiar." },
                  { text: "Slow down. A calm, clear answer beats a fast, shaky one." },
                  { text: "Learn polite expressions so you never panic about manners." },
                  { text: "Review your feedback after every session and fix one thing at a time." },
                ]}
              />
              <p>
                These are our favourite Japanese interview fear remove tips Bangla speakers can use at home. For deeper
                Japanese interview confidence building, nothing works better than repeated sessions with a real
                interviewer.
              </p>
              <SubHeading>How to Be Confident in Japanese Interview Rooms</SubHeading>
              <p>
                Confidence is a skill, not a gift. It grows when you know your self-introduction by heart, when you
                understand the likely questions and when you have already survived the pressure once. That is exactly
                what our mock sessions give you.
              </p>
            </Section>

            <Section id="common-mistakes" title="Japan Interview Common Mistakes Bangladeshi Students Make">
              <p>
                A Japanese language interview tests manners as much as grammar. Keep these Japan interview tips in mind
                and avoid the most common errors:
              </p>
              <ul className="list-disc pl-6 space-y-3 marker:text-[#A71728]">
                <li>Memorising answers word for word and forgetting them under pressure.</li>
                <li>Speaking too quietly or too fast.</li>
                <li>Ignoring Japanese interview etiquette such as greeting, bowing and sitting posture.</li>
                <li>Mixing casual and polite speech instead of using basic Japanese keigo.</li>
                <li>Forgetting Japanese business manners, like thanking the interviewer at the end.</li>
                <li>Not understanding Japanese company culture, so answers sound unprepared.</li>
                <li>Skipping pronunciation checks, which causes misunderstanding.</li>
              </ul>
              <p>
                Each of these is easy to fix once you see it, and a mock session shows it clearly. Smart Japanese
                interview practice always includes a review of mistakes.
              </p>
            </Section>

            <Section id="common-questions" title="Common Japanese Interview Questions">
              <p>
                Most interviewers begin with simple questions. Learn these in Japanese and practise your own answers:
              </p>
              <ul className="bg-white rounded-2xl border border-neutral-100 shadow-sm divide-y divide-neutral-100">
                {INTERVIEW_QUESTIONS.map(([japanese, english]) => (
                  <li key={japanese} className="px-6 py-4">
                    <span lang="ja-Latn" className="block font-bold text-neutral-900">
                      {japanese}
                    </span>
                    <span className="text-base">{english}</span>
                  </li>
                ))}
              </ul>
              <p>
                Two ideas matter most. The first is jikoshoukai Japanese self introduction: name, age, hometown, study,
                and one personal strength. The second is shibou douki Japanese answers: a clear and honest reason for
                choosing Japan. In Japanese, the word for interview is mensetsu, and the person who interviews you is
                the mensetsukan.
              </p>
            </Section>

            <Section id="japanese-level" title="Which Level of Japanese Do I Need?">
              <p>
                Most beginners start with JLPT N5 and then move to JLPT N4. Many job pathways also use JFT-Basic or the
                NAT-TEST to check basic ability. Your exact requirement depends on your visa and employer, so always
                confirm it. Remember that a Japanese language interview is not an exam; it is a conversation. Many
                learners join us for a Japan job interview within months of finishing N4, and our teachers help you plan
                your exam and interview together.
              </p>
            </Section>

            <Section id="language-course" title="Japanese Language Course at KTTI">
              <p>
                Our{" "}
                <Link href="/courses/japanese-language-courses/" className="text-[#A71728] font-bold underline">
                  Japanese language course
                </Link>{" "}
                teaches the language and the skills around it. Learners get a strong base in reading, writing, listening
                and speaking, and then move to Japanese interview preparation with live practice.
              </p>
              <CheckList
                items={[
                  {
                    lead: "KTTI Japanese language course:",
                    text: "a structured programme taught by expert teachers.",
                  },
                  { lead: "KTTI N5 N4 course:", text: "from beginner to confident daily conversation." },
                  {
                    lead: "Japanese language training center Dhaka:",
                    text: "KTTI is built for learners who want practical Japanese.",
                  },
                  {
                    lead: "Japanese language course Dhaka N5 N4:",
                    text: "classes designed for Bangladeshi learners.",
                  },
                  { lead: "Japanese language course online Bangladesh:", text: "study from any district." },
                  {
                    lead: "Japanese language course for Japan job Bangladesh learners need:",
                    text: "job-focused vocabulary and manners.",
                  },
                  {
                    lead: "Online Japanese class Bangladesh with mock interview:",
                    text: "one combined path from first lesson to final practice.",
                  },
                  {
                    lead: "Japanese language teacher Bangladesh students trust:",
                    text: "teachers who understand how you learn.",
                  },
                ]}
              />
              <p>
                Many learners ask which is the best Japanese language institute in Bangladesh. If you are comparing
                options, think about three things: teacher quality, speaking practice and real interview training. KTTI
                combines all three in one place. Ask about our online Japanese mock interview in Bangladesh when you
                register, and our Japanese mock interview Dhaka sessions can also be joined from other cities.
              </p>
            </Section>

            <Section id="coaching" title="Interview Coaching and Training">
              <CheckList
                items={[
                  {
                    lead: "Japanese interview coaching Bangladesh learners can join:",
                    text: "personal guidance on your answers and delivery.",
                  },
                  {
                    lead: "Japanese interview training Dhaka students attend online:",
                    text: "structured sessions with a clear plan.",
                  },
                  {
                    lead: "Japanese interview course online Bangladesh wide:",
                    text: "study at home with a fixed schedule.",
                  },
                  {
                    lead: "Japanese job interview preparation course Bangladesh job seekers need:",
                    text: "workplace questions and manners.",
                  },
                  {
                    lead: "N5 N4 student Japanese interview practice:",
                    text: "even beginners can start with simple answers.",
                  },
                  {
                    lead: "Japan going preparation Bangladesh learners often miss:",
                    text: "documents, mindset and daily-life Japanese.",
                  },
                ]}
              />
            </Section>

            <Section id="booking" title="Pricing, Free Demo and Booking">
              <p>
                Ready to start? Our Japanese interview practice online for Bangladeshi students begins with a simple
                conversation. Here is how to book:
              </p>
              <CheckList
                items={[
                  {
                    lead: "Japanese mock interview price in Bangladesh:",
                    text: "contact our team for the current package price.",
                  },
                  {
                    lead: "Japanese mock interview fee:",
                    text: "the fee depends on the number of sessions you choose.",
                  },
                  {
                    lead: "Japanese mock interview free demo:",
                    text: "ask about a demo session to see how it feels.",
                  },
                  {
                    lead: "Japanese mock interview registration Bangladesh students can complete online:",
                    text: "send us your name, level and goal.",
                  },
                  {
                    lead: "Book Japanese mock interview online:",
                    text: "choose a date and time that suits you. Japanese mock interview Dhaka booking is just as simple for students in other cities.",
                  },
                ]}
              />
              <BookingLinks />
            </Section>

            <Section id="about-ktti" title="About KTTI and Kawaii Group">
              <p>
                Kawaii Group Bangladesh was built to connect learners with opportunities in Japan. We are a Kawaii Group
                Japan Bangladesh joint company, built on Japanese language and skill development. KTTI Dhaka is our
                training institute, and every Japanese language course and mock interview we run is guided by that
                mission.
              </p>
              <p>
                Looking for a mock interview Bangladesh students can trust? We know what a Japan interview Bangladesh
                employers and schools expect, and our Japanese mock interview Dhaka students attend is the same one we
                offer nationwide. If you want the best Japanese mock interview service Bangladesh can offer, look for
                three things: real Japanese interviewers, expert teachers and honest feedback. That is what KTTI
                provides. For more details, see the Kawaii Group Japanese language course Dhaka information, or contact
                us directly. Looking for Japanese interview preparation near me? Our online format means KTTI is close
                to you wherever you live.
              </p>
            </Section>

            <Section id="faq" title="Frequently Asked Questions">
              <FaqList faqs={ONLINE_MOCK_FAQS} />
            </Section>

            {/* Closing call to action */}
            <section className="bg-[#A71728] text-white rounded-3xl p-8 sm:p-12 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black uppercase leading-tight">
                Start Your Online Mock Interview Today
              </h2>
              <p className="text-lg leading-relaxed text-white/95">
                Do not let nerves ruin months of hard work. Join our Japanese interview practice online for Bangladeshi
                students, practise with real interviewers from Japan and walk into your real interview prepared.
              </p>
              <p className="text-lg font-bold">Book your session now.</p>
              <BookingLinks onBrand />
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}

function BookingLinks({ onBrand = false }: { onBrand?: boolean }) {
  const base =
    "inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-base font-bold transition-colors";
  const primary = onBrand
    ? "bg-white text-[#A71728] hover:bg-neutral-100"
    : "bg-[#A71728] text-white hover:bg-[#86101E]";
  const secondary = onBrand
    ? "border border-white/60 hover:bg-white/10"
    : "border border-[#A71728] text-[#A71728] hover:bg-[#A71728]/5";

  return (
    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${base} ${primary}`}>
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        Book on WhatsApp
      </a>
      <a href="tel:+8801617047247" className={`${base} ${secondary}`}>
        <Phone className="w-5 h-5" aria-hidden="true" />
        +880 1617-047247
      </a>
      <Link href="/contact/" className={`${base} ${secondary}`}>
        Contact KTTI
        <ArrowRight className="w-5 h-5" aria-hidden="true" />
      </Link>
    </div>
  );
}
