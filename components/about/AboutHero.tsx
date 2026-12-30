import { PageHero } from "@/components/ui/brand";

export default function AboutHero() {
  return (
    <PageHero title={<>We help people take the <em>next safe step</em> for their health</>}>
      <p>
        We are an independent public-benefit foundation. We focus on improving health knowledge and access to essential
        preventive services in underserved Nigerian communities.
      </p>
      <p>We are not a hospital or clinic, and we do not replace doctors or other licensed professionals.</p>
    </PageHero>
  );
}
