"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellIcon,
  BookOpenIcon,
  InboxIcon,
  LayersIcon,
  Settings2Icon,
} from "lucide-react";

import { signOut } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

function initialsFromEmail(email: string) {
  const local = email.split("@")[0] ?? "?";
  const parts = local.split(/[._-]/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0]![0]! + parts[1]![0]!).toUpperCase();
  }
  return local.slice(0, 2).toUpperCase() || "?";
}

function headerTitle(pathname: string): string {
  if (pathname.startsWith("/dashboard/settings")) return "Settings";
  if (pathname.startsWith("/dashboard/runbooks")) return "Runbooks";
  if (pathname.startsWith("/dashboard/services")) return "Services";
  if (pathname.startsWith("/dashboard/requests/")) return "Request detail";
  return "Request queue";
}

export function DashboardAppShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const display = userEmail || "Operator";
  const initials = userEmail ? initialsFromEmail(userEmail) : "—";
  const title = headerTitle(pathname);

  return (
    <div className="dark bg-background text-foreground">
      <SidebarProvider className="min-h-svh [--sidebar-width:15.5rem]">
        <Sidebar collapsible="icon" variant="inset">
          <SidebarHeader className="border-b border-sidebar-border/60 pb-3">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  size="lg"
                  render={<Link href="/dashboard" />}
                  className="font-heading"
                >
                  <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sm font-semibold text-sidebar-primary-foreground">
                    OT
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">Ops Triage</span>
                    <span className="truncate text-xs text-sidebar-foreground/70">
                      Internal console
                    </span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Triage</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={
                        pathname === "/dashboard" ||
                        pathname.startsWith("/dashboard/requests/")
                      }
                      tooltip="Queue"
                      render={<Link href="/dashboard" />}
                    >
                      <InboxIcon />
                      <span>Queue</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={pathname.startsWith("/dashboard/services")}
                      tooltip="Services"
                      render={<Link href="/dashboard/services" />}
                    >
                      <LayersIcon />
                      <span>Services</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Library</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={pathname.startsWith("/dashboard/runbooks")}
                      tooltip="Runbooks"
                      render={<Link href="/dashboard/runbooks" />}
                    >
                      <BookOpenIcon />
                      <span>Runbooks</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={pathname.startsWith("/dashboard/settings")}
                      tooltip="Settings"
                      render={<Link href="/dashboard/settings" />}
                    >
                      <Settings2Icon />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-sidebar-border/60">
            <div className="flex flex-col gap-2 p-2">
              <div className="flex items-center gap-2 rounded-md px-1.5 py-1.5 text-sm">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-sidebar-border bg-sidebar-accent/40 text-xs font-semibold text-sidebar-foreground">
                  {initials}
                </div>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate font-medium text-sidebar-foreground">
                    {display}
                  </p>
                  <p className="truncate text-xs text-sidebar-foreground/65">
                    On-call operator
                  </p>
                </div>
              </div>
              <form action={signOut}>
                <Button
                  type="submit"
                  variant="outline"
                  size="sm"
                  className="w-full border-sidebar-border bg-transparent text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  Log out
                </Button>
              </form>
            </div>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="bg-background md:shadow-sm">
          <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border/80 bg-background/90 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/70 md:h-15 md:px-5">
            <SidebarTrigger className="-ml-0.5" />
            <Separator orientation="vertical" className="hidden h-6 sm:block" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[0.65rem] font-medium tracking-wider text-muted-foreground uppercase">
                Operations
              </span>
              <h1 className="truncate font-heading text-sm font-semibold tracking-tight md:text-base">
                {title}
              </h1>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="shrink-0 text-muted-foreground hover:text-foreground"
              aria-label="Alerts"
            >
              <BellIcon />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="sm"
                    className="hidden shrink-0 gap-2 md:inline-flex"
                  >
                    <span className="flex size-7 items-center justify-center rounded-md bg-muted text-xs font-semibold">
                      {initials}
                    </span>
                    <span className="max-w-[160px] truncate text-left text-xs">
                      {display}
                    </span>
                  </Button>
                }
              />
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-muted-foreground">Signed in</span>
                    <span className="truncate text-sm font-medium">{display}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem render={<Link href="/dashboard" />}>
                  Open queue
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" className="p-0 focus:bg-transparent">
                  <form action={signOut} className="w-full">
                    <button
                      type="submit"
                      className="flex w-full cursor-default items-center gap-2 rounded-md px-1.5 py-1 text-left text-sm text-destructive outline-none hover:bg-destructive/10"
                    >
                      Log out
                    </button>
                  </form>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          <div className="flex flex-1 flex-col">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
