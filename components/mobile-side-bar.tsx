import React from "react";
import { LayoutDashboard, LogOut } from "lucide-react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const navItems = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/", id: 1 },
  { title: "Sign-Out", icon: LogOut, href: "/", id: 2 },
];

const MobileSidebar = () => {
  return (
    <div>
      <Sheet>
        <SheetTrigger>
          <Menu className="hover:cursor-pointer" />
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle></SheetTitle>
            <SheetDescription className="mt-10">
              <span className="space-y-3 flex-1">
                {navItems.map(({ title, icon: Icon, href, id }) => {
                  return (
                    <Link
                      key={id}
                      href={href}
                      className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-gray-100 dark:bg-gray-800 text-primary
                    text-gray-700 dark:text-gray-300 hover:bg-blue-500 hover:text-white dark:hover:bg-blue-500
                "
                    >
                      <Icon className="h-5 w-5" />
                      <span>{title}</span>
                    </Link>
                  );
                })}
              </span>
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileSidebar;
