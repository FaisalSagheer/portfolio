import { PageHeader } from "@/features/admin/components/PageHeader";
import { FaqForm } from "@/features/faqs/components/FaqForm";

export default async function Page() {
  return (
    <>
      <PageHeader eyebrow="FAQs" title="New FAQ" />
      <FaqForm />
    </>
  );
}
