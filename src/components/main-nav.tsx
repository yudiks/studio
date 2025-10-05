'use client';

import {
  BookOpen,
  Home,
  FileQuestion,
  Pencil,
  SpellCheck,
  CalendarDays,
} from "lucide-react"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MainNav() {
  const pathname = usePathname();

  const handleScroll = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id)
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
  }
  
  const isPassagePage = pathname.includes('/passages/');

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Navigation</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Home" isActive={pathname === '/'}>
              <Link href="/">
                <Home />
                Home
              </Link>
            </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild tooltip="Scheduling" isActive={pathname === '/scheduling'}>
            <Link href="/scheduling">
              <CalendarDays />
              Scheduling
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild tooltip="Spelling" isActive={pathname === '/spelling'}>
            <Link href="/spelling">
              <SpellCheck />
              Spelling
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        {isPassagePage && (
            <>
                <SidebarMenuItem>
                <SidebarMenuButton
                    onClick={handleScroll('story')}
                    tooltip="Story"
                >
                    <BookOpen />
                    Passage
                </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                <SidebarMenuButton
                    onClick={handleScroll('quests')}
                    tooltip="Quests"
                >
                    <FileQuestion />
                    Quests
                </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                <SidebarMenuButton
                    onClick={handleScroll('journal')}
                    tooltip="Journal"
                >
                    <Pencil />
                    Journal
                </SidebarMenuButton>
                </SidebarMenuItem>
            </>
        )}
      </SidebarMenu>
    </SidebarGroup>
  )
}
