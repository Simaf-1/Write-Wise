import Image from "next/image";
import MobileSidebar from "./mobile-side-bar";
import { ModeToggle } from "./mode-toogler";

export function DashboardHeader() {
  return (
    <div>
      <div className="flex justify-between sm:hidden">
        <div className="flex gap-10 items-center w-[80%] text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          <ModeToggle />
          <p>WriteWise</p>
        </div>
        <MobileSidebar />
      </div>
      <div className=" flex justify-between items-center mb-6 bg-blue-500 p-5 rounded">
        <div>
          <h1 className="text-2xl font-bold text-white dark:text-white">
            Admin Dashboard
          </h1>
          <p className="text-sm text-white dark:text-gray-300">
            Welcome back, Admin
          </p>
        </div>
        <div className="rounded-[50%] w-15 h-15 border-white border-2 overflow-hidden">
          <Image
            src="/images/simaf.jpg"
            alt="simaf"
            width={70}
            height={70}
            className="rounded-[50%] "
          />
        </div>
      </div>
    </div>
  );
}
