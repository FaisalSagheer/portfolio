"use client";
import { useTransition } from "react";
import { MailIcon, MailOpenIcon, ReplyIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { DeleteButton } from "@/features/admin/components/DeleteButton";
import { deleteMessage, setMessageRead } from "../actions";

type Message = { id: string; name: string; email: string; body: string; read: boolean; createdAt: Date };

const fmt = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" });

export function MessageCard({ m }: { m: Message }) {
  const [pending, start] = useTransition();
  const subject = encodeURIComponent(`Re: your message on my portfolio`);
  return (
    <Card className={m.read ? "opacity-80" : undefined}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {m.name}
          {!m.read && <Badge>New</Badge>}
        </CardTitle>
        <CardDescription>
          <a href={`mailto:${m.email}`} className="underline-offset-4 hover:underline">{m.email}</a> · {fmt.format(m.createdAt)}
        </CardDescription>
        <CardAction>
          <DeleteButton label={`message from ${m.name}`} action={deleteMessage.bind(null, m.id)} />
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{m.body}</p>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <Button nativeButton={false} render={<a href={`mailto:${m.email}?subject=${subject}`} />}>
          <ReplyIcon data-icon="inline-start" />Reply
        </Button>
        <Button variant="outline" disabled={pending} onClick={() => start(() => setMessageRead(m.id, !m.read))}>
          {pending ? <Spinner data-icon="inline-start" /> : m.read ? <MailIcon data-icon="inline-start" /> : <MailOpenIcon data-icon="inline-start" />}
          {m.read ? "Mark as unread" : "Mark as read"}
        </Button>
      </CardFooter>
    </Card>
  );
}
