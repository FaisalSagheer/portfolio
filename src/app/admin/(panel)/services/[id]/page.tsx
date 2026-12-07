import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { ServiceForm } from "@/features/services/components/ServiceForm";
import { getService } from "@/features/services/queries";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const item = await getService((await params).id);
  if (!item) notFound();
  const projects = await db.project.findMany({ orderBy: { order: "asc" }, select: { id: true, name: true } });
  return (
    <>
      <PageHeader eyebrow="Services" title={item.title} />
      <ServiceForm service={item} projects={projects} />
    </>
  );
}
