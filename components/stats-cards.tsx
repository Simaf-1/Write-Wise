import CountUp from "react-countup";

type Stat = {
  label: string;
  value: number;
  change?: string;
};

const stats: Stat[] = [
  { label: "Active Users", value: 5300 },
  { label: "Active Projects ", value: 359 },
  { label: "Total Transactions", value: 11894, change: "+23%" },
];

export function StatsCards() {
  return (
    <>
      <h1 className="font-bold text-black text-xl mb-2 dark:text-white">
        Statistics
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              {stat.label}
            </p>
            <p className="text-[30px] font-semibold text-gray-800 dark:text-white font-mono tabular-nums">
              <CountUp end={stat.value} duration={2} />
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
