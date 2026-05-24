"use client";

import React, { useState, useMemo } from "react";
import Hero from "../src/components/hero/page";
import ClientTable from "../src/components/Client/page";

const INITIAL_DEMO_DATA = [
  { spoc: "Sandeep Ji", branch: "Mumbai", client: "Indian Oil Corporation Limited", segment: "Event", sales: 160000000 },
  { spoc: "Sandeep Ji", branch: "Mumbai", client: "Hindustan Petroleum Corporation Ltd", segment: "Creative Retainer", sales: 85642313 },
  { spoc: "Aditi Bose", branch: "Delhi", client: "India Trade Promotion Organization", segment: "PRINT/TV/RADIO", sales: 12000000 },
  { spoc: "Alankrita", branch: "Kolkata", client: "Ongc", segment: "OOH", sales: 8500000 },
  { spoc: "Ashutosh", branch: "Delhi", client: "GAIL INDIA LTD", segment: "Social Media", sales: 1200000 },
  { spoc: "Ajay Ji", branch: "Bangalore", client: "South Eastern Railway", segment: "Print Prod.", sales: 800000 },
  { spoc: "Nekhil Choube", branch: "Delhi", client: "Directorate General Of Hydrocarbons", segment: "Films", sales: 25000 },
  { spoc: "Raj", branch: "Delhi", client: "Central Bureau Of Communication", segment: "Content / Films", sales: 780000 },
  { spoc: "Sandeep Ji", branch: "Mumbai", client: "Reliance Industries", segment: "Event", sales: 50000000 },
  { spoc: "Aditi Bose", branch: "Delhi", client: "Tata Motors", segment: "Creative Retainer", sales: 25000000 },
  { spoc: "Alankrita", branch: "Kolkata", client: "ITC Limited", segment: "PRINT/TV/RADIO", sales: 15000000 },
  { spoc: "Ashutosh", branch: "Delhi", client: "Maruti Suzuki", segment: "OOH", sales: 10000000 },
  { spoc: "Ajay Ji", branch: "Bangalore", client: "Infosys", segment: "Social Media", sales: 5000000 },
  { spoc: "Nekhil Choube", branch: "Delhi", client: "Wipro", segment: "Print Prod.", sales: 2000000 },
  { spoc: "Raj", branch: "Delhi", client: "HCL Technologies", segment: "Films", sales: 1000000 },
  { spoc: "Sandeep Ji", branch: "Mumbai", client: "Larsen & Toubro", segment: "Content / Films", sales: 500000 },
  { spoc: "Aditi Bose", branch: "Delhi", client: "Mahindra & Mahindra", segment: "Event", sales: 250000 },
  { spoc: "Alankrita", branch: "Kolkata", client: "Bajaj Auto", segment: "Creative Retainer", sales: 100000 },
];

