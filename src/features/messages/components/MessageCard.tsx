"use client";
import { useTransition } from "react";
import { MailIcon, MailOpenIcon, ReplyIcon, Trash2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { noDrag } from "@/features/admin/components/ShredList";
import { setMessageRead } from "../actions";

export type Message = { id: string; name: string; email: string; phone: string; body: string; read: boolean; createdAt: Date };

const fmt = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" });

/** One message. It's a row in the shredder list, so links, buttons and the text opt out of dragging. */
export function MessageCard({ m, onRemove }: { m: Message; onRemove: () => void }) {
  const [pending, start] = useTransition();
  const subject = encodeURIComponent(`Re: your message on my portfolio`);
  return (
    <Card className="text-foreground">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {m.name}
          {!m.read && <Badge>New</Badge>}
        </CardTitle>
        <CardDescription>
          <a {...noDrag} href={`mailto:${m.email}`} className="underline-offset-4 hover:underline">{m.email}</a>
          {m.phone && <> · <a {...noDrag} href={`tel:${m.phone.replace(/[^+0-9]/g, "")}`} className="underline-offset-4 hover:underline">{m.phone}</a></>}
          {" · "}{fmt.format(m.createdAt)}
        </CardDescription>
        <CardAction {...noDrag}>
          <Button variant="ghost" size="icon-sm" aria-label={`Delete message from ${m.name}`} onClick={onRemove}><Trash2Icon /></Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p {...noDrag} className="cursor-text select-text whitespace-pre-wrap text-sm leading-relaxed">{m.body}</p>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <span {...noDrag} className="flex flex-wrap gap-2">
          <Button nativeButton={false} render={<a href={`mailto:${m.email}?subject=${subject}`} />}>
            <ReplyIcon data-icon="inline-start" />Reply
          </Button>
          <Button variant="outline" disabled={pending} onClick={() => start(() => setMessageRead(m.id, !m.read))}>
            {pending ? <Spinner data-icon="inline-start" /> : m.read ? <MailIcon data-icon="inline-start" /> : <MailOpenIcon data-icon="inline-start" />}
            {m.read ? "Mark as unread" : "Mark as read"}
          </Button>
        </span>
      </CardFooter>
    </Card>
  );
}
