import { PageHeader } from "@/features/admin/components/PageHeader";
import { SiteForm } from "@/features/site/components/SiteForm";
import { getSite } from "@/features/site/queries";

export default async function SitePage() {
  const { settings, home } = await getSite();
  return (
    <>
      <PageHeader
        eyebrow="Site"
        title="Site & copy"
        description="Your details and every heading, paragraph and label on the page, grouped by section."
      />
      <SiteForm initial={{ settings, home }} />
    </>
  );
}
