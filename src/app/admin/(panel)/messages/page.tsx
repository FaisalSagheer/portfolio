import { InboxIcon } from "lucide-react";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { MessageCard } from "@/features/messages/components/MessageCard";
import { listMessages } from "@/features/messages/queries";

export default async function MessagesPage() {
  const messages = await listMessages();
  const unread = messages.filter((m) => !m.read).length;
  return (
    <>
      <PageHeader
        eyebrow="Inbox"
        title="Messages"
        description={messages.length ? `From the contact form. ${unread ? `${unread} unread.` : "All read."}` : "From the contact form on the site."}
      />
      {messages.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
            <EmptyTitle>No messages yet</EmptyTitle>
            <EmptyDescription>When someone sends the contact form, it shows up here.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="flex flex-col gap-4">
          {messages.map((m) => <MessageCard key={m.id} m={m} />)}
        </div>
      )}
    </>
  );
}
