import Link from "next/link";
import { Suspense } from "react";
import { MessageCircleQuestionIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ItemsTable } from "@/features/admin/components/ItemsTable";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { SavedToast } from "@/features/admin/components/SavedToast";
import { deleteFaq, reorderFaqs } from "@/features/faqs/actions";
import { listFaqs } from "@/features/faqs/queries";

export default async function Page() {
  const items = await listFaqs();
  const rows = items.map((f) => ({
    id: f.id, order: f.order, published: f.published,
    title: f.question,
    subtitle: f.answer,
    deleteAction: deleteFaq.bind(null, f.id),
  }));
  return (
    <>
      <Suspense><SavedToast message="FAQ created." /></Suspense>
      <PageHeader
        eyebrow="Content"
        title="FAQs"
        description="Common questions, in order. The first one is open when the page loads."
        actions={<Button nativeButton={false} render={<Link href="/admin/faqs/new" />}><PlusIcon data-icon="inline-start" />New FAQ</Button>}
      />
      <ItemsTable onReorder={reorderFaqs} rows={rows} basePath="/admin/faqs" noun="FAQ" icon={MessageCircleQuestionIcon} />
    </>
  );
}
