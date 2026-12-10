import Link from "next/link";
import { Suspense } from "react";
import { PanelsTopLeftIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ItemsTable } from "@/features/admin/components/ItemsTable";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { SavedToast } from "@/features/admin/components/SavedToast";
import { deleteService, reorderServices } from "@/features/services/actions";
import { listServices } from "@/features/services/queries";

export default async function Page() {
  const items = await listServices();
  const rows = items.map((s) => ({
    id: s.id, order: s.order, published: s.published,
    title: s.title,
    subtitle: s.projects.length ? `Used on ${s.projects.map((p) => p.name).join(", ")}` : "Not linked to any project",
    deleteAction: deleteService.bind(null, s.id),
  }));
  return (
    <>
      <Suspense><SavedToast message="Service created." /></Suspense>
      <PageHeader
        eyebrow="Content"
        title="Services"
        description="The Services cards. Each one opens a dialog listing the projects it was used on."
        actions={<Button nativeButton={false} render={<Link href="/admin/services/new" />}><PlusIcon data-icon="inline-start" />New service</Button>}
      />
      <ItemsTable onReorder={reorderServices} rows={rows} basePath="/admin/services" noun="service" icon={PanelsTopLeftIcon} />
    </>
  );
}
