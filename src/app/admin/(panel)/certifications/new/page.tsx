import { PageHeader } from "@/features/admin/components/PageHeader";
import { CertificationForm } from "@/features/certifications/components/CertificationForm";

export default async function Page() {
  return (
    <>
      <PageHeader eyebrow="Certifications" title="New certification" />
      <CertificationForm />
    </>
  );
}
