"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Archive,
  Bell,
  CheckCircle2,
  Clock3,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Plus,
  Rocket,
  Send,
  Settings2,
  Sparkles,
  Trophy,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

type SidebarOption = { label: string; href: string; icon: LucideIcon };

const sidebarOptions: Record<string, SidebarOption[]> = {
  projects: [
    { label: "All Projects", href: "/projects", icon: LayoutDashboard },
    { label: "Create Project", href: "/projects/create", icon: Plus },
    { label: "Archived Projects", href: "/projects/archived", icon: Archive },
    { label: "Collaborated Projects", href: "/projects/collaborated", icon: Users },
    { label: "Project Invites", href: "/projects/invites", icon: Inbox },
  ],
  profile: [
    { label: "View Profile", href: "/profile", icon: UserRound },
    { label: "Edit Profile", href: "/profile/edit", icon: Settings2 },
    { label: "Change Password", href: "/profile/change-password", icon: Clock3 },
    { label: "Change Avatar", href: "/profile/change-avatar", icon: Sparkles },
    { label: "Delete Account", href: "/profile/delete-account", icon: Archive },
  ],
  collaborations: [
    { label: "Overview", href: "/collaborations", icon: LayoutDashboard },
    { label: "Find Projects", href: "/collaborations/join", icon: Rocket },
    { label: "Incoming Invites", href: "/collaborations/invitations", icon: Inbox },
    { label: "Incoming Requests", href: "/collaborations/requests", icon: Send },
    { label: "Manage Team", href: "/collaborations/pending", icon: Users },
    { label: "My Requests", href: "/collaborations/my-requests", icon: Bell },
    { label: "My Collaborations", href: "/collaborations/history", icon: Clock3 },
  ],
  activity: [
    { label: "Activity Log", href: "/activity", icon: Activity },
    { label: "Notifications", href: "/activity/notifications", icon: Bell },
  ],
  achievements: [
    { label: "Overview", href: "/achievements", icon: Trophy },
    { label: "Milestones Completed", href: "/achievements/milestones", icon: CheckCircle2 },
    { label: "Project Awards", href: "/achievements/awards", icon: Sparkles },
    { label: "Top Collaborator", href: "/achievements/top-collaborator", icon: Users },
    { label: "Contribution Stats", href: "/achievements/contributions", icon: FolderKanban },
  ],
  chat: [
    { label: "Messages", href: "/chat", icon: MessageCircle },
    { label: "New Chat", href: "/chat/new", icon: Plus },
  ],
};

export default function DashboardSidebar() {
  const pathname = usePathname();
  const section = pathname?.split("/")[1] || "projects";

  const options: SidebarOption[] = sidebarOptions[section] || sidebarOptions.projects;

  const isItemActive = (item: SidebarOption) => {
    const pathParts = pathname?.split("/").filter(Boolean) || [];
    const itemParts = item.href.split("/").filter(Boolean) || [];
    const isExactMatch = pathname === item.href;
    const isDetailPage =
      pathParts.length === itemParts.length + 1 &&
      pathParts[itemParts.length] !== "" &&
      !isNaN(Number(pathParts[itemParts.length]));
    return isExactMatch || Boolean(isDetailPage && pathname?.startsWith(item.href + "/"));
  };

  return (
    <>
      {/* Mobile Section Topbar + Drawer */}
      <div className="md:hidden fixed top-[132px] left-0 right-0 z-40 bg-[#18181b]/95 backdrop-blur border-b border-zinc-800 px-4 py-2 flex items-center justify-between">
        <span className="text-sm font-semibold text-white capitalize">
          {section.replace(/-/g, " ")}
        </span>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 gap-2"
            >
              <Menu className="h-4 w-4" />
              Menu
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-72 bg-[#232326] border-r border-zinc-800 text-white p-5"
          >
            <div className="text-lg font-bold text-white tracking-tight capitalize mb-3">
              {section.replace(/-/g, " ")}
            </div>
            <Separator className="mb-4 bg-zinc-700" />
            <nav className="flex flex-col gap-2">
              {options.map((item) => {
                const isActive = isItemActive(item);
                return (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors text-sm ${
                        isActive
                          ? "bg-blue-700 text-white shadow-sm"
                          : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
                      }`}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </SheetClose>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-[#232326] border-r border-zinc-800 flex-col py-6 px-4 overflow-y-auto z-40">
        <div className="mt-[88px] mb-4">
          <div className="text-lg font-bold text-white tracking-tight capitalize">
            {section.replace(/-/g, " ")}
          </div>
        </div>

        <Separator className="mb-6 bg-zinc-700" />
        <nav className="flex flex-col gap-2">
          {options.map((item: SidebarOption) => {
            const isActive = isItemActive(item);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#232326] ${
                  isActive
                    ? "bg-blue-700 text-white shadow-sm"
                    : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
