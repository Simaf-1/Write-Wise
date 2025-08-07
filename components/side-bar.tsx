"use client";
import { LayoutDashboard, LogOut } from "lucide-react";
import Link from "next/link";
import { ModeToggle } from "./mode-toogler";

const navItems = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/", id: 1 },
  { title: "Sign-Out", icon: LogOut, href: "/", id: 2 },
];

export default function Sidebar() {
  return (
    <aside className="bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 p-4 sm:flex sm:flex-col w-[400px] hidden">
      <div className="flex justify-between">
        <div className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          WriteWise
        </div>
        <ModeToggle />
      </div>

      <nav className="space-y-1 flex-1">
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
      </nav>
      <div className="mt-auto">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Logged in as Admin
        </p>
      </div>
    </aside>
  );
}
