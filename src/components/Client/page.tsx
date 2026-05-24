import React from "react";

interface ClientTableProps {
  data: {
    spoc: string;
    branch: string;
    client: string;
    segment: string;
    sales: number;
  }[];
}

export default function ClientTable({ data }: ClientTableProps) {

  const grandTotal = data.reduce((acc, curr) => acc + curr.sales, 0);

  const formatRupee = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-[#e5edf5] shadow-[0_4px_20px_-4px_rgba(0,74,173,0.06)] overflow-hidden mb-8">
      <div className="p-5 md:p-6 pb-4 border-b border-[#e5edf5]">
        <h3 className="font-display font-bold text-slate-800 text-sm md:text-base">
          Clientwise SPOC/RM + Product/Segment + Branch Detail
        </h3>
      </div>
      
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[700px] text-left border-collapse">
          <thead>
            <tr className="bg-[#f4f8fc] border-b border-[#e5edf5] text-[11px] md:text-xs font-bold text-slate-700 tracking-wide">
              <th className="py-3.5 px-5 md:px-6 whitespace-nowrap">SPOC / RM</th>
              <th className="py-3.5 px-5 md:px-6 whitespace-nowrap">Branch</th>
              <th className="py-3.5 px-5 md:px-6 whitespace-nowrap">Client</th>
              <th className="py-3.5 px-5 md:px-6 whitespace-nowrap">Segment/Product</th>
              <th className="py-3.5 px-5 md:px-6 whitespace-nowrap text-right">Sales</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5edf5]">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-[#f9fbfd] transition-colors text-[11px] md:text-xs font-medium text-slate-600">
                <td className="py-3.5 px-5 md:px-6">{row.spoc}</td>
                <td className="py-3.5 px-5 md:px-6">{row.branch}</td>
                <td className="py-3.5 px-5 md:px-6">{row.client}</td>
                <td className="py-3.5 px-5 md:px-6">{row.segment}</td>
                <td className="py-3.5 px-5 md:px-6 text-right font-mono font-semibold">{formatRupee(row.sales)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-[#f4f8fc] text-[11px] md:text-xs font-bold text-slate-800 border-t border-[#e5edf5]">
              <td className="py-4 px-5 md:px-6" colSpan={4}>Grand Total</td>
              <td className="py-4 px-5 md:px-6 text-right font-mono text-sm">{formatRupee(grandTotal)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
