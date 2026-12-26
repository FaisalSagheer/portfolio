import Link from "next/link";
import { Suspense } from "react";
import { AwardIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ItemsTable } from "@/features/admin/components/ItemsTable";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { SavedToast } from "@/features/admin/components/SavedToast";
import { deleteCertification, reorderCertifications } from "@/features/certifications/actions";
import { listCertifications } from "@/features/certifications/queries";

export default async function Page() {
  const items = await listCertifications();
  const rows = items.map((c) => ({
    id: c.id, order: c.order, published: c.published,
    title: c.title,
    subtitle: `${c.issuer} · ${c.year}`,
    deleteAction: deleteCertification.bind(null, c.id),
  }));
  return (
    <>
      <Suspense><SavedToast message="Certification added." /></Suspense>
      <PageHeader
        eyebrow="Content"
        title="Certifications"
        description="Shown as a row under the intro on the home page. One entry shows a wide row, more than one show a grid."
        actions={<Button nativeButton={false} render={<Link href="/admin/certifications/new" />}><PlusIcon data-icon="inline-start" />New certification</Button>}
      />
      <ItemsTable onReorder={reorderCertifications} rows={rows} basePath="/admin/certifications" noun="certification" icon={AwardIcon} />
    </>
  );
}
