import { notFound } from "next/navigation";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { FaqForm } from "@/features/faqs/components/FaqForm";
import { getFaq } from "@/features/faqs/queries";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const item = await getFaq((await params).id);
  if (!item) notFound();
  return (
    <>
      <PageHeader eyebrow="FAQs" title={item.question} />
      <FaqForm faq={item} />
    </>
  );
}
