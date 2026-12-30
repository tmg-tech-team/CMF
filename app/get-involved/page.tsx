import GetInvolvedSection from "@/components/get-involved/GetInvolvedSection";
import { PageHero, Section } from "@/components/ui/brand";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Get Involved",
  "Donate, volunteer, partner with us, become a Health Champion or attend a health education activity.",
  "/get-involved"
);

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero title={<>Five ways to <em>get involved</em></>}>
        <p>There is a place for your time, skills, support or voice.</p>
      </PageHero>
      <Section tone="white">
        <GetInvolvedSection />
      </Section>
    </>
  );
}
