import { PageHeader } from "@/features/admin/components/PageHeader";
import { ExperienceForm } from "@/features/experience/components/ExperienceForm";

export default async function Page() {
  return (
    <>
      <PageHeader eyebrow="Experience" title="New role" />
      <ExperienceForm />
    </>
  );
}
