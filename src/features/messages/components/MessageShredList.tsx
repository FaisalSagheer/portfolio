"use client";
import { ShredList } from "@/features/admin/components/ShredList";
import { deleteMessage } from "../actions";
import { MessageCard, type Message } from "./MessageCard";

/** The inbox: shred a message to delete it. No reordering, the list stays unread first, then newest. */
export function MessageShredList({ messages }: { messages: Message[] }) {
  return (
    <ShredList
      items={messages}
      nameOf={(m) => `message from ${m.name}`}
      onDelete={(m) => deleteMessage(m.id)}
      hint="Drag a message into the yellow slot to delete it."
      confirmText="It's removed from your inbox for good. This can't be undone."
      rowHeight={200}
      renderRow={(m, remove) => <MessageCard m={m} onRemove={remove} />}
    />
  );
}
