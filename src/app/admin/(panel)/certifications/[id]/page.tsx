import { notFound } from "next/navigation";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { CertificationForm } from "@/features/certifications/components/CertificationForm";
import { getCertification } from "@/features/certifications/queries";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const item = await getCertification((await params).id);
  if (!item) notFound();
  return (
    <>
      <PageHeader eyebrow="Certifications" title={item.title} />
      <CertificationForm certification={item} />
    </>
  );
}
