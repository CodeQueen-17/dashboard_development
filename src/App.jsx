import { useState } from "react";
import Topbar from "./components/Topbar";
import SummaryCard from "./components/SummaryCard";
import RevenueChart from "./components/RevenueChart";
import CategoryChart from "./components/CategoryChart";
import OrdersTable from "./components/OrdersTable";
import RecentActivity from "./components/RecentActivity";
import { summaryCards } from "./data/mockData";

export default function App() {
  const [active, setActive] = useState("Dashboard");

  return (
    <div className="min-h-screen">
      <Topbar active={active} onNavigate={setActive} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">{active}</h1>
          <p className="text-sm text-slate-500">Here is how your store is doing this month.</p>
        </div>

        {/* Summary cards: 1 col mobile, 2 col tablet, 4 col desktop */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map(({ id, ...card }) => (
            <SummaryCard key={id} {...card} />
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <RevenueChart />
          <CategoryChart />
        </div>

        {/* Table + activity */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <OrdersTable />
          <RecentActivity />
        </div>
      </main>
    </div>
  );
}
