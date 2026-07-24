import React, { useState } from "react";
import {
  Users,
  Award,
  Calendar,
  CreditCard,
  Send,
  CheckCircle,
  FileText,
  Clock,
  Phone,
} from "lucide-react";
import { Student, StudentResult, FeeRecord, Notice } from "../../types";

interface ParentPortalProps {
  students: Student[];
  results: StudentResult[];
  feeRecords: FeeRecord[];
  notices: Notice[];
  isBn: boolean;
}

export const ParentPortal: React.FC<ParentPortalProps> = ({
  students,
  results,
  feeRecords,
  notices,
  isBn,
}) => {
  const [selectedChildId, setSelectedChildId] = useState(students[0]?.id || "BHS-2026-601");
  const [teacherMsg, setTeacherMsg] = useState("");
  const [msgSent, setMsgSent] = useState(false);

  const child = students.find((s) => s.id === selectedChildId) || students[0];
  const childResult = results.find((r) => r.studentId === child.id);
  const childFees = feeRecords.filter((f) => f.studentId === child.id);

  const handleSendTeacherMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherMsg) return;
    setMsgSent(true);
    setTimeout(() => {
      setMsgSent(false);
      setTeacherMsg("");
      alert("Message sent directly to Class Teacher & Headmaster.");
    }, 1000);
  };

  return (
    <div className="py-8 bg-slate-100 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-amber-900 via-stone-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-amber-800/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-600 text-white flex items-center justify-center font-bold text-2xl shadow-md shrink-0">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/30">
                PARENT PORTAL ACCESS
              </span>
              <h2 className="text-2xl font-bold font-serif mt-1">Guardian: {child.guardianName}</h2>
              <p className="text-xs text-amber-200">
                Child Student: <strong>{child.name}</strong> ({child.class} - Roll #{child.roll}) | Student ID: <strong>{child.id}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <span className="text-xs text-amber-300 font-semibold">Select Child Student:</span>
            <select
              value={selectedChildId}
              onChange={(e) => setSelectedChildId(e.target.value)}
              className="p-2 rounded-xl bg-slate-800 text-white text-xs border border-amber-700/80 focus:outline-none"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.class} Roll {s.roll})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1 shadow-sm">
            <span className="text-xs text-slate-500 font-semibold">Live Attendance Progress</span>
            <div className="text-3xl font-extrabold text-emerald-600 font-mono">
              {child.attendancePct}%
            </div>
            <p className="text-[10px] text-emerald-700 dark:text-emerald-400">Regular attendance tracked daily</p>
          </div>

          <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1 shadow-sm">
            <span className="text-xs text-slate-500 font-semibold">Half Yearly Exam GPA</span>
            <div className="text-3xl font-extrabold text-amber-600 font-mono">
              {child.gpa.toFixed(2)}
            </div>
            <p className="text-[10px] text-slate-500">Class Merit Position: #{childResult?.meritPosition || 1}</p>
          </div>

          <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1 shadow-sm">
            <span className="text-xs text-slate-500 font-semibold">Fee Payment Due</span>
            <div className="text-3xl font-extrabold text-blue-600 font-mono">
              ৳ {child.feesDue}
            </div>
            <p className="text-[10px] text-slate-500">
              {child.feesDue === 0 ? "All fees paid" : "Payable via bKash/Nagad"}
            </p>
          </div>
        </div>

        {/* Results Card */}
        {childResult && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-amber-500 pl-2">
              Child Report Card Summary ({childResult.examType})
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {childResult.subjects.map((s, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
                  <p className="font-bold text-slate-900 dark:text-white">{s.name}</p>
                  <p className="text-emerald-600 font-mono font-bold">Marks: {s.obtainedMarks} / {s.fullMarks}</p>
                  <p className="text-[10px] text-slate-500">Grade: {s.grade} ({s.point.toFixed(2)})</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Direct Teacher Communication Box */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-w-2xl">
          <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-emerald-500 pl-2">
            Send Message to Headmaster / Class Teacher
          </h3>

          <form onSubmit={handleSendTeacherMsg} className="space-y-3 text-xs">
            <div>
              <label className="block font-bold mb-1">Inquiry / Feedback for School *</label>
              <textarea
                rows={3}
                required
                placeholder="Write your query or request regarding your child's progress..."
                value={teacherMsg}
                onChange={(e) => setTeacherMsg(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow"
            >
              <Send className="w-3.5 h-3.5" />
              Send Direct Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
