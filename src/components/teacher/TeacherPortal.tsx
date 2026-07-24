import React, { useState } from "react";
import {
  UserCheck,
  Calendar,
  BookOpen,
  Award,
  Upload,
  CheckCircle,
  Users,
  Sparkles,
  Search,
  Plus,
  FileText,
  GraduationCap,
  Eye,
  XCircle,
  Phone,
  MapPin,
  User,
  Clock,
  CheckCircle2,
  FileCheck,
  X,
} from "lucide-react";
import { Teacher, Student, RoutinePeriod, StudentResult, AdmissionApplication } from "../../types";

interface TeacherPortalProps {
  teachers: Teacher[];
  students: Student[];
  routines: RoutinePeriod[];
  results: StudentResult[];
  admissions?: AdmissionApplication[];
  isBn: boolean;
  onOpenAiNotice: () => void;
  onApproveAdmission?: (id: string, comment: string) => void;
  onRejectAdmission?: (id: string, comment: string) => void;
}

export const TeacherPortal: React.FC<TeacherPortalProps> = ({
  teachers,
  students,
  routines,
  results,
  admissions = [],
  isBn,
  onOpenAiNotice,
  onApproveAdmission,
  onRejectAdmission,
}) => {
  const [selectedTeacherId, setSelectedTeacherId] = useState(teachers[0]?.id || "TCH-101");
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "attendance" | "marks" | "students" | "assignments" | "admissions"
  >("dashboard");

  // Admissions Tab Filter State
  const [admissionSearch, setAdmissionSearch] = useState("");
  const [admissionStatusFilter, setAdmissionStatusFilter] = useState<string>("All");
  const [admissionClassFilter, setAdmissionClassFilter] = useState<string>("All");
  const [selectedAdmission, setSelectedAdmission] = useState<AdmissionApplication | null>(null);

  const teacher = teachers.find((t) => t.id === selectedTeacherId) || teachers[0];

  // Attendance State
  const [attendanceClass, setAttendanceClass] = useState("Class Six");
  const [attendanceData, setAttendanceData] = useState<{ [key: string]: boolean }>({});
  const [attendanceSaved, setAttendanceSaved] = useState(false);

  // Marks Entry State
  const [markStudentId, setMarkStudentId] = useState(students[0]?.id || "");
  const [markSubject, setMarkSubject] = useState("Mathematics");
  const [obtainedScore, setObtainedScore] = useState<number>(85);
  const [markSaved, setMarkSaved] = useState(false);

  const calculateGpa = (marks: number) => {
    if (marks >= 80) return { grade: "A+", gpa: 5.0 };
    if (marks >= 70) return { grade: "A", gpa: 4.0 };
    if (marks >= 60) return { grade: "A-", gpa: 3.5 };
    if (marks >= 50) return { grade: "B", gpa: 3.0 };
    if (marks >= 40) return { grade: "C", gpa: 2.0 };
    if (marks >= 33) return { grade: "D", gpa: 1.0 };
    return { grade: "F", gpa: 0.0 };
  };

  const handleSaveAttendance = () => {
    setAttendanceSaved(true);
    setTimeout(() => setAttendanceSaved(false), 3000);
  };

  const handleSaveMarks = () => {
    setMarkSaved(true);
    setTimeout(() => setMarkSaved(false), 3000);
  };

  return (
    <div className="py-8 bg-slate-100 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-purple-800/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={teacher.photoUrl}
              alt={teacher.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-purple-400 shadow-md shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-400/30">
                  TEACHER PORTAL
                </span>
                <span className="text-xs font-mono text-slate-300">ID: {teacher.id}</span>
              </div>
              <h2 className="text-2xl font-bold font-serif mt-1">{teacher.name}</h2>
              <p className="text-xs text-purple-200">
                {teacher.designation} | Dept: <strong>{teacher.department}</strong> | Subjects: <strong>{teacher.subjects.join(", ")}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <span className="text-xs text-purple-300 font-semibold">Switch Demo Teacher:</span>
            <select
              value={selectedTeacherId}
              onChange={(e) => setSelectedTeacherId(e.target.value)}
              className="p-2 rounded-xl bg-slate-800 text-white text-xs border border-purple-700/80 focus:outline-none"
            >
              {teachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.designation})
                </option>
              ))}
            </select>

            <button
              onClick={onOpenAiNotice}
              className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow cursor-pointer mt-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>Draft AI Notice / Exam Paper</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          {[
            { id: "dashboard", label: isBn ? "ড্যাশবোর্ড" : "Teacher Overview" },
            { id: "attendance", label: isBn ? "উপস্থিতি এন্ট্রি" : "Attendance Entry" },
            { id: "marks", label: isBn ? "নম্বর এন্ট্রি (GPA)" : "Marks & GPA Entry" },
            { id: "students", label: isBn ? "শিক্ষার্থী তালিকা" : "Student List" },
            { id: "assignments", label: isBn ? "অ্যাসাইনমেন্ট আপলোড" : "Assignments Upload" },
            {
              id: "admissions",
              label: isBn
                ? `অনলাইন ভর্তি আবেদন (${admissions.length})`
                : `Online Admissions (${admissions.length})`,
            },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === t.id
                  ? "bg-purple-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-500 font-semibold">Assigned Subjects</span>
                <div className="text-xl font-bold text-purple-600 mt-1">{teacher.subjects.join(", ")}</div>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-500 font-semibold">Joining Year</span>
                <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">{teacher.joiningYear}</div>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-500 font-semibold">Total Assigned Students</span>
                <div className="text-xl font-bold text-emerald-600 font-mono mt-1">1,280 Students</div>
              </div>
            </div>

            {/* Routine Assigned */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-purple-500 pl-2">
                My Class Schedule & Smart Classroom Routine
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {routines.slice(0, 4).map((r) => (
                  <div key={r.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                    <div className="flex justify-between font-bold">
                      <span>{r.class} ({r.section})</span>
                      <span className="text-purple-600 dark:text-purple-400 font-mono">{r.time}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mt-1">Subject: {r.subject} | Room: {r.room}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ATTENDANCE ENTRY */}
        {activeTab === "attendance" && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-emerald-500 pl-2">
                  Daily Student Attendance Management
                </h3>
                <p className="text-xs text-slate-500">Date: {new Date().toISOString().split("T")[0]}</p>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={attendanceClass}
                  onChange={(e) => setAttendanceClass(e.target.value)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                >
                  <option value="Class Six">Class Six</option>
                  <option value="Class Seven">Class Seven</option>
                  <option value="Class Eight">Class Eight</option>
                  <option value="Class Nine">Class Nine</option>
                  <option value="Class Ten">Class Ten</option>
                </select>

                <button
                  onClick={handleSaveAttendance}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" /> Save Attendance
                </button>
              </div>
            </div>

            {attendanceSaved && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950 border border-emerald-300 text-emerald-800 dark:text-emerald-300 text-xs rounded-xl">
                ✓ Daily attendance record saved to central ERP database!
              </div>
            )}

            <div className="space-y-2">
              {students
                .filter((s) => s.class === attendanceClass)
                .map((s) => {
                  const isPresent = attendanceData[s.id] !== false;
                  return (
                    <div
                      key={s.id}
                      className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between gap-4 text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white">Roll #{s.roll} - {s.name}</span>
                        <p className="text-[10px] text-slate-500">ID: {s.id} | Guardian: {s.guardianName}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setAttendanceData({ ...attendanceData, [s.id]: true })}
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            isPresent ? "bg-emerald-600 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-600"
                          }`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => setAttendanceData({ ...attendanceData, [s.id]: false })}
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            !isPresent ? "bg-red-600 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-600"
                          }`}
                        >
                          Absent
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* TAB 3: MARKS & GPA ENTRY */}
        {activeTab === "marks" && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 max-w-2xl">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-blue-500 pl-2">
              Examination Marks & Automatic GPA Entry
            </h3>

            {markSaved && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950 border border-emerald-300 text-emerald-800 dark:text-emerald-300 text-xs rounded-xl">
                ✓ Student marks & GPA calculated and saved successfully!
              </div>
            )}

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold mb-1">Select Student *</label>
                <select
                  value={markStudentId}
                  onChange={(e) => setMarkStudentId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.class} Roll {s.roll})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold mb-1">Subject *</label>
                <input
                  type="text"
                  value={markSubject}
                  onChange={(e) => setMarkSubject(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Obtained Marks (Out of 100) *</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={obtainedScore}
                  onChange={(e) => setObtainedScore(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-sm font-bold"
                />
              </div>

              {/* Calculated GPA Badge */}
              <div className="p-4 bg-purple-50 dark:bg-purple-950/40 rounded-xl border border-purple-200 dark:border-purple-800 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-purple-700 dark:text-purple-300">AUTO GPA RESULT</p>
                  <p className="text-lg font-extrabold text-purple-900 dark:text-purple-100">
                    Grade: {calculateGpa(obtainedScore).grade}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-mono font-extrabold text-purple-600 dark:text-purple-400">
                    GPA {calculateGpa(obtainedScore).gpa.toFixed(2)}
                  </p>
                </div>
              </div>

              <button
                onClick={handleSaveMarks}
                className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs cursor-pointer shadow"
              >
                Save Exam Marks & Record GPA
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: STUDENT LIST */}
        {activeTab === "students" && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif border-l-4 border-amber-500 pl-2">
              Student Directory List
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 dark:bg-slate-800 uppercase font-bold text-[10px]">
                  <tr>
                    <th className="p-3">Student ID</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Class</th>
                    <th className="p-3 text-center">Roll</th>
                    <th className="p-3">Guardian</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3 text-center">Attendance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {students.map((s) => (
                    <tr key={s.id}>
                      <td className="p-3 font-mono font-bold text-purple-600">{s.id}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-white">{s.name}</td>
                      <td className="p-3">{s.class} ({s.section})</td>
                      <td className="p-3 text-center font-mono">{s.roll}</td>
                      <td className="p-3">{s.guardianName}</td>
                      <td className="p-3 font-mono">{s.phone}</td>
                      <td className="p-3 text-center font-mono font-bold text-emerald-600">{s.attendancePct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: ONLINE ADMISSIONS */}
        {activeTab === "admissions" && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif border-l-4 border-purple-600 pl-2">
                  {isBn ? "অনলাইন ভর্তি আবেদন পর্যবেক্ষণ" : "Online Student Admission Applications"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {isBn
                    ? "নতুন জমা হওয়া ভর্তির আবেদনপত্র, তথ্যাদি ও সংযোজিত কাগজপত্র পর্যালোচনা করুন"
                    : "Review incoming student registration records, personal details & uploaded documents"}
                </p>
              </div>

              {/* Status Stats */}
              <div className="flex items-center gap-2 overflow-x-auto text-xs">
                <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700">
                  {isBn ? "মোট আবেদন:" : "Total:"} <strong>{admissions.length}</strong>
                </span>
                <span className="px-3 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 font-semibold border border-amber-200 dark:border-amber-800">
                  {isBn ? "অপেক্ষমান:" : "Pending:"} <strong>{admissions.filter((a) => a.status === "Pending").length}</strong>
                </span>
                <span className="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800">
                  {isBn ? "অনুমোদিত:" : "Approved:"} <strong>{admissions.filter((a) => a.status === "Approved").length}</strong>
                </span>
              </div>
            </div>

            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              {/* Search */}
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder={isBn ? "শিক্ষার্থীর নাম, আইডি বা ফোন দিয়ে খুঁজুন..." : "Search by student name, ID, or phone..."}
                  value={admissionSearch}
                  onChange={(e) => setAdmissionSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold focus:outline-none"
                />
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1 w-full sm:w-auto overflow-x-auto">
                {["All", "Pending", "Approved", "Rejected"].map((st) => (
                  <button
                    key={st}
                    onClick={() => setAdmissionStatusFilter(st)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      admissionStatusFilter === st
                        ? "bg-purple-600 text-white shadow-sm"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {st === "All" ? (isBn ? "সকল অবস্থা" : "All Status") : st}
                  </button>
                ))}
              </div>

              {/* Class Filter */}
              <select
                value={admissionClassFilter}
                onChange={(e) => setAdmissionClassFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold focus:outline-none w-full sm:w-auto"
              >
                <option value="All">{isBn ? "সকল শ্রেণী" : "All Classes"}</option>
                <option value="Class Six">Class Six</option>
                <option value="Class Seven">Class Seven</option>
                <option value="Class Eight">Class Eight</option>
                <option value="Class Nine">Class Nine</option>
                <option value="Class Ten">Class Ten</option>
              </select>
            </div>

            {/* Applications List */}
            {(() => {
              const filtered = admissions.filter((adm) => {
                const matchSearch =
                  adm.studentName.toLowerCase().includes(admissionSearch.toLowerCase()) ||
                  adm.id.toLowerCase().includes(admissionSearch.toLowerCase()) ||
                  adm.phone.includes(admissionSearch) ||
                  adm.fatherName.toLowerCase().includes(admissionSearch.toLowerCase());
                const matchStatus = admissionStatusFilter === "All" || adm.status === admissionStatusFilter;
                const matchClass = admissionClassFilter === "All" || adm.appliedClass === admissionClassFilter;
                return matchSearch && matchStatus && matchClass;
              });

              if (filtered.length === 0) {
                return (
                  <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-xs">
                    {isBn ? "কোন আবেদনপত্র পাওয়া যায়নি" : "No admission applications found."}
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filtered.map((adm) => (
                    <div
                      key={adm.id}
                      className="p-5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between gap-4 text-xs hover:border-purple-500/50 transition-all"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-2.5">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-900 dark:text-white text-sm">{adm.studentName}</span>
                            <span className="font-mono text-purple-600 dark:text-purple-400 text-[10px] font-bold">
                              {adm.id}
                            </span>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                              adm.status === "Approved"
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                                : adm.status === "Rejected"
                                ? "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 border border-red-300 dark:border-red-800"
                                : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                            }`}
                          >
                            {adm.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-300 text-[11px]">
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase font-bold">{isBn ? "শ্রেণী ও বিভাগ" : "Class & Group"}</span>
                            <strong className="text-slate-900 dark:text-white">{adm.appliedClass}</strong> ({adm.group || "General"})
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase font-bold">{isBn ? "মোবাইল নম্বর" : "Contact Phone"}</span>
                            <strong className="font-mono text-purple-600 dark:text-purple-300">{adm.phone}</strong>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase font-bold">{isBn ? "পিতার নাম" : "Father's Name"}</span>
                            <span>{adm.fatherName}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase font-bold">{isBn ? "মাতার নাম" : "Mother's Name"}</span>
                            <span>{adm.motherName}</span>
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1 pt-1 border-t border-slate-200 dark:border-slate-700/60">
                          <p className="flex items-center gap-1.5 truncate">
                            <MapPin className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                            <span>{adm.address}</span>
                          </p>
                          {adm.previousSchool && (
                            <p className="flex items-center gap-1.5 truncate">
                              <GraduationCap className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                              <span>Prev School: {adm.previousSchool}</span>
                            </p>
                          )}
                        </div>

                        {adm.adminComment && (
                          <div className="p-2 bg-purple-50 dark:bg-purple-950/40 rounded-lg border border-purple-200 dark:border-purple-800 text-[10px] text-purple-700 dark:text-purple-300 font-semibold italic">
                            Note: "{adm.adminComment}"
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                        <button
                          onClick={() => setSelectedAdmission(adm)}
                          className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{isBn ? "বিস্তারিত দেখুন" : "View Full Details"}</span>
                        </button>

                        {adm.status === "Pending" && (onApproveAdmission || onRejectAdmission) && (
                          <div className="flex items-center gap-1.5">
                            {onApproveAdmission && (
                              <button
                                onClick={() => {
                                  const comment = prompt(isBn ? "অনুমোদনের মন্তব্য লিখুন:" : "Enter approval note:");
                                  onApproveAdmission(adm.id, comment || "Approved by Teacher");
                                }}
                                className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>{isBn ? "অনুমোদন" : "Approve"}</span>
                              </button>
                            )}
                            {onRejectAdmission && (
                              <button
                                onClick={() => {
                                  const comment = prompt(isBn ? "বাতিলের কারণ লিখুন:" : "Enter rejection reason:");
                                  onRejectAdmission(adm.id, comment || "Incomplete requirements");
                                }}
                                className="px-2.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>{isBn ? "বাতিল" : "Reject"}</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        )}

        {/* Selected Admission Details Modal */}
        {selectedAdmission && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-2xl w-full rounded-2xl shadow-2xl p-6 space-y-5 my-8">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">
                    {isBn ? "ভর্তি আবেদনপত্রের পূর্ণাঙ্গ বিবরণ" : "Student Admission Details"}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedAdmission(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                {/* Header Profile Badge */}
                <div className="p-4 bg-purple-50 dark:bg-purple-950/50 rounded-xl border border-purple-200 dark:border-purple-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-extrabold text-purple-900 dark:text-purple-100">
                        {selectedAdmission.studentName}
                      </span>
                      <span className="font-mono text-purple-600 dark:text-purple-300 font-bold bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-purple-300 dark:border-purple-700 text-[10px]">
                        ID: {selectedAdmission.id}
                      </span>
                    </div>
                    <p className="text-purple-700 dark:text-purple-300 font-semibold mt-0.5">
                      Class: <strong>{selectedAdmission.appliedClass}</strong> ({selectedAdmission.group || "General"})
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-extrabold text-center uppercase tracking-wider self-start sm:self-center ${
                      selectedAdmission.status === "Approved"
                        ? "bg-emerald-600 text-white"
                        : selectedAdmission.status === "Rejected"
                        ? "bg-red-600 text-white"
                        : "bg-amber-500 text-white"
                    }`}
                  >
                    {selectedAdmission.status}
                  </span>
                </div>

                {/* Grid Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700 dark:text-slate-300">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                    <span className="text-[10px] uppercase font-extrabold text-slate-400">Paternal Info</span>
                    <p>
                      Father: <strong>{selectedAdmission.fatherName}</strong>
                    </p>
                    <p>
                      Mother: <strong>{selectedAdmission.motherName}</strong>
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                    <span className="text-[10px] uppercase font-extrabold text-slate-400">Personal Info</span>
                    <p>
                      Gender: <strong>{selectedAdmission.gender}</strong>
                    </p>
                    <p>
                      Birth Date: <strong>{selectedAdmission.birthDate || "15 May 2012"}</strong>
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                    <span className="text-[10px] uppercase font-extrabold text-slate-400">Contact & Address</span>
                    <p>
                      Phone: <strong className="font-mono text-purple-600 dark:text-purple-400">{selectedAdmission.phone}</strong>
                    </p>
                    <p>
                      Address: <strong>{selectedAdmission.address}</strong>
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                    <span className="text-[10px] uppercase font-extrabold text-slate-400">Academic Background</span>
                    <p>
                      Previous School: <strong>{selectedAdmission.previousSchool || "N/A"}</strong>
                    </p>
                    <p>
                      Submitted At: <strong>{new Date(selectedAdmission.submittedAt).toLocaleDateString()}</strong>
                    </p>
                  </div>
                </div>

                {/* Documents List */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800/90 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 text-xs">
                    <FileCheck className="w-4 h-4 text-emerald-500" />
                    <span>Uploaded Documents & Attachment Verification:</span>
                  </p>
                  <ul className="space-y-1 text-slate-600 dark:text-slate-300 font-mono text-[11px] pl-2">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                      <span>Birth Certificate: <strong>{selectedAdmission.documents?.birthCertificateName || "Digital_Birth_Certificate.pdf"}</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                      <span>Student Photo: <strong>{selectedAdmission.documents?.photoName || "Student_Passport_Photo.jpg"}</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                      <span>Guardian NID Card: <strong>{selectedAdmission.documents?.guardianNidName || "Guardian_NID_Card.pdf"}</strong></span>
                    </li>
                    {selectedAdmission.documents?.transferCertificateName && (
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                        <span>Transfer Certificate: <strong>{selectedAdmission.documents.transferCertificateName}</strong></span>
                      </li>
                    )}
                    {selectedAdmission.documents?.marksheetName && (
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                        <span>Academic Marksheet: <strong>{selectedAdmission.documents.marksheetName}</strong></span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => setSelectedAdmission(null)}
                  className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
