import AboutHero from "@/components/about/AboutHero";
import AboutFounder from "@/components/about/AboutFounder";
import AboutValues from "@/components/about/AboutValues";
import GetInvolved from "@/components/landing/GetInvolved";
import Milestones from "@/components/Milestones";
import { BulletList, Card, Section, SectionHeading } from "@/components/ui/brand";
import { audiences, clinicalPromises, gaps, missionMeans, needFigures } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "About Us",
  "Our story, vision, mission and values, why we exist, who we serve, and how we keep health education safe and responsible.",
  "/about"
);

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      <Section tone="white" id="our-story">
        <SectionHeading title="Our story" />
        <div className="grid gap-x-12 gap-y-4 text-lg leading-relaxed lg:grid-cols-2">
          <div className="space-y-4">
            <p>
              The Chinelo Mbadugha Foundation is built on a simple but important belief: everyone deserves access to
              clear, trustworthy health information and the opportunity to make informed decisions about their
              wellbeing.
            </p>
            <p>
              Our journey began with conversations about self-care and the need to make health information easier to
              understand and access. Through educational sessions, digital content, community discussions and
              professional collaborations, we began creating spaces where people could ask questions, learn and engage
              with health topics that are often overlooked or difficult to discuss.
            </p>
            <p>
              As the work developed, one thing became increasingly clear: providing information was only part of the
              solution. People also needed access to preventive services, trustworthy healthcare professionals and
              guidance on where to seek appropriate medical attention.
            </p>
          </div>
          <div className="space-y-4">
            <p>This understanding informs the next chapter of our work.</p>
            <p>
              Today, the Chinelo Mbadugha Foundation is developing an institutional approach that brings together health
              education, preventive awareness, community outreach and responsible connections to care.
            </p>
            <p className="font-bold text-indigo-deep">
              Our commitment is to make health information more accessible, encourage early action and help communities
              navigate their healthcare needs with greater confidence and dignity.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="pale" id="journey">
        <SectionHeading title={<>From one class <em>to a foundation</em></>} />
        <Milestones />
      </Section>

      <Section tone="dark" id="vision-mission">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl lg:text-5xl">Our vision</h2>
            <p className="mt-5 font-serif text-2xl leading-snug font-medium text-white">
              A world where everyone, regardless of location, income or background, has the knowledge, confidence and
              opportunity to make informed health decisions and access timely, respectful and appropriate care.
            </p>
          </div>
          <div>
            <h2 className="text-4xl lg:text-5xl">Our mission</h2>
            <p className="mt-5 mb-4 font-serif text-2xl leading-snug font-medium text-white">
              To advance health literacy and improve access to essential preventive health services across communities
              through:
            </p>
            <BulletList items={missionMeans} />
          </div>
        </div>
      </Section>

      <AboutValues />

      <Section tone="pale" id="why-we-exist">
        <SectionHeading title="Why we exist" />
        <div className="grid gap-x-12 gap-y-4 text-lg leading-relaxed lg:grid-cols-2">
          <div className="space-y-4">
            <p className="font-bold">
              Access to healthcare begins with access to knowledge, but knowledge alone is not enough.
            </p>
            <p>
              Across many Nigerian communities, people continue to face difficulties accessing trustworthy health
              information, understanding preventive care and finding appropriate medical services.
            </p>
            <p>
              Important health conversations are sometimes avoided because of stigma, misinformation, fear or a lack of
              safe spaces to ask questions. Others delay seeking help because they are uncertain about symptoms, costs
              or where to go.
            </p>
          </div>
          <div className="space-y-4">
            <p>The Chinelo Mbadugha Foundation exists to help address these gaps.</p>
            <p>
              We believe that people should not have to navigate their health journeys without reliable information and
              guidance. Through education, community engagement, preventive health initiatives and partnerships with
              qualified healthcare providers, we work to make the next step towards better health clearer and more
              accessible.
            </p>
          </div>
        </div>
        <h3 className="mt-14 mb-6 text-3xl">Five gaps between a question and safe care</h3>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {gaps.map((g) => (
            <li key={g.title} className="border-t-2 border-indigo pt-5">
              <h4 className="font-serif text-2xl font-semibold text-night">{g.title}</h4>
              <p className="mt-2 leading-relaxed">{g.text}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {needFigures.map((n) => (
            <li key={n.figure}>
              <Card className="h-full">
                <p className="font-serif text-6xl font-semibold text-indigo">{n.figure}</p>
                <p className="mt-3 text-lg leading-relaxed">{n.text}</p>
                <p className="mt-4 text-sm">Source: {n.source}</p>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl leading-relaxed">
          These are national figures. No single foundation can change them alone. Our role is to help people recognise
          warning signs early and reach qualified care.
        </p>
      </Section>

      <Section tone="white" id="who-we-serve">
        <SectionHeading title="Who we serve" />
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              We serve individuals, families and communities who face barriers to understanding their health and
              accessing essential preventive services.
            </p>
            <p>
              Our work prioritises underserved populations, including women, children, low-income households, rural
              communities and caregivers.
            </p>
            <p>
              We recognise that every community has different needs. That is why we listen, learn and design our
              programmes around the realities of the people we serve.
            </p>
            <p className="font-bold text-indigo-deep">
              Everyone deserves to be informed, respected and supported in making decisions about their health.
            </p>
          </div>
          <ul>
            {audiences.map((a) => (
              <li key={a} className="border-t border-line py-3 font-bold last:border-b">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="indigo">
        <SectionHeading title={<>Rooted in communities, <em>built to grow</em></>} />
        <div className="grid gap-x-12 gap-y-4 text-lg leading-relaxed lg:grid-cols-2">
          <p>
            We believe healthier communities require more than access to medical facilities. They require knowledge,
            prevention, collaboration and systems that help people make informed decisions about their health.
          </p>
          <p>
            We are committed to working across communities, cultures and borders, building partnerships and developing
            approaches that respond to local needs while contributing to better health outcomes globally.
          </p>
        </div>
      </Section>

      <AboutFounder />

      <Section tone="pale" id="governance">
        <SectionHeading title="Our commitment to safe and responsible health education" />
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4 leading-relaxed">
            <p className="font-bold">Trust is central to everything we do.</p>
            <p>
              We are committed to sharing health information that is responsible, understandable and informed by credible
              medical evidence.
            </p>
            <p>
              Our educational programmes are not a substitute for professional medical assessment, diagnosis or
              treatment. Where an individual requires medical attention, we encourage appropriate consultation with
              qualified healthcare professionals.
            </p>
            <p>
              Screenings and clinical activities undertaken through the foundation will be delivered through
              appropriately qualified practitioners and authorised partners, in accordance with applicable professional
              standards.
            </p>
            <p>We also respect the dignity, privacy and consent of everyone who participates in our programmes.</p>
            <p>
              Our responsibility is not simply to inform, but to ensure that the information and guidance we provide
              encourage safe and appropriate decisions.
            </p>
          </div>
          <div className="space-y-6">
            <Card>
              <h3 className="mb-4 text-2xl">Eight clinical promises</h3>
              <BulletList items={clinicalPromises} />
            </Card>
            <Card tone="lavender">
              <h3 className="text-2xl">Governance and clinical oversight</h3>
              <p className="mt-3 leading-relaxed">
                We will publish our board, leadership and clinical adviser here as each appointment is confirmed.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      <GetInvolved />
    </>
  );
}
