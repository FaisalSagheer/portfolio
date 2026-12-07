import { getContent } from "@/features/content/queries";
import { ContentProvider } from "@/components/ContentProvider";
import { HomePage } from "@/components/HomePage";

/** Static, refreshed instantly when content is saved in /admin (and at most every 5 minutes otherwise). */
export const revalidate = 300;

export default async function Page() {
  const content = await getContent();
  return (
    <ContentProvider content={content}>
      <HomePage />
    </ContentProvider>
  );
}
