"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactDOM from "react-dom";

interface HeroProps {
  onApplyFilters: (filters: {
    branch: string;
    spoc: string;
    segment: string;
    clientSearch: string;
    minSales: string;
  }) => void;
  isApplying: boolean;
}

// ── Portal Dropdown ──────────────────────────────────────────────────────────
// Renders directly on document.body so it escapes ALL stacking contexts.
// Tracks scroll + resize so the panel always stays aligned with the trigger.
function PortalDropdown({
  anchorRef,
  isOpen,
  onClose,
  children,
}: {
  anchorRef: React.RefObject<HTMLElement | null>;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null);

  const measure = useCallback(() => {
    if (anchorRef.current) {
      const r = anchorRef.current.getBoundingClientRect();
      setPos({ top: r.bottom + 6, left: r.left, width: r.width });
    }
  }, [anchorRef]);

  useEffect(() => {
    if (!isOpen) { setPos(null); return; }
    measure();
    window.addEventListener("scroll", measure, true);
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure, true);
      window.removeEventListener("resize", measure);
    };
  }, [isOpen, measure]);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (anchorRef.current && !anchorRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen, anchorRef, onClose]);

  if (!isOpen || !pos) return null;

  return ReactDOM.createPortal(
    <div
      style={{
        position: "fixed",
        top: pos.top,
        left: pos.left,
        width: pos.width,
        zIndex: 99999,
        background: "#0b2460",
        borderRadius: "12px",
        border: "1px solid rgba(255,255,255,0.12)",
        padding: "6px",
        boxShadow: "0 20px 60px -8px rgba(0,0,0,0.55)",
      }}
    >
      {children}
    </div>,
    document.body
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
export default function Hero({ onApplyFilters, isApplying }: HeroProps) {
  const [selectedCompany, setSelectedCompany] = useState("Expression 360 Services Inc");
  const [selectedMonth, setSelectedMonth] = useState("April 2026");
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isMonthOpen, setIsMonthOpen] = useState(false);

  const [branch, setBranch] = useState("All Branch");
  const [spoc, setSpoc] = useState("All SPOC / RM");
  const [segment, setSegment] = useState("All Segment");
  const [clientSearch, setClientSearch] = useState("");
  const [minSales, setMinSales] = useState("0");

  const [uploadState, setUploadState] = useState<"idle" | "uploading" | "success">("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const companyBtnRef = useRef<HTMLButtonElement>(null);
  const monthBtnRef = useRef<HTMLButtonElement>(null);

  const companies = [
    "Expression 360 Services Inc",
    "Expression 360 Event Div",
    "E360 International Solutions",
  ];
  const months = ["March 2026", "April 2026", "May 2026", "June 2026"];
  const branches = ["All Branch", "Mumbai", "Delhi", "Kolkata", "Bangalore"];
  const spocs = ["All SPOC / RM", "Sandeep Ji", "Aditi Bose", "Alankrita", "Ashutosh", "Ajay Ji"];
  const segments = [
    "All Segment", "Event", "Creative Retainer",
    "PRINT/TV/RADIO", "OOH", "Social Media", "Content / Films",
  ];

  const triggerSimulation = (name: string) => {
    setFileName(name);
    setUploadState("uploading");
    setUploadProgress(0);
    const iv = setInterval(() => {
      setUploadProgress((p) => {
        if (p >= 100) { clearInterval(iv); setUploadState("success"); return 100; }
        return p + Math.floor(Math.random() * 15) + 8;
      });
    }, 150);
  };

  const resetIngestion = () => {
    setUploadState("idle"); setUploadProgress(0); setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleApply = () => onApplyFilters({ branch, spoc, segment, clientSearch, minSales });

  const glassStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
  };

  const menuItemStyle = (active: boolean): React.CSSProperties => ({
    display: "block",
    width: "100%",
    textAlign: "left",
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
    border: "none",
    background: active ? "rgba(255,255,255,0.18)" : "transparent",
    color: active ? "#ffffff" : "rgba(186,213,255,0.9)",
    transition: "background 0.15s",
  });

  return (
    <div className="w-full">
      {/* ── BLUE GRADIENT BANNER ── */}
      <div
        className="w-full px-6 md:px-8 pt-8 pb-28 relative"
        style={{ background: "linear-gradient(110deg, #0c3585 0%, #1460d0 45%, #0ea0e3 100%)" }}
      >
        {/* Decorative radial glow */}
        <div
          className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full pointer-events-none opacity-25"
          style={{ background: "radial-gradient(circle, #60c8ff 0%, transparent 65%)", transform: "translate(35%, -35%)" }}
        />

        <div className="relative" style={{ zIndex: 10 }}>
          {/* Title */}
          <h1 className="text-white font-bold text-lg md:text-2xl mb-1 leading-snug">
            Expression 360 Services India Limited - Revenue Dashboard
          </h1>
          <p className="text-blue-100/90 text-xs mb-7 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            Excel upload karte hi dashboard automatically clean data se refresh hoga. Summary sheet ignore rahegi.
          </p>

          {/* Controls grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">

            {/* Company Name */}
            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-blue-100 uppercase tracking-widest mb-1.5">
                Company Name
              </label>
              <button
                ref={companyBtnRef}
                onClick={() => { setIsCompanyOpen(!isCompanyOpen); setIsMonthOpen(false); }}
                className="w-full flex items-center gap-2 text-left rounded-xl border border-white/25 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-all outline-none"
                style={glassStyle}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-blue-200 shrink-0">
                  <path fillRule="evenodd" d="M4 16.5v-9a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-.75.75H4.75a.75.75 0 0 1-.75-.75Zm3-6a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 3a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm6-3a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 3a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
                </svg>
                <span className="truncate flex-1">{selectedCompany}</span>
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-blue-200 shrink-0"
                  style={{ transform: isCompanyOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                  <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
              </button>

              <PortalDropdown anchorRef={companyBtnRef} isOpen={isCompanyOpen} onClose={() => setIsCompanyOpen(false)}>
                {companies.map((c) => (
                  <button
                    key={c}
                    style={menuItemStyle(selectedCompany === c)}
                    onMouseDown={(e) => { e.preventDefault(); setSelectedCompany(c); setIsCompanyOpen(false); }}
                    onMouseEnter={(e) => { if (selectedCompany !== c) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
                    onMouseLeave={(e) => { if (selectedCompany !== c) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                  >{c}</button>
                ))}
              </PortalDropdown>
            </div>

            {/* Dashboard Month */}
            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-blue-100 uppercase tracking-widest mb-1.5">
                Dashboard Month
              </label>
              <button
                ref={monthBtnRef}
                onClick={() => { setIsMonthOpen(!isMonthOpen); setIsCompanyOpen(false); }}
                className="w-full flex items-center gap-2 text-left rounded-xl border border-white/25 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-all outline-none"
                style={glassStyle}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-blue-200 shrink-0">
                  <path fillRule="evenodd" d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2Zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75Z" clipRule="evenodd" />
                </svg>
                <span className="flex-1">{selectedMonth}</span>
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-blue-200 shrink-0"
                  style={{ transform: isMonthOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                  <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
              </button>

              <PortalDropdown anchorRef={monthBtnRef} isOpen={isMonthOpen} onClose={() => setIsMonthOpen(false)}>
                {months.map((m) => (
                  <button
                    key={m}
                    style={menuItemStyle(selectedMonth === m)}
                    onMouseDown={(e) => { e.preventDefault(); setSelectedMonth(m); setIsMonthOpen(false); }}
                    onMouseEnter={(e) => { if (selectedMonth !== m) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
                    onMouseLeave={(e) => { if (selectedMonth !== m) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                  >{m}</button>
                ))}
              </PortalDropdown>
            </div>

            {/* Upload Excel */}
            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-blue-100 uppercase tracking-widest mb-1.5">
                Upload Monthly Excel
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center gap-2 cursor-pointer rounded-xl border border-white/25 px-3 py-[9px] text-xs font-semibold text-white hover:bg-white/10 transition-all"
                style={glassStyle}
              >
                <input ref={fileInputRef} type="file" onChange={(e) => { if (e.target.files?.[0]) triggerSimulation(e.target.files[0].name); }} accept=".xlsx,.xls" className="hidden" />
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-blue-200 shrink-0">
                  <path d="M9.25 13.25a.75.75 0 0 0 1.5 0V4.636l2.955 3.129a.75.75 0 0 0 1.09-1.03l-4.25-4.5a.75.75 0 0 0-1.09 0l-4.25 4.5a.75.75 0 1 0 1.09 1.03L9.25 4.636v8.614Z" />
                  <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
                </svg>
                <button type="button" className="rounded-lg bg-white text-blue-700 px-2.5 py-1 text-[10px] font-bold shadow-sm shrink-0" onClick={(e) => e.stopPropagation()}>
                  Choose File
                </button>
                <span className="truncate text-blue-100/75 font-normal text-[11px]">{fileName || "No file chosen"}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="md:col-span-3 flex gap-2">
              <button
                onClick={() => triggerSimulation("revenue_dump_april_2026.xlsx")}
                disabled={uploadState === "uploading"}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-50 px-4 py-2.5 text-xs font-bold text-blue-700 shadow-md transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-60"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 shrink-0">
                  <path d="M9.25 13.25a.75.75 0 0 0 1.5 0V4.636l2.955 3.129a.75.75 0 0 0 1.09-1.03l-4.25-4.5a.75.75 0 0 0-1.09 0l-4.25 4.5a.75.75 0 1 0 1.09 1.03L9.25 4.636v8.614Z" />
                  <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
                </svg>
                Upload / Refresh
              </button>
              <button
                onClick={resetIngestion}
                className="flex items-center gap-1.5 rounded-xl border border-white/25 px-3 py-2.5 text-xs font-bold text-white transition-all hover:bg-white/10"
                style={glassStyle}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 shrink-0">
                  <path fillRule="evenodd" d="M15.312 11.424a5.5 5.5 0 0 1-9.201 2.466l-.012-.01a.75.75 0 0 1 1.05-1.08l.007.006a4 4 0 1 0 6.678-2.606 4.001 4.001 0 0 0-6.678-1.564l.006.007a.75.75 0 0 1-1.08 1.05l-.01-.012a5.5 5.5 0 1 1 9.218 1.743Z" clipRule="evenodd" />
                </svg>
                <span className="hidden sm:inline">Reset Demo Data</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── WHITE FILTER CARD — floats over the banner ── */}
      <div className="px-4 md:px-6 -mt-14" style={{ position: "relative", zIndex: 20 }}>
        <div className="bg-white rounded-2xl shadow-[0_8px_40px_-8px_rgba(0,56,168,0.15)] border border-slate-100/80 p-4 md:p-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 items-end">

            {/* Branch */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-blue-500">
                  <path fillRule="evenodd" d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a13.906 13.906 0 0 0 .736-.375 29.265 29.265 0 0 0 3.597-2.122c1.785-1.232 3.833-2.966 3.833-6.428 0-4.847-4.017-7.338-8.49-7.338-4.472 0-8.49 2.491-8.49 7.338 0 3.462 2.048 5.196 3.833 6.428a29.277 29.277 0 0 0 3.603 2.126 14.12 14.12 0 0 0 .736.374l.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" clipRule="evenodd" />
                </svg>
                Branch
              </label>
              <select value={branch} onChange={(e) => setBranch(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all appearance-none cursor-pointer">
                {branches.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            {/* SPOC / RM */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-blue-500">
                  <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-5.5-2.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM10 12a5.99 5.99 0 0 0-4.793 2.39A6.48 6.48 0 0 0 10 16.5a6.48 6.48 0 0 0 4.793-2.11A5.99 5.99 0 0 0 10 12Z" clipRule="evenodd" />
                </svg>
                SPOC / RM
              </label>
              <select value={spoc} onChange={(e) => setSpoc(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all appearance-none cursor-pointer">
                {spocs.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Segment */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-blue-500">
                  <path fillRule="evenodd" d="M5.5 3A2.5 2.5 0 0 0 3 5.5v2.879a2.5 2.5 0 0 0 .732 1.767l6.5 6.5a2.5 2.5 0 0 0 3.536 0l2.878-2.878a2.5 2.5 0 0 0 0-3.536l-6.5-6.5A2.5 2.5 0 0 0 8.38 3H5.5ZM6 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                </svg>
                Segment / Product
              </label>
              <select value={segment} onChange={(e) => setSegment(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all appearance-none cursor-pointer">
                {segments.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Client Search */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-blue-500">
                  <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
                </svg>
                Client Search
              </label>
              <input type="text" placeholder="Type client name" value={clientSearch} onChange={(e) => setClientSearch(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 placeholder:font-normal" />
            </div>

            {/* Min Sales */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <span className="text-blue-500 font-bold text-[13px] leading-none">₹</span>
                Minimum Sales
              </label>
              <input type="number" value={minSales} onChange={(e) => setMinSales(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all font-mono" />
            </div>

            {/* Apply Filters */}
            <div>
              <button onClick={handleApply} disabled={isApplying}
                className="w-full rounded-xl px-4 py-[11px] text-xs font-bold text-white flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 shadow-md"
                style={{ background: "linear-gradient(135deg, #1460d0, #0ea0e3)" }}>
                {isApplying ? (
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : (
                  <>
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 shrink-0">
                      <path fillRule="evenodd" d="M2.628 1.601C5.028 1.206 7.49 1 10 1s4.973.206 7.372.601a.75.75 0 0 1 .628.74v2.288a2.25 2.25 0 0 1-.659 1.59l-4.682 4.683a2.25 2.25 0 0 0-.659 1.59v3.037c0 .684-.406 1.3-1.042 1.562l-1.9 1.9a.75.75 0 0 1-1.06 0l-1.91-1.9a1.75 1.75 0 0 1-1.041-1.562V11.75a2.25 2.25 0 0 0-.659-1.59L2.659 5.477A2.25 2.25 0 0 1 2 3.887V2.34a.75.75 0 0 1 .628-.739Z" clipRule="evenodd" />
                    </svg>
                    Apply Filters
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Progress */}
      {uploadState !== "idle" && (
        <div className="px-4 md:px-6 mt-4" style={{ position: "relative", zIndex: 50 }}>
          <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-lg">
            {uploadState === "uploading" ? (
              <div className="flex items-center gap-4">
                <div className="relative flex h-11 w-11 items-center justify-center shrink-0">
                  <svg className="absolute h-full w-full animate-spin" viewBox="0 0 36 36">
                    <circle stroke="#f1f5f9" strokeWidth="3" fill="none" r="16" cx="18" cy="18" />
                    <circle stroke="#1460d0" strokeWidth="3" strokeDasharray="100" strokeDashoffset={100 - uploadProgress} strokeLinecap="round" fill="none" r="16" cx="18" cy="18" transform="rotate(-90 18 18)" />
                  </svg>
                  <span className="text-[10px] font-bold text-slate-700 font-mono">{uploadProgress}%</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800">Parsing: <span className="font-mono text-blue-600">{fileName}</span></p>
                  <p className="text-xs text-slate-400 mt-0.5">Executing automated duplicate filters...</p>
                  <div className="mt-2 w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-150" style={{ width: `${uploadProgress}%`, background: "linear-gradient(90deg, #1460d0, #0ea0e3)" }} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 shrink-0">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4.13-5.69Z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Data Ingestion Successful!</p>
                    <p className="text-xs text-slate-400 mt-0.5">Completed sanitization — <span className="font-mono text-emerald-600">{fileName}</span></p>
                  </div>
                </div>
                <button onClick={resetIngestion} className="text-xs font-bold text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg px-3 py-1.5 transition-colors shrink-0">
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
