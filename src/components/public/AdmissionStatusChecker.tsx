import React, { useState } from "react";
import {
  Search,
  CheckCircle,
  Clock,
  XCircle,
  Printer,
  Sparkles,
  User,
  GraduationCap,
  Building2,
  FileCheck2,
  ShieldCheck,
  Phone,
  MapPin,
  Calendar,
  RefreshCw,
  Award
} from "lucide-react";
import { AdmissionApplication } from "../../types";

interface AdmissionStatusCheckerProps {
  isBn: boolean;
  admissions: AdmissionApplication[];
}

export const AdmissionStatusChecker: React.FC<AdmissionStatusCheckerProps> = ({
  isBn,
  admissions,
}) => {
  const [searchUsername, setSearchUsername] = useState("");
  const [selectedApp, setSelectedApp] = useState<AdmissionApplication | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = searchUsername.trim().toLowerCase();
    if (!query) return;

    const match = admissions.find(
      (a) =>
        a.username?.toLowerCase() === query ||
        a.studentName.toLowerCase().includes(query) ||
        a.phone.includes(query) ||
        a.id.toLowerCase() === query
    );

    setSelectedApp(match || null);
    setHasSearched(true);
  };

  const handleQuickSelect = (app: AdmissionApplication) => {
    setSearchUsername(app.username || app.studentName);
    setSelectedApp(app);
    setHasSearched(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-8 shadow-xl">
      {/* Search Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-teal-100 dark:bg-teal-950 text-[#0d9488] dark:text-teal-300 border border-teal-300 dark:border-teal-800">
          <ShieldCheck className="w-4 h-4 text-[#0d9488]" />
          {isBn ? "অনলাইন ভর্তি স্ট্যাটাস ট্র্যাকিং পোর্টাল" : "Online Admission Status Portal"}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-serif tracking-tight">
          {isBn ? "আপনার ইউজারনেম দিয়ে ভর্তি স্ট্যাটাস যাচাই করুন" : "Check Admission Status via Username"}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {isBn
            ? "আবেদন করার সময় নির্ধারিত বা স্বয়ংক্রিয়ভাবে প্রাপ্ত ইউজারনেম টাইপ করে সরাসরি ভর্তির কপি এবং অনুমোদন স্ট্যাটাস দেখুন।"
            : "Enter your custom or assigned username below to view your clean admission approval copy and instant status."}
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 pt-2">
          <div className="relative flex-1">
            <User className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              required
              value={searchUsername}
              onChange={(e) => setSearchUsername(e.target.value)}
              placeholder={
                isBn
                  ? "ইউজারনেম লিখুন (যেমন: fahim2026, tanvir.sabbit)"
                  : "Enter Username (e.g. fahim2026, sumaiya2026)"
              }
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium text-sm focus:ring-2 focus:ring-[#0d9488] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#0d9488] hover:bg-teal-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
          >
            <Search className="w-4 h-4" />
            <span>{isBn ? "স্ট্যাটাস দেখুন" : "Check Status"}</span>
          </button>
        </form>

        {/* Suggested Quick Usernames */}
        {admissions.length > 0 && (
          <div className="flex items-center justify-center gap-2 flex-wrap text-xs text-slate-500 pt-1">
            <span className="font-semibold">{isBn ? "নমুনা ইউজারনেম:" : "Sample Usernames:"}</span>
            {admissions.slice(0, 4).map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => handleQuickSelect(app)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950 text-slate-700 dark:text-slate-300 hover:text-[#0d9488] font-mono font-bold text-[11px] border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
              >
                @{app.username || app.studentName.toLowerCase().replace(/\s+/g, "")}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Section */}
      {hasSearched && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          {!selectedApp ? (
            <div className="text-center py-10 space-y-3 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-200 dark:border-rose-900 p-6">
              <XCircle className="w-12 h-12 text-rose-500 mx-auto" />
              <h3 className="text-lg font-bold text-rose-900 dark:text-rose-200 font-serif">
                {isBn ? "কোনো আবেদন পাওয়া যায়নি" : "No Admission Application Found"}
              </h3>
              <p className="text-xs text-rose-700 dark:text-rose-300 max-w-md mx-auto">
                {isBn
                  ? `"${searchUsername}" ইউজারনেম দিয়ে কোনো আবেদন খুঁজে পাওয়া যায়নি। অনুগ্রহ করে সঠিক ইউজারনেমটি টাইপ করুন অথবা নতুন আবেদন করুন।`
                  : `No application matched username "${searchUsername}". Please check spelling or submit a new form.`}
              </p>
            </div>
          ) : (
            /* Clean Admission Approval Copy / Application Slip */
            <div
              id="clean-admission-copy"
              className="bg-white dark:bg-slate-900 border-2 border-emerald-500 rounded-2xl p-6 sm:p-10 space-y-6 shadow-2xl text-slate-900 dark:text-slate-100 relative overflow-hidden"
            >
              {/* Background Watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-3 pointer-events-none select-none">
                <GraduationCap className="w-96 h-96 text-slate-900 dark:text-white" />
              </div>

              {/* College Official Header */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b-2 border-slate-200 dark:border-slate-700 pb-6 text-center sm:text-left">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#0d9488] text-white flex items-center justify-center font-extrabold text-2xl shadow-lg shrink-0">
                    BHS
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold tracking-widest uppercase text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded border border-emerald-300 dark:border-emerald-800">
                      OFFICIAL COLLEGE ADMISSION RECORD
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-serif mt-1">
                      {selectedApp.collegeName || (isBn ? "বাহুকা উচ্চ বিদ্যালয় ও কলেজ" : "Bahuka High School & College")}
                    </h1>
                    <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2 justify-center sm:justify-start flex-wrap mt-0.5">
                      <span>EIIN: 131220</span>
                      <span>•</span>
                      <span>School Code: 3765</span>
                      <span>•</span>
                      <span>Bahuka, Sirajganj Sadar, Sirajganj</span>
                    </p>
                  </div>
                </div>

                {/* Status Stamp */}
                <div className="shrink-0">
                  {selectedApp.status === "Approved" ? (
                    <div className="px-4 py-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-2 border-emerald-500 flex items-center gap-2 font-extrabold text-sm shadow-sm">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <span>{isBn ? "ভর্তি অনুমোদিত (APPROVED)" : "ADMISSION APPROVED"}</span>
                    </div>
                  ) : selectedApp.status === "Rejected" ? (
                    <div className="px-4 py-2 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border-2 border-rose-500 flex items-center gap-2 font-extrabold text-sm shadow-sm">
                      <XCircle className="w-5 h-5 text-rose-600" />
                      <span>{isBn ? "আবেদন বাতিল (REJECTED)" : "APPLICATION REJECTED"}</span>
                    </div>
                  ) : (
                    <div className="px-4 py-2 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border-2 border-amber-500 flex items-center gap-2 font-extrabold text-sm shadow-sm">
                      <Clock className="w-5 h-5 text-amber-600" />
                      <span>{isBn ? "প্রক্রিয়াধীন (PROCESSING)" : "AUTOMATICALLY RECEIVED"}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Automatic Processing & Submission Notice Box */}
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 flex items-start gap-3">
                <FileCheck2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <h4 className="font-extrabold text-emerald-950 dark:text-emerald-200 font-serif text-sm">
                    {isBn
                      ? "✓ স্বয়ংক্রিয় অনলাইন ভর্তি আবেদন প্রক্রিয়া সফলভাবে সম্পন্ন হয়েছে"
                      : "✓ Automatic Admission Application Completed & Registered"}
                  </h4>
                  <p className="text-emerald-800 dark:text-emerald-300 leading-relaxed">
                    {isBn
                      ? "এই আবেদন স্লিপটি প্রতিষ্ঠানের অনলাইন সার্ভারে সরাসরি নিবন্ধিত হয়েছে। শিক্ষার্থী তার নির্ধারিত ইউজারনেম ব্যবহার করে যেকোনো সময় এই অনুমোদন কপি প্রিন্ট করতে পারবেন।"
                      : "This admission copy has been automatically saved to the college database. Use your username anytime to access or print this document."}
                  </p>
                </div>
              </div>

              {/* Student Admission Particulars (CLEAN FORMAT - NO SERIAL NUMBER SHOWN AS PRIMARY TITLE) */}
              <div className="space-y-4 bg-slate-50 dark:bg-slate-800/80 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-serif flex items-center gap-2">
                    <User className="w-4 h-4 text-[#0d9488]" />
                    {isBn ? "শিক্ষার্থীর তথ্য বিবরণী (Applicant Credentials)" : "Applicant Credentials & Particulars"}
                  </h3>
                  <div className="text-xs font-mono font-bold text-[#0d9488] bg-teal-50 dark:bg-teal-950 px-2.5 py-1 rounded border border-teal-200 dark:border-teal-800">
                    Username: @{selectedApp.username || "student_user"}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">{isBn ? "প্রতিষ্ঠানের নাম:" : "Institution / College Name:"}</p>
                    <p className="font-extrabold text-slate-900 dark:text-white text-sm">
                      {selectedApp.collegeName || "Bahuka High School & College"}
                    </p>
                  </div>

                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">{isBn ? "শিক্ষার্থীর নাম:" : "Student Name:"}</p>
                    <p className="font-extrabold text-slate-900 dark:text-white text-sm">{selectedApp.studentName}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">{isBn ? "ইউজারনেম (Username):" : "Student Username:"}</p>
                    <p className="font-mono font-bold text-[#0d9488] text-sm">@{selectedApp.username || "N/A"}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">{isBn ? "আবেদনকৃত শ্রেণি ও বিভাগ:" : "Applied Class & Group:"}</p>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {selectedApp.appliedClass} ({selectedApp.group || "General"})
                    </p>
                  </div>

                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">{isBn ? "পিতার নাম:" : "Father's Name:"}</p>
                    <p className="font-bold text-slate-900 dark:text-white">{selectedApp.fatherName}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">{isBn ? "মাতার নাম:" : "Mother's Name:"}</p>
                    <p className="font-bold text-slate-900 dark:text-white">{selectedApp.motherName || "Not Specified"}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">{isBn ? "মোবাইল নম্বর:" : "Contact Mobile:"}</p>
                    <p className="font-bold text-slate-900 dark:text-white">{selectedApp.phone || "Not Provided"}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">{isBn ? "বর্তমান ঠিকানা:" : "Address:"}</p>
                    <p className="font-bold text-slate-900 dark:text-white">{selectedApp.address}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">{isBn ? "আবেদনের সময়কাল:" : "Submitted Date:"}</p>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {new Date(selectedApp.submittedAt || Date.now()).toLocaleString()}
                    </p>
                  </div>
                </div>

                {selectedApp.adminComment && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {isBn ? "প্রশাসনিক মন্তব্য / সীট বরাদ্দ বিবরণী:" : "Admin Remarks & Class Allocation:"}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 italic bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 mt-1">
                      "{selectedApp.adminComment}"
                    </p>
                  </div>
                )}
              </div>

              {/* Official Signatures Block for Print */}
              <div className="pt-10 flex items-end justify-between text-center text-xs font-bold text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800">
                <div className="space-y-1">
                  <div className="w-36 border-b border-slate-400 dark:border-slate-600 mx-auto"></div>
                  <p>{isBn ? "শিক্ষার্থী / অভিভাবকের স্বাক্ষর" : "Applicant / Guardian Sign"}</p>
                </div>
                <div className="space-y-1">
                  <span className="inline-block px-3 py-1 bg-teal-100 text-[#0d9488] rounded-full text-[10px] font-extrabold uppercase mb-1">
                    VERIFIED & APPROVED
                  </span>
                  <div className="w-40 border-b border-slate-400 dark:border-slate-600 mx-auto"></div>
                  <p>{isBn ? "প্রধান শিক্ষক ও ভর্তি কমিটি" : "Headmaster & Admission Desk"}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800 no-print">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedApp(null);
                    setHasSearched(false);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{isBn ? "অন্যান্য স্ট্যাটাস দেখুন" : "Search Another Username"}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg cursor-pointer transition-all hover:scale-102"
                >
                  <Printer className="w-4 h-4 text-emerald-400" />
                  <span>{isBn ? "অনুমোদন কপি প্রিন্ট / ডাউনলোড করুন" : "Print Official Approval Copy"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
