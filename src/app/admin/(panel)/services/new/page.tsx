import { db } from "@/lib/db";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { ServiceForm } from "@/features/services/components/ServiceForm";

export default async function Page() {
  const projects = await db.project.findMany({ orderBy: { order: "asc" }, select: { id: true, name: true } });
  return (
    <>
      <PageHeader eyebrow="Services" title="New service" />
      <ServiceForm projects={projects} />
    </>
  );
}
