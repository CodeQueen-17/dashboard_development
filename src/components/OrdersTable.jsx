import StatusBadge from "./StatusBadge";
import { orders } from "../data/mockData";

const headers = ["Order", "Customer", "Product", "Amount", "Status"];

export default function OrdersTable() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
      <h2 className="text-base font-bold">Recent orders</h2>
      {/* Scrolls sideways on small screens instead of breaking the layout */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              {headers.map((h) => (
                <th key={h} className="py-2 pr-4 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-slate-100 last:border-0">
                <td className="py-3 pr-4 font-bold">{o.id}</td>
                <td className="py-3 pr-4">{o.customer}</td>
                <td className="py-3 pr-4 text-slate-600">{o.product}</td>
                <td className="py-3 pr-4 font-semibold">{o.amount}</td>
                <td className="py-3"><StatusBadge status={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
