import React, { useState } from "react";
import {
  GraduationCap,
  Calendar,
  Award,
  BookOpen,
  FileText,
  CreditCard,
  Clock,
  Download,
  Upload,
  CheckCircle,
  Printer,
  Sparkles,
  User,
  ShieldAlert,
} from "lucide-react";
import { Student, StudentResult, RoutinePeriod, Notice, FeeRecord } from "../../types";

interface StudentPortalProps {
  students: Student[];
  results: StudentResult[];
  routines: RoutinePeriod[];
  notices: Notice[];
  feeRecords: FeeRecord[];
  isBn: boolean;
  onOpenAiAdvice: (student: Student) => void;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({
  students,
  results,
  routines,
  notices,
  feeRecords,
  isBn,
  onOpenAiAdvice,
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || "BHS-2026-601");
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "results" | "routine" | "fees" | "assignments" | "leave"
  >("dashboard");

  const [leaveReason, setLeaveReason] = useState("");
  const [leaveSubmitted, setLeaveSubmitted] = useState(false);

  const student = students.find((s) => s.id === selectedStudentId) || students[0];
  const studentResult = results.find((r) => r.studentId === student.id);
  const studentFees = feeRecords.filter((f) => f.studentId === student.id);
  const studentRoutines = routines.filter((r) => r.class === student.class);

  return (
    <div className="py-8 bg-slate-100 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-blue-800/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={student.photoUrl}
              alt={student.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-blue-400 shadow-md shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  STUDENT PORTAL
                </span>
                <span className="text-xs font-mono text-slate-300">ID: {student.id}</span>
              </div>
              <h2 className="text-2xl font-bold font-serif mt-1">{student.name}</h2>
              <p className="text-xs text-blue-200">
                {student.class} | Section: <strong>{student.section}</strong> | Roll: <strong>{student.roll}</strong> | Group: <strong>{student.group || "General"}</strong>
              </p>
            </div>
          </div>

          {/* Selector Switcher for demo */}
          <div className="flex flex-col items-end gap-2">
            <div className="text-xs text-blue-300 font-semibold flex items-center gap-1">
              <span>Switch Demo Student Account:</span>
            </div>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="p-2 rounded-xl bg-slate-800 text-white text-xs border border-blue-700/80 focus:outline-none"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id} - {s.name} ({s.class})
                </option>
              ))}
            </select>

            <button
              onClick={() => onOpenAiAdvice(student)}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow cursor-pointer mt-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get AI Academic Guidance</span>
            </button>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          {[
            { id: "dashboard", label: isBn ? "ড্যাশবোর্ড" : "Dashboard Overview" },
            { id: "results", label: isBn ? "পরীক্ষার ফলাফল" : "Exam Results & Marksheet" },
            { id: "routine", label: isBn ? "শ্রেণি রুটিন" : "Class Routine" },
            { id: "fees", label: isBn ? "ফি বিবরণী" : "Fee Status & Online Payment" },
            { id: "assignments", label: isBn ? "অ্যাসাইনমেন্ট" : "Assignments & Homework" },
            { id: "leave", label: isBn ? "ছুটির আবেদন" : "Leave Application" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === t.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: DASHBOARD */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-xs text-slate-500 font-semibold">Attendance Rate</span>
                <div className="text-2xl font-extrabold text-emerald-600 font-mono">
                  {student.attendancePct}%
                </div>
                <p className="text-[10px] text-emerald-700 dark:text-emerald-400">Regular & Punctual Attendance</p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-xs text-slate-500 font-semibold">Latest Exam GPA</span>
                <div className="text-2xl font-extrabold text-blue-600 font-mono">
                  {student.gpa.toFixed(2)}
                </div>
                <p className="text-[10px] text-blue-700 dark:text-blue-400">Half Yearly Examination 2026</p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-xs text-slate-500 font-semibold">Accounts Fees Due</span>
                <div className="text-2xl font-extrabold text-amber-600 font-mono">
                  ৳ {student.feesDue}
                </div>
                <p className="text-[10px] text-slate-500">
                  {student.feesDue === 0 ? "All fees cleared" : "Payment due soon"}
                </p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-xs text-slate-500 font-semibold">Student Status</span>
                <div className="text-2xl font-extrabold text-emerald-600 font-mono">
                  {student.status}
                </div>
                <p className="text-[10px] text-slate-500">Bahuka High School Active Enrolled</p>
              </div>
            </div>

            {/* Recent Notices Box */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-blue-500 pl-2">
                Student Notice Announcements
              </h3>
              <div className="space-y-2">
                {notices.map((n) => (
                  <div key={n.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{n.title}</p>
                      <p className="text-[10px] text-slate-500">{n.date} | Category: {n.category}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200">
                      {n.audience}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RESULTS & MARKSHEET */}
        {activeTab === "results" && (
          <div className="space-y-6">
            {studentResult ? (
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                      OFFICIAL ACADEMIC MARKSHEET
                    </span>
                    <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white mt-1">
                      {studentResult.examType} - {studentResult.year}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Bahuka High School, Sirajganj | Student ID: {student.id} | Class: {student.class}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 bg-emerald-50 dark:bg-emerald-950/50 p-3 rounded-xl border border-emerald-200 dark:border-emerald-800">
                    <div className="text-center">
                      <p className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase">TOTAL GPA</p>
                      <p className="text-2xl font-extrabold text-emerald-600 font-mono">{studentResult.gpa.toFixed(2)}</p>
                    </div>
                    <div className="text-center border-l border-emerald-300 dark:border-emerald-800 pl-4">
                      <p className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase">GRADE</p>
                      <p className="text-2xl font-extrabold text-emerald-600 font-mono">{studentResult.grade}</p>
                    </div>
                    <div className="text-center border-l border-emerald-300 dark:border-emerald-800 pl-4">
                      <p className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase">MERIT POS.</p>
                      <p className="text-2xl font-extrabold text-amber-600 font-mono">#{studentResult.meritPosition}</p>
                    </div>
                  </div>
                </div>

                {/* Subject Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 uppercase text-[10px] font-bold">
                      <tr>
                        <th className="p-3">Subject Name</th>
                        <th className="p-3 text-center">Full Marks</th>
                        <th className="p-3 text-center">Obtained Marks</th>
                        <th className="p-3 text-center">Highest Marks</th>
                        <th className="p-3 text-center">Grade</th>
                        <th className="p-3 text-center">Point</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {studentResult.subjects.map((sub, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-3 font-bold text-slate-900 dark:text-white">{sub.name}</td>
                          <td className="p-3 text-center font-mono">{sub.fullMarks}</td>
                          <td className="p-3 text-center font-mono font-bold text-emerald-600">{sub.obtainedMarks}</td>
                          <td className="p-3 text-center font-mono text-slate-500">{sub.highestMarks}</td>
                          <td className="p-3 text-center font-mono font-bold">{sub.grade}</td>
                          <td className="p-3 text-center font-mono">{sub.point.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    Print Official Marksheet
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl text-slate-500">
                No result record found for this student.
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ROUTINE */}
        {activeTab === "routine" && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-emerald-500 pl-2">
              Class Routine for {student.class}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {studentRoutines.map((r) => (
                <div key={r.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                    Period {r.periodNumber} ({r.day})
                  </span>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mt-1">{r.subject}</h4>
                  <p className="text-xs text-slate-500">Teacher: {r.teacherName}</p>
                  <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 mt-1">{r.time} | Room: {r.room}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FEES & ONLINE PAYMENT */}
        {activeTab === "fees" && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-amber-500 pl-2">
              Fee Records & Digital Payment
            </h3>

            <div className="space-y-3">
              {studentFees.map((f) => (
                <div key={f.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{f.feeType}</h4>
                    <p className="text-slate-500">Due Date: {f.dueDate} | Amount: ৳{f.amount}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        f.status === "Paid"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200"
                      }`}
                    >
                      {f.status}
                    </span>

                    {f.status !== "Paid" && (
                      <button
                        onClick={() => alert(`Redirecting to bKash / Nagad payment gateway for ৳${f.amount}`)}
                        className="px-4 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <CreditCard className="w-3.5 h-3.5" /> Pay with bKash / Nagad
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: LEAVE APPLICATION */}
        {activeTab === "leave" && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-w-2xl">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-purple-500 pl-2">
              Student Online Leave Application Form
            </h3>

            {leaveSubmitted ? (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-300 text-xs text-emerald-800 dark:text-emerald-300">
                ✓ Leave application submitted successfully to Class Teacher & Headmaster.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setLeaveSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <div>
                  <label className="block font-bold mb-1">Reason for Leave *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide reason (Sickness, family emergency, etc.)..."
                    value={leaveReason}
                    onChange={(e) => setLeaveReason(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold cursor-pointer"
                >
                  Submit Leave Request
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
