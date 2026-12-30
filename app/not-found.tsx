import { ButtonLink, PageHero } from "@/components/ui/brand";

export default function NotFound() {
  return (
    <PageHero title="We could not find that page">
      <p>It may have moved, or the address may be wrong.</p>
      <ButtonLink href="/">Go to the homepage</ButtonLink>
    </PageHero>
  );
}
