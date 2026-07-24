import React from "react";
import { School, MapPin, Phone, Mail, ShieldCheck, Eye } from "lucide-react";
import { SchoolInfo, VisitorStats } from "../../types";

interface FooterProps {
  schoolInfo: SchoolInfo;
  visitorStats?: VisitorStats;
  isBn: boolean;
  onSelectRole?: (role: any) => void;
  setActiveSection?: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  schoolInfo,
  visitorStats = { liveNow: 12, today: 142, yesterday: 180, monthly: 3892, total: 184500 },
  isBn,
  onSelectRole,
  setActiveSection,
}) => {
  return (
    <footer className="bg-[#f8fafc] dark:bg-slate-900 border-t border-[#e2e8f0] dark:border-slate-800 text-slate-600 dark:text-slate-300 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-b border-[#e2e8f0] dark:border-slate-800">
        {/* Col 1: School Identity */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-[#0d9488] text-white flex items-center justify-center font-bold text-sm shrink-0">
              BHS
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm leading-tight">
                {isBn ? schoolInfo.bnName : schoolInfo.name}
              </h3>
              <p className="text-[11px] text-[#0d9488] font-bold">
                EIIN: {schoolInfo.eiin} | Code: {schoolInfo.code}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            {isBn
              ? "১৯৬৭ সালে প্রতিষ্ঠিত সিরাজগঞ্জ সদরের অন্যতম শীর্ষ মাধ্যমিক শিক্ষা প্রতিষ্ঠান।"
              : "Premier secondary education institution established in 1967 at Sirajganj Sadar, Bangladesh."}
          </p>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
            <p className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0d9488] shrink-0" />
              <span>{schoolInfo.address}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0d9488] shrink-0" />
              <a href={`mailto:${schoolInfo.email}`} className="text-[#0d9488] hover:underline font-semibold">
                {schoolInfo.email}
              </a>
            </p>
          </div>
        </div>

        {/* Col 2: Quick Navigation Links */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3 border-l-2 border-[#0d9488] pl-2">
            {isBn ? "গুরুত্বপূর্ণ লিংক" : "Quick Navigation"}
          </h4>
          <ul className="space-y-1.5 text-[11px]">
            <li>
              <button
                onClick={() => {
                  if (onSelectRole) onSelectRole("public");
                  if (setActiveSection) setActiveSection("home");
                }}
                className="hover:text-[#0d9488] transition-colors cursor-pointer"
              >
                {isBn ? "ওভারভিউ" : "Overview"}
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  if (onSelectRole) onSelectRole("public");
                  if (setActiveSection) setActiveSection("gallery");
                }}
                className="hover:text-[#0d9488] transition-colors cursor-pointer"
              >
                {isBn ? "গ্যালারি" : "Campus Gallery"}
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  if (onSelectRole) onSelectRole("public");
                  if (setActiveSection) setActiveSection("admission");
                }}
                className="hover:text-[#0d9488] transition-colors cursor-pointer"
              >
                {isBn ? "ভর্তি সংক্রান্ত তথ্য" : "Admission Info & Guidelines"}
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  if (onSelectRole) onSelectRole("public");
                  if (setActiveSection) setActiveSection("contact");
                }}
                className="hover:text-[#0d9488] transition-colors cursor-pointer"
              >
                {isBn ? "যোগাযোগ" : "Contact Details"}
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Quick Portal Login Buttons */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3 border-l-2 border-teal-500 pl-2">
            {isBn ? "পোর্টাল প্রবেশ" : "Portal Access"}
          </h4>
          <div className="space-y-1.5 text-[11px]">
            <button
              onClick={() => {
                if (onSelectRole) onSelectRole("admin");
                if (setActiveSection) setActiveSection("portal");
              }}
              className="w-full text-left p-1.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0d9488] transition-colors flex items-center justify-between cursor-pointer"
            >
              <span className="font-semibold text-slate-800 dark:text-slate-200">Admin Dashboard</span>
              <span className="text-[9px] bg-[#0d9488] text-white px-1.5 py-0.5 rounded font-bold">Access</span>
            </button>
            <button
              onClick={() => {
                if (onSelectRole) onSelectRole("teacher");
                if (setActiveSection) setActiveSection("portal");
              }}
              className="w-full text-left p-1.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0d9488] transition-colors flex items-center justify-between cursor-pointer"
            >
              <span className="font-semibold text-slate-800 dark:text-slate-200">Teacher Portal</span>
              <span className="text-[9px] bg-teal-100 dark:bg-teal-950 text-[#0d9488] dark:text-teal-300 px-1.5 py-0.5 rounded font-bold">Faculty</span>
            </button>
            <button
              onClick={() => {
                if (onSelectRole) onSelectRole("student");
                if (setActiveSection) setActiveSection("portal");
              }}
              className="w-full text-left p-1.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0d9488] transition-colors flex items-center justify-between cursor-pointer"
            >
              <span className="font-semibold text-slate-800 dark:text-slate-200">Student Portal</span>
              <span className="text-[9px] bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded font-bold">Student</span>
            </button>
          </div>
        </div>

        {/* Col 4: Live Analytics */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3 border-l-2 border-emerald-500 pl-2 flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-[#0d9488]" />
            {isBn ? "লাইভ এনালিটিক্স" : "Live Analytics"}
          </h4>
          <div className="bg-white dark:bg-slate-800 p-2.5 rounded-md border border-slate-200 dark:border-slate-700 space-y-1 text-[11px]">
            <div className="flex justify-between items-center pb-1 border-b border-slate-100 dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping"></span>
                Active Online
              </span>
              <span className="font-bold text-[#0d9488]">{visitorStats.liveNow} Users</span>
            </div>
            <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
              <span>Today</span>
              <span className="font-mono font-bold">{visitorStats.today}</span>
            </div>
            <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
              <span>Monthly</span>
              <span className="font-mono font-bold">{visitorStats.monthly.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Line */}
      <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 gap-2">
        <div>
          Bahuka-6700, Sirajganj Sadar, Sirajganj, Bangladesh •{" "}
          <a href={`mailto:${schoolInfo.email}`} className="text-[#0d9488] font-bold hover:underline">
            {schoolInfo.email}
          </a>
        </div>
        <div className="flex items-center gap-1">
          <span>System Status:</span>
          <span className="text-emerald-600 font-bold dark:text-emerald-400">● Secure</span>
          <span>• ERP Version 4.2.0</span>
        </div>
      </div>
    </footer>
  );
};
