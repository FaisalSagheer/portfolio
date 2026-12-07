import { getContent } from "@/features/content/queries";
import { ContentProvider } from "@/components/ContentProvider";
import { HomePage } from "@/components/HomePage";
import { Toaster } from "@/components/ui/sonner";

/** Static, refreshed instantly when content is saved in /admin (and at most every 5 minutes otherwise). */
export const revalidate = 300;

export default async function Page() {
  const content = await getContent();
  return (
    <ContentProvider content={content}>
      <HomePage />
      {/* Contact form feedback. Dark only, and lifted above the phone dock. */}
      <Toaster theme="dark" position="bottom-right" mobileOffset={{ bottom: 104 }} />
    </ContentProvider>
  );
}
