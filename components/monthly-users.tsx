import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { name: "Jan", users: 30 },
  { name: "Feb", users: 60 },
  { name: "Mar", users: 45 },
  { name: "Apr", users: 75 },
  { name: "May", users: 50 },
  { name: "Jun", users: 90 },
  { name: "Jul", users: 128 },
  { name: "Aug", users: 150 },
  { name: "Sep", users: 180 },
  { name: "Oct", users: 120 },
  { name: "Nov", users: 200 },
  { name: "Dec", users: 300 },
];

export default function MonthlyUsers() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Monthly Users</h2>
      <div className="bg-white rounded-xl shadow-md p-4 h-72 dark:bg-gray-800">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
