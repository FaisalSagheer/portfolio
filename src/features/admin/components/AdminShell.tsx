"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowUpRightIcon, AwardIcon, BriefcaseBusinessIcon, FolderKanbanIcon, InboxIcon, LayoutDashboardIcon, LogOutIcon, MessageCircleQuestionIcon, PanelsTopLeftIcon, Settings2Icon } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SpinningStar } from "@/components/SpinningStar";
import { signOut } from "next-auth/react";

type NavItem = { href: string; label: string; icon: typeof LayoutDashboardIcon; exact?: boolean };

const CONTENT: NavItem[] = [
  { href: "/admin", label: "Overview", icon: LayoutDashboardIcon, exact: true },
  { href: "/admin/projects", label: "Projects", icon: FolderKanbanIcon },
  { href: "/admin/services", label: "Services", icon: PanelsTopLeftIcon },
  { href: "/admin/experience", label: "Experience", icon: BriefcaseBusinessIcon },
  { href: "/admin/faqs", label: "FAQs", icon: MessageCircleQuestionIcon },
  { href: "/admin/certifications", label: "Certifications", icon: AwardIcon },
];
const SITE: NavItem[] = [{ href: "/admin/site", label: "Site & copy", icon: Settings2Icon }];
const INBOX: NavItem[] = [{ href: "/admin/messages", label: "Messages", icon: InboxIcon }];

/** Dashboard shell: sidebar navigation, header with a link to the live site, and sign out. */
export function AdminShell({ user, unread = 0, children }: { user: { name?: string | null; email?: string | null }; unread?: number; children: ReactNode }) {
  const pathname = usePathname();
  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname.startsWith(href));
  const current = [...CONTENT, ...SITE, ...INBOX].find((i) => isActive(i.href, i.exact));

  const renderItems = (items: NavItem[], badge?: (href: string) => number) =>
    items.map((item) => {
      const count = badge?.(item.href) ?? 0;
      return (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton isActive={isActive(item.href, item.exact)} tooltip={count ? `${item.label} (${count} unread)` : item.label} render={<Link href={item.href} />}>
            <item.icon />
            <span>{item.label}</span>
          </SidebarMenuButton>
          {count > 0 && <SidebarMenuBadge aria-label={`${count} unread`}>{count}</SidebarMenuBadge>}
        </SidebarMenuItem>
      );
    });

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <Link href="/admin" className="flex items-center gap-3 px-1 py-2">
            <span className="size-8 shrink-0"><SpinningStar className="size-8" /></span>
            <span className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
              <span className="display text-sm">Dashboard</span>
              <span className="text-xs text-muted-foreground">Portfolio admin</span>
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Content</SidebarGroupLabel>
            <SidebarGroupContent><SidebarMenu>{renderItems(CONTENT)}</SidebarMenu></SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Inbox</SidebarGroupLabel>
            <SidebarGroupContent><SidebarMenu>{renderItems(INBOX, () => unread)}</SidebarMenu></SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Site</SidebarGroupLabel>
            <SidebarGroupContent><SidebarMenu>{renderItems(SITE)}</SidebarMenu></SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex flex-col gap-0.5 px-2 py-1 group-data-[collapsible=icon]:hidden">
            <span className="truncate text-sm font-medium">{user.name ?? "Admin"}</span>
            <span className="truncate text-xs text-muted-foreground">{user.email}</span>
          </div>
          {/* Signs out via Auth.js's /api/auth/signout (CSRF-protected). It isn't covered by the admin middleware,
              which refreshes the session cookie on every /admin request and would undo a sign-out posted there. */}
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Sign out" onClick={() => signOut({ redirectTo: "/admin/login" })}>
                <LogOutIcon />
                <span>Sign out</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur-md">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 data-[orientation=vertical]:h-4" />
          <span className="text-sm text-muted-foreground">{current?.label ?? "Admin"}</span>
          <Button variant="outline" size="sm" className="ml-auto" nativeButton={false} render={<a href="/" target="_blank" rel="noreferrer" />}>
            View site
            <ArrowUpRightIcon data-icon="inline-end" />
          </Button>
        </header>
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-8 md:px-8 md:py-10">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
