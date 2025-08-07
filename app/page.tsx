"use client";

import { DashboardHeader } from "@/components/dashboard-header";
import { StatsCards } from "@/components/stats-cards";
import MonthlyUsers from "@/components/monthly-users";
import { RecentActivity } from "@/components/recent-activity";

export default function HomePage() {
  return (
    <main className="min-h-screen p-6 bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white w-full">
      <DashboardHeader />
      <StatsCards />
      <MonthlyUsers />

      <div className="mt-6">
        <RecentActivity />
      </div>
    </main>
  );
}
