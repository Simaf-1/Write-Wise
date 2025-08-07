const rows = [
  {
    action: "New project created",
    time: "2 hours ago",
    client: "VeriQo",
    date: "6 Aug 2025",
  },
  {
    action: "User upgraded plan",
    time: "Yesterday",
    client: "Stack Vision",
    date: "5 Aug 2025",
  },
  {
    action: "Payment received",
    time: "Two Weeks ago",
    client: "Software Development Unit",
    date: "24 Jun 2025",
  },
  {
    action: "User deleted account",
    time: "Just now",
    client: "Simaf Tech Hub",
    date: "6 Aug 2025",
  },
];

export function RecentActivity() {
  return (
    <>
      <h3 className="font-bold dark:text-white text-black text-xl mb-2">
        Recent Activities
      </h3>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-700 dark:text-gray-300 border-b-2 border-gray-300 pb-2">
              <th>Name</th>
              <th>Time</th>
              <th>Client</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody className="text-gray-500 dark:text-gray-100 text-xs sm:text-[14px]">
            {rows.map((row, i) => (
              <tr key={i} className="border-b-2 border-gray-300">
                <td className="py-2">{row.action}</td>
                <td className="py-2">{row.time}</td>
                <td className="py-2">{row.client}</td>
                <td className="py-2">{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
