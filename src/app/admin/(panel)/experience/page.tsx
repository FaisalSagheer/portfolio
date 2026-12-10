import Link from "next/link";
import { Suspense } from "react";
import { BriefcaseBusinessIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ItemsTable } from "@/features/admin/components/ItemsTable";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { SavedToast } from "@/features/admin/components/SavedToast";
import { deleteExperience, reorderExperience } from "@/features/experience/actions";
import { listExperience } from "@/features/experience/queries";

export default async function Page() {
  const items = await listExperience();
  const rows = items.map((e) => ({
    id: e.id, order: e.order, published: e.published,
    title: `${e.role} · ${e.company}`,
    subtitle: [e.period, e.current ? "Current" : ""].filter(Boolean).join(" · "),
    deleteAction: deleteExperience.bind(null, e.id),
  }));
  return (
    <>
      <Suspense><SavedToast message="Role created." /></Suspense>
      <PageHeader
        eyebrow="Content"
        title="Experience"
        description="The Journey section. Rows open to show dates, bullet points and tags."
        actions={<Button nativeButton={false} render={<Link href="/admin/experience/new" />}><PlusIcon data-icon="inline-start" />New role</Button>}
      />
      <ItemsTable onReorder={reorderExperience} rows={rows} basePath="/admin/experience" noun="role" icon={BriefcaseBusinessIcon} />
    </>
  );
}
