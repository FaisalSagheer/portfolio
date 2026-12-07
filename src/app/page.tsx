import { getContent } from "@/lib/cms";
import { ContentProvider } from "@/components/ContentProvider";
import { HomePage } from "@/components/HomePage";

/** Re-fetch CMS content at most once a minute (or instantly via /api/revalidate). */
export const revalidate = 60;

export default async function Page() {
  const content = await getContent();
  return (
    <ContentProvider content={content}>
      <HomePage />
    </ContentProvider>
  );
}
