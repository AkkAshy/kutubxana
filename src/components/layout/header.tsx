"use client"

import { useState } from "react"
import Link from "next/link"
import {
  BookOpen,
  Search,
  Menu,
  LogOut,
  Settings,
  LayoutDashboard,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/** Navigation links shown in desktop nav and mobile sheet */
const navLinks = [
  { href: "/", label: "Басты бет" },
  { href: "/catalog", label: "Каталог" },
  { href: "/dashboard", label: "Жеке кабинет" },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <BookOpen className="h-6 w-6 text-[#EE7828]" />
          <span className="text-xl text-[#2C2C2C]" style={{ fontFamily: "var(--font-heading)" }}>Кутубхана</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-[#F0EBE5] hover:text-[#EE7828]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search (desktop) */}
        <div className="hidden md:flex relative max-w-xs flex-1">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Китап излеў..."
            className="pl-9 h-9"
          />
        </div>

        {/* User dropdown (desktop) */}
        <div className="hidden md:block">
          <DropdownMenu>
            <DropdownMenuTrigger className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted transition-colors outline-none">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-[#C5BAAA] text-[#2C2C2C] text-sm font-semibold">
                  КА
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuLabel>
                <p className="text-sm font-medium text-foreground">Канат Аббазов</p>
                <p className="text-xs text-muted-foreground">kanat@example.com</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Жеке кабинет
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Баптаўлар
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                Шығыў
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-muted transition-colors outline-none">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Менюди ашыў</span>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#806D61]" />
                Кутубхана
              </SheetTitle>
            </SheetHeader>

            {/* Mobile search */}
            <div className="relative px-4">
              <Search className="absolute left-6 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Китап излеў..."
                className="pl-9"
              />
            </div>

            {/* Mobile nav links */}
            <nav className="flex flex-col gap-1 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-[#F0EBE5] hover:text-[#EE7828]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile user section */}
            <div className="mt-auto border-t pt-4 px-4">
              <div className="flex items-center gap-3 px-3 py-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-[#C5BAAA] text-[#2C2C2C] text-xs font-semibold">
                    КА
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">Канат Аббазов</p>
                  <p className="text-xs text-muted-foreground">kanat@example.com</p>
                </div>
              </div>
              <Button
                variant="ghost"
                className="mt-2 w-full justify-start gap-2 text-sm text-gray-600"
              >
                <LogOut className="h-4 w-4" />
                Шығыў
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