export default function Home() {
  const [isApplying, setIsApplying] = useState(false);
  const [filters, setFilters] = useState({
    branch: "All Branch",
    spoc: "All SPOC / RM",
    segment: "All Segment",
    clientSearch: "",
    minSales: "0",
  });

  const handleApplyFilters = (newFilters: {
    branch: string; spoc: string; segment: string; clientSearch: string; minSales: string;
  }) => {
    setIsApplying(true);
    setTimeout(() => {
      setFilters(newFilters);
      setIsApplying(false);
    }, 800);
  };

  const filteredData = useMemo(() => {
    return INITIAL_DEMO_DATA.filter((row) => {
      if (filters.branch !== "All Branch" && row.branch !== filters.branch) return false;
      if (filters.spoc !== "All SPOC / RM" && row.spoc !== filters.spoc) return false;
      if (filters.segment !== "All Segment" && row.segment !== filters.segment) return false;
      if (filters.clientSearch && !row.client.toLowerCase().includes(filters.clientSearch.toLowerCase())) return false;
      if (filters.minSales && row.sales < parseInt(filters.minSales)) return false;
      return true;
    });
  }, [filters]);

  const metrics = useMemo(() => {
    const totalRevenue = filteredData.reduce((acc, curr) => acc + curr.sales, 0);
    
    const branchSales = filteredData.reduce((acc, curr) => {
      acc[curr.branch] = (acc[curr.branch] || 0) + curr.sales;
      return acc;
    }, {} as Record<string, number>);
    const topBranch = Object.entries(branchSales).sort((a, b) => b[1] - a[1])[0] || ["-", 0];

    const spocSales = filteredData.reduce((acc, curr) => {
      acc[curr.spoc] = (acc[curr.spoc] || 0) + curr.sales;
      return acc;
    }, {} as Record<string, number>);
    const topSpoc = Object.entries(spocSales).sort((a, b) => b[1] - a[1])[0] || ["-", 0];

    const segmentSales = filteredData.reduce((acc, curr) => {
      acc[curr.segment] = (acc[curr.segment] || 0) + curr.sales;
      return acc;
    }, {} as Record<string, number>);
    const topSegment = Object.entries(segmentSales).sort((a, b) => b[1] - a[1])[0] || ["-", 0];

    const activeClients = new Set(filteredData.map(d => d.client)).size;
    const activeSpocs = new Set(filteredData.map(d => d.spoc)).size;

    return {
      totalRevenue,
      topBranch: topBranch[0],
      topBranchVal: topBranch[1],
      topSpoc: topSpoc[0],
      topSpocVal: topSpoc[1],
      topSegment: topSegment[0],
      topSegmentVal: topSegment[1],
      activeClients,
      activeSpocs,
    };
  }, [filteredData]);

  const spocData = useMemo(() => {
    const salesBySpoc = filteredData.reduce((acc, curr) => {
      acc[curr.spoc] = (acc[curr.spoc] || 0) + curr.sales;
      return acc;
    }, {} as Record<string, number>);
    
    const totalSales = Object.values(salesBySpoc).reduce((a, b) => a + b, 0) || 1;
    const colors = ["#1565d8", "#107c41", "#d97706", "#7c3aed", "#db2777"];
    
    return Object.entries(salesBySpoc)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, value], idx) => ({
        name,
        value,
        color: colors[idx % colors.length],
        percent: `${Math.round((value / totalSales) * 100)}%`,
      }));
  }, [filteredData]);

  const clientData = useMemo(() => {
    const salesByClient = filteredData.reduce((acc, curr) => {
      acc[curr.client] = (acc[curr.client] || 0) + curr.sales;
      return acc;
    }, {} as Record<string, number>);
    
    const totalSales = Object.values(salesByClient).reduce((a, b) => a + b, 0) || 1;
    const colors = ["#1565d8", "#107c41", "#d97706", "#7c3aed", "#db2777"];
    
    return Object.entries(salesByClient)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, value], idx) => ({
        name,
        value,
        color: colors[idx % colors.length],
        percent: `${Math.round((value / totalSales) * 100)}%`,
      }));
  }, [filteredData]);

  const segmentBars = useMemo(() => {
    const salesBySegment = filteredData.reduce((acc, curr) => {
      acc[curr.segment] = (acc[curr.segment] || 0) + curr.sales;
      return acc;
    }, {} as Record<string, number>);

    const maxSales = Math.max(...Object.values(salesBySegment), 1);
    const colors = ["#1565d8", "#107c41", "#d97706", "#7c3aed", "#0891b2", "#475569", "#db2777", "#0f766e"];
    
    return Object.entries(salesBySegment)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, val], idx) => ({
        name,
        val,
        color: colors[idx % colors.length],
        height: `${Math.max(5, Math.round((val / maxSales) * 100))}%`,
      }));
  }, [filteredData]);

  const formatRupee = (num: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(num);

  const metricCards = [
    {
      label: "Total Revenue",
      value: formatRupee(metrics.totalRevenue),
      sub: "Filtered sales total",
      gradient: "linear-gradient(135deg, #1a7fe8 0%, #38b6ff 100%)",
      shadow: "rgba(26,127,232,0.35)",
      icon: (
        <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6 opacity-90">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
        </svg>
      ),
    },
    {
      label: "Top Branch",
      value: metrics.topBranch,
      sub: formatRupee(metrics.topBranchVal),
      gradient: "linear-gradient(135deg, #0f6b32 0%, #1cb054 100%)",
      shadow: "rgba(15,107,50,0.35)",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 opacity-90">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      ),
    },
    {
      label: "Top SPOC / RM",
      value: metrics.topSpoc,
      sub: formatRupee(metrics.topSpocVal),
      gradient: "linear-gradient(135deg, #b45309 0%, #d97706 50%, #f59e0b 100%)",
      shadow: "rgba(180,83,9,0.35)",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 opacity-90">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 4a3 3 0 1 1-3 3 3 3 0 0 1 3-3zm0 14.2a7.2 7.2 0 0 1-6-3.22c.03-2 4-3.1 6-3.1s5.97 1.1 6 3.1a7.2 7.2 0 0 1-6 3.22z"/>
        </svg>
      ),
    },
    {
      label: "Top Segment",
      value: metrics.topSegment,
      sub: formatRupee(metrics.topSegmentVal),
      gradient: "linear-gradient(135deg, #5b21b6 0%, #7c3aed 50%, #a78bfa 100%)",
      shadow: "rgba(91,33,182,0.35)",
      icon: (
        <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6 opacity-90">
          <path d="M11 2a2 2 0 0 0-2 2v4H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4V4a2 2 0 0 0-2-2z"/>
        </svg>
      ),
    },
    {
      label: "Active Clients",
      value: String(metrics.activeClients),
      sub: "After filter",
      gradient: "linear-gradient(135deg, #0e7490 0%, #0891b2 50%, #22d3ee 100%)",
      shadow: "rgba(14,116,144,0.35)",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 opacity-90">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
    },
    {
      label: "Active SPOC/RM",
      value: String(metrics.activeSpocs),
      sub: "After filter",
      gradient: "linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)",
      shadow: "rgba(30,41,59,0.35)",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 opacity-90">
          <circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/>
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col flex-1 w-full min-h-screen overflow-x-hidden" style={{ background: "#f4f6fb" }}>
      
      {/* Hero + Filters */}
      <Hero onApplyFilters={handleApplyFilters} isApplying={isApplying} />

      {/* Loading Overlay */}
      {isApplying && (
        <div className="fixed inset-0 bg-white/50 backdrop-blur-[2px] z-40 flex items-center justify-center">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xl flex flex-col items-center">
            <svg className="animate-spin h-8 w-8 text-blue-600 mb-3" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="text-xs font-bold text-slate-800">Recomputing Ingestion Layers...</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full px-4 md:px-6 pb-12 mt-6">

        {/* METRIC CARDS ROW */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {metricCards.map((card, idx) => (
            <div key={idx}
              className="rounded-2xl p-4 text-white relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300 cursor-default"
              style={{ background: card.gradient, boxShadow: `0 8px 24px -4px ${card.shadow}` }}
            >
              <div className="absolute top-0 right-0 w-16 h-16 rounded-bl-full pointer-events-none" style={{ background: "rgba(255,255,255,0.07)" }} />
              <div className="flex items-start justify-between mb-3">
                <span className="text-[9px] font-bold text-white/80 uppercase tracking-widest leading-tight">{card.label}</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.15)" }}>
                  {card.icon}
                </div>
              </div>
              <div className="text-lg md:text-xl font-extrabold tracking-tight font-mono leading-tight mb-0.5 truncate">
                {card.value}
              </div>
              <div className="text-[9px] text-white/70 font-semibold tracking-wide">{card.sub}</div>
            </div>
          ))}
        </div>

        {/* CHARTS ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
          
          {/* Revenue by Segment — Bar Chart */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,56,168,0.06)] p-5">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <svg viewBox="0 0 20 20" fill="#1565d8" className="w-4.5 h-4.5">
                  <path d="M12 9a1 1 0 1 0-2 0v3a1 1 0 0 0 1 1h3a1 1 0 1 0 0-2h-2V9Z"/>
                  <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm6-8a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" clipRule="evenodd"/>
                </svg>
                Revenue by Segment
              </h3>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">INR</span>
            </div>

            <div className="flex items-end gap-2.5 h-52 px-2 border-b border-slate-100 pb-1">
              {segmentBars.map((bar) => (
                <div key={bar.name} className="flex-1 flex flex-col items-center group cursor-pointer">
                  <div className="w-full flex flex-col justify-end" style={{ height: "180px" }}>
                    <div
                      className="w-full rounded-t-md transition-all duration-500 group-hover:brightness-110"
                      style={{ height: bar.height, background: bar.color, minHeight: "4px" }}
                    />
                  </div>
                  <span className="text-[8px] font-bold text-slate-400 mt-1.5 truncate w-full text-center">{bar.name}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[9px] font-bold text-slate-400 font-mono">
              <span>₹0</span><span>...</span>
            </div>
          </div>

          {/* Branch Contribution — Donut */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,56,168,0.06)] p-5 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <svg viewBox="0 0 20 20" fill="#107c41" className="w-4.5 h-4.5">
                  <path fillRule="evenodd" d="M12.5 3a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0V4.56L12.28 9.28a.75.75 0 1 1-1.06-1.06L15.94 3.5h-2.69a.75.75 0 0 1-.75-.75ZM2 10a8 8 0 1 1 16 0 8 8 0 0 1-16 0Zm8-5.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z" clipRule="evenodd"/>
                </svg>
                Branch Contribution
              </h3>
            </div>

            <div className="flex-1 flex items-center justify-center">
              <div className="relative flex items-center gap-8">
                {/* Donut */}
                <div className="relative flex items-center justify-center">
                  <svg className="w-44 h-44 -rotate-90" viewBox="0 0 36 36">
                    <circle stroke="#f1f5f9" strokeWidth="3.5" fill="none" r="15.5" cx="18" cy="18" />
                    <circle stroke="#1565d8" strokeWidth="3.5" strokeDasharray="85 15" strokeDashoffset="0" strokeLinecap="round" fill="none" r="15.5" cx="18" cy="18" />
                    <circle stroke="#107c41" strokeWidth="3.5" strokeDasharray="10 90" strokeDashoffset="-85" strokeLinecap="round" fill="none" r="15.5" cx="18" cy="18" />
                    <circle stroke="#d97706" strokeWidth="3.5" strokeDasharray="5 95" strokeDashoffset="-95" strokeLinecap="round" fill="none" r="15.5" cx="18" cy="18" />
                  </svg>
                  <div className="absolute flex flex-col items-center text-center">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Top Branch</span>
                    <span className="text-xl font-black text-slate-800 font-mono truncate max-w-[120px]">{metrics.topBranch}</span>
                    <span className="text-[9px] rounded bg-blue-50 px-1.5 py-0.5 text-blue-600 border border-blue-100 font-bold mt-1 truncate max-w-[120px]">{formatRupee(metrics.topBranchVal)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECOND ROW — SPOC, Segment, Top Clients */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">

          {/* Top SPOC */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,56,168,0.06)] p-5">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center gap-2">
              <svg viewBox="0 0 20 20" fill="#1565d8" className="w-4.5 h-4.5">
                <path d="M10 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 14.5a3.5 3.5 0 0 1 7 0V16H1v-1.5ZM3 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/>
              </svg>
              Top SPOC / RM
            </h3>
            <div className="flex flex-col gap-3.5">
              {spocData.map((item) => (
                <div key={item.name} className="group">
                  <div className="flex justify-between items-center text-[11px] font-semibold mb-1">
                    <span className="text-slate-700 group-hover:text-slate-900">{item.name}</span>
                    <span className="text-slate-500 font-mono font-bold">{formatRupee(item.value)}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: item.percent, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="h-px bg-slate-100 my-4" />
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase text-center">Sales Leaderboard index</p>
          </div>

          {/* Segment Mix */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,56,168,0.06)] p-5">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center gap-2">
              <svg viewBox="0 0 20 20" fill="#7c3aed" className="w-4.5 h-4.5">
                <path d="M12 9a1 1 0 1 0-2 0v3a1 1 0 0 0 1 1h3a1 1 0 1 0 0-2h-2V9Z"/>
                <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm6-8a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" clipRule="evenodd"/>
              </svg>
              Segment Mix Percentage
            </h3>
            <div className="flex items-center justify-center py-2">
              <div className="relative">
                <svg className="w-36 h-36 -rotate-90" viewBox="0 0 36 36">
                  <circle stroke="#f1f5f9" strokeWidth="5" fill="none" r="14" cx="18" cy="18" />
                  <circle stroke="#1565d8" strokeWidth="5" strokeDasharray="70 30" strokeDashoffset="0" strokeLinecap="round" fill="none" r="14" cx="18" cy="18" />
                  <circle stroke="#107c41" strokeWidth="5" strokeDasharray="20 80" strokeDashoffset="-70" strokeLinecap="round" fill="none" r="14" cx="18" cy="18" />
                  <circle stroke="#d97706" strokeWidth="5" strokeDasharray="10 90" strokeDashoffset="-90" strokeLinecap="round" fill="none" r="14" cx="18" cy="18" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[9px] font-bold text-slate-400 uppercase truncate max-w-[80px]">{metrics.topSegment}</span>
                  <span className="text-xl font-black text-slate-800 font-mono">Top</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-3 text-[11px] font-semibold">
              {segmentBars.slice(0,3).map((l) => (
                <div key={l.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                    <span className="text-slate-600 truncate max-w-[120px]">{l.name}</span>
                  </div>
                  <span className="font-mono font-bold text-slate-700">{formatRupee(l.val)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Clients */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,56,168,0.06)] p-5">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center gap-2">
              <svg viewBox="0 0 20 20" fill="#1565d8" className="w-4.5 h-4.5">
                <path d="M10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM10 12c-2.4 0-4.5.9-6 2.4V16h12v-1.6A8 8 0 0 0 10 12z"/>
              </svg>
              Top Clients
            </h3>
            <div className="flex flex-col gap-3.5">
              {clientData.map((item) => (
                <div key={item.name} className="group">
                  <div className="flex justify-between items-center text-[10px] font-semibold mb-1">
                    <span className="text-slate-700 group-hover:text-slate-900 truncate max-w-[150px]">{item.name}</span>
                    <span className="text-slate-500 font-mono font-bold shrink-0 ml-1">{formatRupee(item.value)}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: item.percent, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="h-px bg-slate-100 my-4" />
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase text-center">Client contributions matrix</p>
          </div>
        </div>

        {/* CLIENT DETAIL TABLE */}
        <ClientTable data={filteredData} />

      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-100 py-4">
        <div className="px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600/60" />
            Expression 360 Services India Limited • Revenue Analytics Portal
          </div>
          <div>System status: <span className="text-emerald-500 font-bold">ONLINE</span> • Ingest API Secure</div>
        </div>
      </footer>
    </div>
  );
}
