import React, { useState } from "react";
import {
  ShieldCheck,
  Users,
  GraduationCap,
  UserCheck,
  FileText,
  Bell,
  Calendar,
  DollarSign,
  BookOpen,
  Database,
  Download,
  CheckCircle,
  XCircle,
  Eye,
  Plus,
  Trash2,
  Edit,
  Sparkles,
  Settings,
  Activity,
  Lock,
  Printer,
  Search,
  Filter,
  Award,
  Key,
  Wifi,
  Utensils,
  Pin,
  ExternalLink,
  Layers,
  Server,
  Radio,
  Coffee,
  Briefcase,
  AlertCircle,
  FileSpreadsheet,
  Check,
  School,
} from "lucide-react";
import {
  SchoolInfo,
  Student,
  Teacher,
  Notice,
  AdmissionApplication,
  StudentResult,
  FeeRecord,
  LibraryBook,
  VisitorStats,
  CanteenVendor,
  FiberNetworkConfig,
  CanteenMenuItem,
} from "../../types";

interface AdminDashboardProps {
  schoolInfo: SchoolInfo;
  students: Student[];
  teachers: Teacher[];
  notices: Notice[];
  admissions: AdmissionApplication[];
  results: StudentResult[];
  feeRecords: FeeRecord[];
  libraryBooks: LibraryBook[];
  visitorStats: VisitorStats[];
  canteenVendors: CanteenVendor[];
  fiberNetwork: FiberNetworkConfig;
  mySqlDdl: string;
  isBn: boolean;
  onOpenAiNotice: () => void;
  onApproveAdmission: (id: string, comment: string) => void;
  onRejectAdmission: (id: string, comment: string) => void;
  onAddNotice: (newNotice: Notice) => void;
  onDeleteNotice: (id: string) => void;
  onTogglePinNotice: (id: string) => void;
  onAddResult: (newResult: StudentResult) => void;
  onDeleteResult: (id: string) => void;
  onAddCanteenVendor: (vendor: CanteenVendor) => void;
  onAddCanteenMenuItem: (vendorId: string, item: CanteenMenuItem) => void;
  onUpdateFiberNetwork: (updated: FiberNetworkConfig) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  schoolInfo,
  students,
  teachers,
  notices,
  admissions,
  results,
  feeRecords,
  libraryBooks,
  visitorStats,
  canteenVendors,
  fiberNetwork,
  mySqlDdl,
  isBn,
  onOpenAiNotice,
  onApproveAdmission,
  onRejectAdmission,
  onAddNotice,
  onDeleteNotice,
  onTogglePinNotice,
  onAddResult,
  onDeleteResult,
  onAddCanteenVendor,
  onAddCanteenMenuItem,
  onUpdateFiberNetwork,
}) => {
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "notices"
    | "results"
    | "canteen_fiber"
    | "registrations"
    | "admissions"
    | "students"
    | "teachers"
    | "accounts"
    | "library"
    | "database"
    | "security"
  >("overview");

  // Admissions State
  const [admissionFilter, setAdmissionFilter] = useState("All");
  const [selectedAdmission, setSelectedAdmission] = useState<AdmissionApplication | null>(null);

  // Notice CMS State
  const [showAddNoticeModal, setShowAddNoticeModal] = useState(false);
  const [noticeSearch, setNoticeSearch] = useState("");
  const [noticeCategoryFilter, setNoticeCategoryFilter] = useState("All");
  const [newNoticeTitle, setNewNoticeTitle] = useState("");
  const [newNoticeBnTitle, setNewNoticeBnTitle] = useState("");
  const [newNoticeCategory, setNewNoticeCategory] = useState<"Academic" | "Exam" | "Admission" | "Event" | "Holiday" | "General">("Academic");
  const [newNoticeAudience, setNewNoticeAudience] = useState<"All" | "Students" | "Teachers" | "Parents">("All");
  const [newNoticeContent, setNewNoticeContent] = useState("");
  const [newNoticeAttachment, setNewNoticeAttachment] = useState("");
  const [newNoticePinned, setNewNoticePinned] = useState(false);

  // Results CMS State
  const [showAddResultModal, setShowAddResultModal] = useState(false);
  const [resultClassFilter, setResultClassFilter] = useState("All");
  const [resultSearch, setResultSearch] = useState("");
  const [selectedMarksheet, setSelectedMarksheet] = useState<StudentResult | null>(null);

  // New Result Form Fields
  const [resStudentId, setResStudentId] = useState(students[0]?.id || "BHS-2026-601");
  const [resExamType, setResExamType] = useState<"First Term" | "Half Yearly" | "Final Examination" | "Test Examination">("Half Yearly");
  const [resBangla, setResBangla] = useState(85);
  const [resEnglish, setResEnglish] = useState(82);
  const [resMath, setResMath] = useState(90);
  const [resScience, setResScience] = useState(88);
  const [resBgs, setResBgs] = useState(84);
  const [resIct, setResIct] = useState(92);

  // Canteen Menu State
  const [showAddMenuItemModal, setShowAddMenuItemModal] = useState(false);
  const [newItemName, setNewItemName] = useState("");
  const [newItemCategory, setNewItemCategory] = useState<"Breakfast" | "Lunch" | "Snack" | "Beverage">("Lunch");
  const [newItemPrice, setNewItemPrice] = useState(40);

  // Fiber Net Edit State
  const [isEditingFiber, setIsEditingFiber] = useState(false);
  const [fiberMbps, setFiberMbps] = useState(fiberNetwork.bandwidthMbps);
  const [fiberProvider, setFiberProvider] = useState(fiberNetwork.ispProvider);

  // Filtered Admissions
  const filteredAdmissions = admissions.filter(
    (a) => admissionFilter === "All" || a.status === admissionFilter
  );

  // Filtered Notices
  const filteredNotices = notices.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(noticeSearch.toLowerCase()) ||
      (n.bnTitle && n.bnTitle.toLowerCase().includes(noticeSearch.toLowerCase())) ||
      n.content.toLowerCase().includes(noticeSearch.toLowerCase());
    const matchesCat = noticeCategoryFilter === "All" || n.category === noticeCategoryFilter;
    return matchesSearch && matchesCat;
  });

  // Filtered Results
  const filteredResults = results.filter((r) => {
    const matchesClass = resultClassFilter === "All" || r.class === resultClassFilter;
    const matchesSearch =
      r.studentName.toLowerCase().includes(resultSearch.toLowerCase()) ||
      r.studentId.toLowerCase().includes(resultSearch.toLowerCase());
    return matchesClass && matchesSearch;
  });

  // Handle Notice Submit
  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle || !newNoticeContent) return;

    const newObj: Notice = {
      id: `NOT-${Math.floor(1000 + Math.random() * 9000)}`,
      title: newNoticeTitle,
      bnTitle: newNoticeBnTitle || newNoticeTitle,
      category: newNoticeCategory,
      date: new Date().toISOString().split("T")[0],
      content: newNoticeContent,
      pinned: newNoticePinned,
      audience: newNoticeAudience,
      attachmentName: newNoticeAttachment || undefined,
    };

    onAddNotice(newObj);
    setNewNoticeTitle("");
    setNewNoticeBnTitle("");
    setNewNoticeContent("");
    setNewNoticeAttachment("");
    setNewNoticePinned(false);
    setShowAddNoticeModal(false);
  };

  // Calculate Grade/GPA from Marks
  const calculateSubjectGrade = (marks: number) => {
    if (marks >= 80) return { grade: "A+", point: 5.0 };
    if (marks >= 70) return { grade: "A", point: 4.0 };
    if (marks >= 60) return { grade: "A-", point: 3.5 };
    if (marks >= 50) return { grade: "B", point: 3.0 };
    if (marks >= 40) return { grade: "C", point: 2.0 };
    if (marks >= 33) return { grade: "D", point: 1.0 };
    return { grade: "F", point: 0.0 };
  };

  // Handle Result Submit
  const handlePublishResult = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find((s) => s.id === resStudentId) || students[0];

    const subjectsList = [
      { name: "Bangla", fullMarks: 100, obtainedMarks: resBangla, highestMarks: 95, ...calculateSubjectGrade(resBangla) },
      { name: "English", fullMarks: 100, obtainedMarks: resEnglish, highestMarks: 92, ...calculateSubjectGrade(resEnglish) },
      { name: "General Mathematics", fullMarks: 100, obtainedMarks: resMath, highestMarks: 98, ...calculateSubjectGrade(resMath) },
      { name: "General Science", fullMarks: 100, obtainedMarks: resScience, highestMarks: 94, ...calculateSubjectGrade(resScience) },
      { name: "Bangladesh & Global Studies", fullMarks: 100, obtainedMarks: resBgs, highestMarks: 90, ...calculateSubjectGrade(resBgs) },
      { name: "ICT", fullMarks: 50, obtainedMarks: resIct, highestMarks: 50, ...calculateSubjectGrade(resIct * 2) },
    ];

    const totalObtained = subjectsList.reduce((acc, curr) => acc + curr.obtainedMarks, 0);
    const avgPoint = Number((subjectsList.reduce((acc, curr) => acc + curr.point, 0) / subjectsList.length).toFixed(2));
    const finalGrade = avgPoint >= 5.0 ? "A+" : avgPoint >= 4.0 ? "A" : avgPoint >= 3.5 ? "A-" : avgPoint >= 3.0 ? "B" : "C";

    const newResObj: StudentResult = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      studentId: student.id,
      studentName: student.name,
      class: student.class,
      examType: resExamType,
      year: 2026,
      subjects: subjectsList,
      totalMarks: totalObtained,
      gpa: avgPoint,
      grade: finalGrade,
      meritPosition: Math.floor(Math.random() * 10) + 1,
      status: avgPoint >= 1.0 ? "Passed" : "Failed",
    };

    onAddResult(newResObj);
    setShowAddResultModal(false);
  };

  // Handle Add Canteen Menu Item
  const handleAddMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName) return;

    const vendor = canteenVendors[0];
    if (!vendor) return;

    const newItem: CanteenMenuItem = {
      id: `M-${Math.floor(100 + Math.random() * 900)}`,
      itemName: newItemName,
      category: newItemCategory,
      price: Number(newItemPrice),
      available: true,
    };

    onAddCanteenMenuItem(vendor.id, newItem);
    setNewItemName("");
    setShowAddMenuItemModal(false);
  };

  // Download SQL
  const handleDownloadSql = () => {
    const blob = new Blob([mySqlDdl], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bahuka_school_erp_database.sql";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="py-6 bg-[#f8fafc] dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen font-sans transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Top Header - Super Admin Banner */}
        <div className="bg-[#0f172a] text-white p-5 rounded-xl border-b-[4px] border-[#0d9488] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-lg bg-[#0d9488] text-white flex items-center justify-center font-bold shadow-md shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  SUPER ADMIN ERP CONTROL
                </span>
                <span className="text-xs text-teal-400 font-mono">EIIN: {schoolInfo.eiin}</span>
                {/* Clear Admin Password Indicator Badge */}
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                  <Key className="w-3 h-3 text-amber-300" />
                  Admin ID: admin | Password: admin123
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-white mt-1 leading-tight">
                {isBn ? "বাহুকা উচ্চ বিদ্যালয় কেন্দ্রীয় এডমিন ও সিএমএস প্যানেল" : "Bahuka High School Central Management & CMS Panel"}
              </h2>
              <p className="text-xs text-slate-300 opacity-90">
                Sirajganj Sadar, Sirajganj | Logged in as: <strong>Super Administrator (Md. Abdul Jalil)</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={onOpenAiNotice}
              className="px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
              <span>{isBn ? "এআই নোটিশ ও সিলেবাস খসড়া" : "AI Notice & Routine Drafter"}</span>
            </button>
            <button
              onClick={handleDownloadSql}
              className="px-3.5 py-1.5 rounded-lg bg-[#0d9488] hover:bg-teal-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              <span>{isBn ? "ডাটাবেস DDL ব্যাকআপ" : "Export MySQL SQL DDL"}</span>
            </button>
          </div>
        </div>

        {/* Horizontal Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-[#e2e8f0] dark:border-slate-800 shadow-2xs">
          {[
            { id: "overview", label: isBn ? "ড্যাশবোর্ড ওভারভিউ" : "Overview & Stats", icon: Activity },
            { id: "notices", label: isBn ? "নোটিশ বোর্ড সিএমএস" : "Notice CMS & Publishing", icon: Bell },
            { id: "results", label: isBn ? "ফলাফল ও মার্কশিট সিএমএস" : "Results & Marksheets", icon: Award },
            { id: "canteen_fiber", label: isBn ? "ক্যান্টিন, রেস্তোরাঁ ও ফাইভার" : "Canteen & Fiber Net", icon: Utensils },
            { id: "registrations", label: isBn ? "সর্বমোট রেজিস্ট্রেশন" : "All Registrations Directory", icon: Layers },
            { id: "admissions", label: isBn ? "অনলাইন ভর্তি অনুমোদন" : "Online Admissions", icon: GraduationCap },
            { id: "students", label: isBn ? "শিক্ষার্থী ডাটাবেস" : "Student ERP", icon: Users },
            { id: "teachers", label: isBn ? "শিক্ষক ও কর্মকর্তা" : "Teachers & Staff", icon: UserCheck },
            { id: "accounts", label: isBn ? "হিসাব ও ফি আদায়" : "Accounts & Fees", icon: DollarSign },
            { id: "library", label: isBn ? "লাইব্রেরি ক্যাটালগ" : "Library Manager", icon: BookOpen },
            { id: "database", label: isBn ? "মাইএসকিউএল স্কিমা" : "MySQL DDL Schema", icon: Database },
            { id: "security", label: isBn ? "সিকিউরিটি ও ক্রিশেডেন্সিয়াল" : "Security & Password Info", icon: Lock },
          ].map((t) => {
            const IconC = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === t.id
                    ? "bg-[#0d9488] text-white font-bold shadow-2xs"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <IconC className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-5">
            {/* Quick Credentials Info Card */}
            <div className="p-4 bg-amber-500/10 border-2 border-amber-500/30 rounded-xl text-xs space-y-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold shrink-0">
                  <Key className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-amber-900 dark:text-amber-200">
                    {isBn ? "এডমিন পাসওয়ার্ড ও এক্সেস তথ্য" : "Super Admin Master Access Credentials"}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400">
                    Username: <strong className="font-mono text-teal-600 dark:text-teal-400">admin</strong> (or ADMIN-001) | Password: <strong className="font-mono text-purple-600 dark:text-purple-400">admin123</strong>
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded bg-amber-500 text-slate-950 font-extrabold text-[11px] self-start sm:self-center">
                SYSTEM VERIFIED
              </span>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-[#e2e8f0] dark:border-slate-800 space-y-1 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Enrolled Students</span>
                <div className="text-2xl font-extrabold text-[#0d9488] font-mono">
                  {schoolInfo.stats.totalStudents}
                </div>
                <p className="text-[10px] text-slate-500">670 Male | 610 Female</p>
              </div>

              <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-[#e2e8f0] dark:border-slate-800 space-y-1 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Teachers & Staff</span>
                <div className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">
                  {schoolInfo.stats.totalTeachers + schoolInfo.stats.officeStaff}
                </div>
                <p className="text-[10px] text-slate-500">38 Faculty | 12 Office Staff</p>
              </div>

              <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-[#e2e8f0] dark:border-slate-800 space-y-1 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Published Notices</span>
                <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">
                  {notices.length}
                </div>
                <p className="text-[10px] text-slate-500">{notices.filter((n) => n.pinned).length} Pinned to Top</p>
              </div>

              <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-[#e2e8f0] dark:border-slate-800 space-y-1 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Fiber Line Status</span>
                <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono flex items-center gap-1">
                  <Wifi className="w-5 h-5 text-emerald-500" />
                  {fiberNetwork.bandwidthMbps} Mbps
                </div>
                <p className="text-[10px] text-emerald-600 font-bold">100% Optical Online</p>
              </div>
            </div>

            {/* Live Analytics & Quick Shortcuts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-[#e2e8f0] dark:border-slate-800 space-y-3 shadow-2xs">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-l-4 border-[#0d9488] pl-2">
                  Visitor Web Traffic Analytics
                </h3>
                <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  <div className="flex justify-between p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700">
                    <span>Live Online Visitors Now:</span>
                    <strong className="text-[#0d9488] font-mono">24 Active Users</strong>
                  </div>
                  <div className="flex justify-between p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700">
                    <span>Today's Page Views:</span>
                    <strong className="font-mono">482 Visits</strong>
                  </div>
                  <div className="flex justify-between p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700">
                    <span>Registered Restaurant / Canteen:</span>
                    <strong className="text-amber-600 dark:text-amber-400 font-mono">Grade A+ (Active)</strong>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-[#e2e8f0] dark:border-slate-800 space-y-3 shadow-2xs">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-l-4 border-teal-500 pl-2">
                  Recent System Activity Logs
                </h3>
                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2 font-mono">
                  <li className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700">• [2026-07-24 12:45] Admin published new notice to Notice Board</li>
                  <li className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700">• [2026-07-24 12:15] Admin approved admission for Tanvir Hasan Sabbit (Class 6)</li>
                  <li className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700">• [2026-07-24 11:30] Teacher Md. Ruhul Amin submitted Half Yearly Marks</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: NOTICE BOARD CMS & PUBLISHING SYSTEM */}
        {activeTab === "notices" && (
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white font-serif border-l-4 border-[#0d9488] pl-2 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-[#0d9488]" />
                  <span>{isBn ? "নোটিশ প্রদান ও সিএমএস প্যানেল" : "Official Notice Publishing & Management CMS"}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Publish, edit, pin urgent announcements, attach documents & broadcast instantly to students & teachers
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowAddNoticeModal(true)}
                  className="px-4 py-2 rounded-xl bg-[#0d9488] hover:bg-teal-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isBn ? "নতুন নোটিশ প্রকাশ করুন" : "Publish New Notice"}</span>
                </button>
                <button
                  onClick={onOpenAiNotice}
                  className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                  <span>{isBn ? "এআই ড্রাফটার" : "AI Notice Generator"}</span>
                </button>
              </div>
            </div>

            {/* Search & Category Filter Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={noticeSearch}
                  onChange={(e) => setNoticeSearch(e.target.value)}
                  placeholder={isBn ? "নোটিশ খুঁজুন..." : "Search notices by title or text..."}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#0d9488]"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
                {["All", "Academic", "Exam", "Admission", "Event", "Holiday", "General"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setNoticeCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      noticeCategoryFilter === cat
                        ? "bg-[#0d9488] text-white font-bold"
                        : "bg-slate-800 text-slate-400 border border-slate-700 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Notices List Cards */}
            <div className="space-y-3">
              {filteredNotices.map((notice) => (
                <div
                  key={notice.id}
                  className={`p-4 rounded-xl border transition-all ${
                    notice.pinned
                      ? "bg-slate-800/90 border-amber-500/50 shadow-md"
                      : "bg-slate-800/50 border-slate-700"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {notice.pinned && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                            <Pin className="w-3 h-3 text-amber-400 fill-amber-400" />
                            PINNED TO TOP
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-teal-500/20 text-teal-300 border border-teal-500/30">
                          {notice.category}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">Date: {notice.date}</span>
                        <span className="text-[11px] text-slate-400 font-mono">Audience: {notice.audience}</span>
                      </div>

                      <h4 className="text-base font-bold text-white font-serif">{notice.title}</h4>
                      {notice.bnTitle && notice.bnTitle !== notice.title && (
                        <p className="text-xs font-serif text-teal-300 font-semibold">{notice.bnTitle}</p>
                      )}
                      <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">{notice.content}</p>

                      {notice.attachmentName && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 border border-slate-700 text-xs text-teal-400 font-mono mt-1">
                          <FileText className="w-3.5 h-3.5 text-teal-400" />
                          <span>Attachment: {notice.attachmentName}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-700">
                      <button
                        onClick={() => onTogglePinNotice(notice.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                          notice.pinned
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30"
                            : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                        }`}
                      >
                        <Pin className="w-3.5 h-3.5" />
                        <span>{notice.pinned ? "Unpin" : "Pin to Top"}</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this notice?")) {
                            onDeleteNotice(notice.id);
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 text-red-300 border border-red-800 font-bold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: EXAM RESULTS & MARKSHEETS CMS */}
        {activeTab === "results" && (
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white font-serif border-l-4 border-amber-500 pl-2 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span>{isBn ? "পরীক্ষার ফলাফল ও মার্কশিট আপলোড প্যানেল" : "Exam Results Upload & Marksheet Generator CMS"}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Upload subject marks, auto-calculate GPAs/Grades & generate printable academic marksheets
                </p>
              </div>

              <button
                onClick={() => setShowAddResultModal(true)}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isBn ? "নতুন ফলাফল আপলোড করুন" : "Upload New Student Result"}</span>
              </button>
            </div>

            {/* Result Search & Class Filters */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={resultSearch}
                  onChange={(e) => setResultSearch(e.target.value)}
                  placeholder="Search by student name or ID..."
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
                {["All", "Class Six", "Class Seven", "Class Eight", "Class Nine", "Class Ten"].map((cls) => (
                  <button
                    key={cls}
                    onClick={() => setResultClassFilter(cls)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      resultClassFilter === cls
                        ? "bg-amber-600 text-white font-bold"
                        : "bg-slate-800 text-slate-400 border border-slate-700 hover:text-white"
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-300">
                <thead className="bg-slate-800 text-white uppercase text-[10px] font-bold">
                  <tr>
                    <th className="p-3">Student ID</th>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Class</th>
                    <th className="p-3">Exam Term</th>
                    <th className="p-3 text-center">Total Marks</th>
                    <th className="p-3 text-center">GPA</th>
                    <th className="p-3 text-center">Grade</th>
                    <th className="p-3 text-center">Status</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredResults.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-800/60 transition-colors">
                      <td className="p-3 font-mono font-bold text-amber-400">{r.studentId}</td>
                      <td className="p-3 font-bold text-white">{r.studentName}</td>
                      <td className="p-3">{r.class}</td>
                      <td className="p-3">{r.examType} ({r.year})</td>
                      <td className="p-3 text-center font-mono font-bold">{r.totalMarks}</td>
                      <td className="p-3 text-center font-mono font-extrabold text-teal-400">{r.gpa.toFixed(2)}</td>
                      <td className="p-3 text-center font-bold text-purple-400">{r.grade}</td>
                      <td className="p-3 text-center">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                          {r.status}
                        </span>
                      </td>
                      <td className="p-3 text-center space-x-2">
                        <button
                          onClick={() => setSelectedMarksheet(r)}
                          className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-[10px] inline-flex items-center gap-1"
                        >
                          <Printer className="w-3 h-3" />
                          <span>Marksheet</span>
                        </button>
                        <button
                          onClick={() => onDeleteResult(r.id)}
                          className="px-2 py-1 rounded-lg bg-red-950 text-red-300 hover:bg-red-900 border border-red-800 font-bold text-[10px]"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: CANTEEN, RESTAURANT & FIBER BROADBAND UTILITY SYSTEM */}
        {activeTab === "canteen_fiber" && (
          <div className="space-y-6">
            {/* 1. REGISTERED RESTAURANT & CANTEEN SECTION */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-serif">
                      {isBn ? "নিবন্ধিত রেস্তোরাঁ ও ক্যাফেটেরিয়া সিস্টেম" : "Registered Canteen & Restaurant Vendor Portal"}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Food safety license, hygiene ratings, daily menu management & student meal orders
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowAddMenuItemModal(true)}
                  className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isBn ? "মেন্যুতে খাবার যুক্ত করুন" : "Add Canteen Menu Item"}</span>
                </button>
              </div>

              {canteenVendors.map((vendor) => (
                <div key={vendor.id} className="space-y-4">
                  {/* Vendor Details Card */}
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="text-slate-500 text-[10px] uppercase font-bold block">Restaurant Name</span>
                      <strong className="text-white font-serif text-sm block">{vendor.restaurantName}</strong>
                      <span className="text-teal-400 text-[11px] font-semibold">{vendor.bnRestaurantName}</span>
                    </div>

                    <div>
                      <span className="text-slate-500 text-[10px] uppercase font-bold block">Vendor Partner & License</span>
                      <strong className="text-slate-200">{vendor.ownerName}</strong>
                      <p className="text-slate-400 font-mono text-[11px] mt-0.5">License: {vendor.licenseNo}</p>
                    </div>

                    <div>
                      <span className="text-slate-500 text-[10px] uppercase font-bold block">Hygiene & Safety Rating</span>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded font-extrabold text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800">
                        {vendor.hygieneRating}
                      </span>
                      <p className="text-slate-400 font-mono text-[11px] mt-0.5">Contract Exp: {vendor.contractExpiry}</p>
                    </div>

                    <div>
                      <span className="text-slate-500 text-[10px] uppercase font-bold block">Status & Helpline</span>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded font-bold text-[10px] bg-teal-950 text-teal-300 border border-teal-800">
                        ● {vendor.status}
                      </span>
                      <p className="text-slate-300 font-mono text-[11px] mt-0.5">Phone: {vendor.phone}</p>
                    </div>
                  </div>

                  {/* Daily Menu Grid */}
                  <div>
                    <h4 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
                      <Coffee className="w-4 h-4 text-amber-400" />
                      <span>{isBn ? "ক্যাফেটেরিয়ার দৈনিক মেন্যু ও দাম" : "Daily Approved Canteen Food Menu"}</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
                      {vendor.dailyMenu.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex flex-col justify-between gap-2"
                        >
                          <div>
                            <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">
                              {item.category}
                            </span>
                            <h5 className="font-bold text-white text-xs mt-1 leading-snug">{item.itemName}</h5>
                          </div>
                          <div className="flex items-center justify-between border-t border-slate-700/80 pt-2">
                            <span className="font-mono font-extrabold text-amber-400 text-sm">৳ {item.price}</span>
                            <span className="text-[10px] font-bold text-emerald-400">● Available</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 2. FIBER BROADBAND & IT INFRASTRUCTURE SECTION */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center font-bold">
                    <Wifi className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-serif">
                      {isBn ? "হাই-স্পিড ফাইভার অপটিক্যাল ব্যাকবোন ও নেটওয়ার্ক" : "High-Speed Fiber Broadband Infrastructure System"}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Dedicated FTTH optical backbone, router access points & bandwidth monitoring
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-bold font-mono">
                    ● BANDWIDTH ACTIVE: {fiberNetwork.bandwidthMbps} Mbps
                  </span>
                </div>
              </div>

              {/* Fiber Status Card */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold block">ISP Provider</span>
                  <strong className="text-white font-mono text-xs block mt-0.5">{fiberNetwork.ispProvider}</strong>
                  <span className="text-slate-400 text-[11px] font-mono">{fiberNetwork.connectionType}</span>
                </div>

                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold block">Static Gateway IP Subnet</span>
                  <strong className="text-teal-400 font-mono text-xs block mt-0.5">{fiberNetwork.ipAddress}</strong>
                  <span className="text-emerald-400 text-[10px] font-bold">Encrypted Fiber Line</span>
                </div>

                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold block">Monthly Utility Billing</span>
                  <strong className="text-amber-400 font-mono text-xs block mt-0.5">৳ {fiberNetwork.monthlyBill} / Month</strong>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                    Status: {fiberNetwork.paymentStatus}
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold block">Access Point Nodes</span>
                  <strong className="text-slate-200 text-xs block mt-0.5">{fiberNetwork.nodes.length} Active APs</strong>
                  <span className="text-slate-400 text-[10px]">Total Connected: 123 Devices</span>
                </div>
              </div>

              {/* Network Routers / Nodes List */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Radio className="w-4 h-4 text-teal-400" />
                  <span>{isBn ? "ক্যাম্পাস ওয়াইফাই ও নেটওয়ার্ক নোডসমূহ" : "Campus Wi-Fi Nodes & Router Access Points"}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {fiberNetwork.nodes.map((node, i) => (
                    <div key={i} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex items-center justify-between">
                      <div className="space-y-1">
                        <strong className="text-white text-xs block font-mono">{node.name}</strong>
                        <p className="text-slate-400 text-[11px]">{node.location}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 block">
                          ● {node.status}
                        </span>
                        <span className="text-slate-400 font-mono text-[10px] block">{node.connectedDevices} Devices</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: ALL REGISTRATION INFORMATION DIRECTORY */}
        {activeTab === "registrations" && (
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-white font-serif border-l-4 border-purple-500 pl-2 flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" />
                <span>{isBn ? "প্রতিষ্ঠানের সর্বমোট রেজিস্ট্রেশন ডাটাবেস" : "Master System Registrations Directory"}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Overview of student, teacher, online admission, restaurant canteen & fiber utility registrations
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300 uppercase text-[10px]">Student Registrations</span>
                  <Users className="w-4 h-4 text-teal-400" />
                </div>
                <div className="text-2xl font-extrabold text-teal-400 font-mono">{students.length} Enrolled</div>
                <p className="text-[10px] text-slate-400">Class 6 to Class 10 Active Profiles</p>
              </div>

              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300 uppercase text-[10px]">Teacher Registrations</span>
                  <UserCheck className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-extrabold text-purple-400 font-mono">{teachers.length} Faculty</div>
                <p className="text-[10px] text-slate-400">Department Heads & Teachers</p>
              </div>

              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300 uppercase text-[10px]">Online Admission Apps</span>
                  <GraduationCap className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-extrabold text-amber-400 font-mono">{admissions.length} Registered</div>
                <p className="text-[10px] text-slate-400">
                  {admissions.filter((a) => a.status === "Approved").length} Approved | {admissions.filter((a) => a.status === "Pending").length} Pending
                </p>
              </div>

              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300 uppercase text-[10px]">Vendor & ISP Reg.</span>
                  <Utensils className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-extrabold text-emerald-400 font-mono">2 Active Vendors</div>
                <p className="text-[10px] text-slate-400">Canteen Vendor & Fiber ISP</p>
              </div>
            </div>

            {/* Quick Registration Summary Tables */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white font-serif">Online Admissions Registration Summary</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left text-slate-300">
                  <thead className="bg-slate-800 text-white uppercase text-[10px]">
                    <tr>
                      <th className="p-2.5">App ID</th>
                      <th className="p-2.5">Student Name</th>
                      <th className="p-2.5">Applied Class</th>
                      <th className="p-2.5">Father's Name</th>
                      <th className="p-2.5">Phone</th>
                      <th className="p-2.5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {admissions.map((adm) => (
                      <tr key={adm.id}>
                        <td className="p-2.5 font-mono text-teal-400">{adm.id}</td>
                        <td className="p-2.5 font-bold text-white">{adm.studentName}</td>
                        <td className="p-2.5">{adm.appliedClass}</td>
                        <td className="p-2.5">{adm.fatherName}</td>
                        <td className="p-2.5 font-mono">{adm.phone}</td>
                        <td className="p-2.5 text-center font-bold">{adm.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ONLINE ADMISSIONS APPROVAL */}
        {activeTab === "admissions" && (
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white font-serif border-l-4 border-emerald-500 pl-2">
                  Online Admission Applications Approval System
                </h3>
                <p className="text-xs text-slate-400">Review student applications, verify attached documents & approve seats</p>
              </div>

              <div className="flex items-center gap-1">
                {["All", "Pending", "Approved", "Rejected"].map((st) => (
                  <button
                    key={st}
                    onClick={() => setAdmissionFilter(st)}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                      admissionFilter === st
                        ? "bg-[#0d9488] text-white"
                        : "bg-slate-800 text-slate-400 border border-slate-700 hover:text-white"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredAdmissions.map((adm) => (
                <div
                  key={adm.id}
                  className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{adm.studentName}</span>
                      <span className="font-mono text-emerald-400 text-[10px]">ID: {adm.id}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          adm.status === "Approved"
                            ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                            : adm.status === "Rejected"
                            ? "bg-red-950 text-red-300 border border-red-800"
                            : "bg-amber-950 text-amber-300 border border-amber-800"
                        }`}
                      >
                        {adm.status}
                      </span>
                    </div>
                    <p className="text-slate-400">
                      Applied Class: <strong>{adm.appliedClass}</strong> ({adm.group || "General"}) | Father: <strong>{adm.fatherName}</strong> | Phone: <strong>{adm.phone}</strong>
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Attached Documents: {adm.documents?.birthCertificateName}, {adm.documents?.photoName}, {adm.documents?.guardianNidName}
                    </p>
                    {adm.adminComment && (
                      <p className="text-[11px] text-amber-400 italic">Admin Note: "{adm.adminComment}"</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setSelectedAdmission(adm)}
                      className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Documents
                    </button>

                    {adm.status === "Pending" && (
                      <>
                        <button
                          onClick={() => {
                            const comment = prompt("Enter approval note for student:");
                            onApproveAdmission(adm.id, comment || "Approved by Super Admin");
                          }}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            const comment = prompt("Enter rejection reason:");
                            onRejectAdmission(adm.id, comment || "Documents incomplete");
                          }}
                          className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: STUDENTS DATABASE */}
        {activeTab === "students" && (
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white font-serif border-l-4 border-blue-500 pl-2">
              All Students Database & ID Card Generator
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-300">
                <thead className="bg-slate-800 text-white uppercase text-[10px] font-bold">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Class & Section</th>
                    <th className="p-3 text-center">Roll</th>
                    <th className="p-3">Guardian</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {students.map((s) => (
                    <tr key={s.id}>
                      <td className="p-3 font-mono font-bold text-emerald-400">{s.id}</td>
                      <td className="p-3 font-bold text-white">{s.name}</td>
                      <td className="p-3">{s.class} ({s.section})</td>
                      <td className="p-3 text-center font-mono">{s.roll}</td>
                      <td className="p-3">{s.guardianName}</td>
                      <td className="p-3 font-mono">{s.phone}</td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => alert(`Generating Official Student ID Card for ${s.name}...`)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-bold"
                        >
                          Generate ID Card
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 8: TEACHERS & STAFF */}
        {activeTab === "teachers" && (
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white font-serif border-l-4 border-purple-500 pl-2">
              Teachers & Staff Directory
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              {teachers.map((t) => (
                <div key={t.id} className="p-4 bg-slate-800 rounded-xl border border-slate-700 space-y-2 flex gap-3">
                  <img src={t.photoUrl} alt={t.name} className="w-12 h-12 rounded-lg object-cover shrink-0 border border-slate-600" />
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-white text-sm">{t.name}</h4>
                    <p className="text-teal-400 font-semibold">{t.designation} ({t.department})</p>
                    <p className="text-slate-400">ID: {t.id} | Phone: {t.phone}</p>
                    <p className="text-[10px] text-slate-500">Subjects: {t.subjects.join(", ")}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 11: MYSQL DATABASE SCHEMA EXPORTER */}
        {activeTab === "database" && (
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white font-serif border-l-4 border-emerald-500 pl-2">
                  Complete Production MySQL Database DDL & Seeders
                </h3>
                <p className="text-xs text-slate-400">
                  Includes full MySQL schema, foreign keys, tables, sample seed data & indexes
                </p>
              </div>

              <button
                onClick={handleDownloadSql}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download SQL File (.sql)
              </button>
            </div>

            <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto max-h-[500px]">
              {mySqlDdl}
            </pre>
          </div>
        )}

        {/* TAB 12: SECURITY & ADMIN CREDENTIALS */}
        {activeTab === "security" && (
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-5 max-w-3xl">
            <h3 className="text-base font-bold text-white font-serif border-l-4 border-amber-500 pl-2 flex items-center gap-2">
              <Lock className="w-5 h-5 text-amber-500" />
              <span>System Credentials & Security Settings</span>
            </h3>

            {/* Clear Credentials Card */}
            <div className="p-4 bg-slate-950 rounded-xl border-2 border-amber-500/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-amber-400" />
                  SUPER ADMIN CREDENTIALS (CLEAR ACCESS)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  MASTER KEY
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs text-slate-200">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Admin Username / ID:</span>
                  <strong className="text-teal-400 text-sm">admin</strong>
                  <span className="text-slate-500 text-[10px] block mt-1">(Alternate: ADMIN-001)</span>
                </div>

                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Master Password:</span>
                  <strong className="text-purple-400 text-sm">admin123</strong>
                  <span className="text-slate-500 text-[10px] block mt-1">(Role: Super Administrator)</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 bg-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">JWT Authentication & Role-Based Access (RBAC)</p>
                  <p className="text-[10px] text-slate-400">Enforces JWT authorization on all admin & teacher endpoints</p>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                  ACTIVE
                </span>
              </div>

              <div className="p-3 bg-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">CSRF, XSS & SQL Injection Safeguards</p>
                  <p className="text-[10px] text-slate-400">Parameterized database queries and sanitized payload handling</p>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                  ACTIVE
                </span>
              </div>

              <div className="p-3 bg-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Automatic Daily Database Backup</p>
                  <p className="text-[10px] text-slate-400">Encrypted daily backups stored securely</p>
                </div>
                <button
                  onClick={() => alert("Creating manual encrypted cloud backup...")}
                  className="px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px]"
                >
                  Run Backup Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL 1: PUBLISH NEW NOTICE */}
      {showAddNoticeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 max-w-lg w-full rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white font-serif flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#0d9488]" />
                <span>{isBn ? "নতুন নোটিশ প্রকাশ করুন" : "Publish Official Announcement Notice"}</span>
              </h3>
              <button
                onClick={() => setShowAddNoticeModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishNotice} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-300">Notice Title (English)*</label>
                <input
                  type="text"
                  required
                  value={newNoticeTitle}
                  onChange={(e) => setNewNoticeTitle(e.target.value)}
                  placeholder="e.g. SSC Exam 2026 Registration & Admit Card Notice"
                  className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">Notice Title (বাংলা)</label>
                <input
                  type="text"
                  value={newNoticeBnTitle}
                  onChange={(e) => setNewNoticeBnTitle(e.target.value)}
                  placeholder="যেমন: এসএসসি পরীক্ষা ২০২৬ সংক্রান্ত বিশেষ বিজ্ঞপ্তি"
                  className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white font-serif"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Category</label>
                  <select
                    value={newNoticeCategory}
                    onChange={(e) => setNewNoticeCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Exam">Exam</option>
                    <option value="Admission">Admission</option>
                    <option value="Event">Event</option>
                    <option value="Holiday">Holiday</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Audience</label>
                  <select
                    value={newNoticeAudience}
                    onChange={(e) => setNewNoticeAudience(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white"
                  >
                    <option value="All">All (Public)</option>
                    <option value="Students">Students Only</option>
                    <option value="Teachers">Teachers Only</option>
                    <option value="Parents">Parents Only</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">Notice Description / Content*</label>
                <textarea
                  required
                  rows={4}
                  value={newNoticeContent}
                  onChange={(e) => setNewNoticeContent(e.target.value)}
                  placeholder="Enter notice details, instructions, date schedules..."
                  className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">Attachment Name / File Link (Optional)</label>
                <input
                  type="text"
                  value={newNoticeAttachment}
                  onChange={(e) => setNewNoticeAttachment(e.target.value)}
                  placeholder="e.g. SSC_Registration_Routine_2026.pdf"
                  className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white font-mono"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="pinNotice"
                  checked={newNoticePinned}
                  onChange={(e) => setNewNoticePinned(e.target.checked)}
                  className="w-4 h-4 accent-[#0d9488]"
                />
                <label htmlFor="pinNotice" className="font-bold text-amber-300 cursor-pointer flex items-center gap-1">
                  <Pin className="w-3.5 h-3.5" />
                  <span>Pin this notice to top of Notice Board</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddNoticeModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#0d9488] hover:bg-teal-600 text-white font-bold flex items-center gap-1.5 shadow"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>Publish Notice</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: UPLOAD NEW RESULT */}
      {showAddResultModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 max-w-xl w-full rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white font-serif flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>Upload Student Examination Marks & Results</span>
              </h3>
              <button
                onClick={() => setShowAddResultModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishResult} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Select Student*</label>
                  <select
                    value={resStudentId}
                    onChange={(e) => setResStudentId(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white"
                  >
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.class} - Roll {s.roll})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Exam Term*</label>
                  <select
                    value={resExamType}
                    onChange={(e) => setResExamType(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white"
                  >
                    <option value="Half Yearly">Half Yearly 2026</option>
                    <option value="Final Examination">Final Examination 2026</option>
                    <option value="First Term">First Term 2026</option>
                    <option value="Test Examination">Test Examination / Model Test</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <p className="font-bold text-amber-400 text-[11px]">Enter Subject-Wise Obtained Marks (Out of 100):</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-400 block">Bangla</label>
                    <input
                      type="number"
                      max={100}
                      min={0}
                      value={resBangla}
                      onChange={(e) => setResBangla(Number(e.target.value))}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block">English</label>
                    <input
                      type="number"
                      max={100}
                      min={0}
                      value={resEnglish}
                      onChange={(e) => setResEnglish(Number(e.target.value))}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block">Mathematics</label>
                    <input
                      type="number"
                      max={100}
                      min={0}
                      value={resMath}
                      onChange={(e) => setResMath(Number(e.target.value))}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block">Science</label>
                    <input
                      type="number"
                      max={100}
                      min={0}
                      value={resScience}
                      onChange={(e) => setResScience(Number(e.target.value))}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block">BGS</label>
                    <input
                      type="number"
                      max={100}
                      min={0}
                      value={resBgs}
                      onChange={(e) => setResBgs(Number(e.target.value))}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block">ICT (Out of 50)</label>
                    <input
                      type="number"
                      max={50}
                      min={0}
                      value={resIct}
                      onChange={(e) => setResIct(Number(e.target.value))}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddResultModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold flex items-center gap-1.5 shadow"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Publish Result</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: ADD CANTEEN MENU ITEM */}
      {showAddMenuItemModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 max-w-md w-full rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white font-serif flex items-center gap-2">
                <Coffee className="w-5 h-5 text-amber-400" />
                <span>Add Canteen Food Menu Item</span>
              </h3>
              <button
                onClick={() => setShowAddMenuItemModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMenuItem} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-300">Item Name*</label>
                <input
                  type="text"
                  required
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="e.g. Fresh Hot Paratha & Veg Curry"
                  className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Category</label>
                  <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white"
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Snack">Snack</option>
                    <option value="Beverage">Beverage</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Price (৳ BDT)*</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg border border-slate-700 bg-slate-950 text-white font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddMenuItemModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold flex items-center gap-1.5 shadow"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Save Menu Item</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: MARKSHEET / TRANSCRIPT PRINT PREVIEW */}
      {selectedMarksheet && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-2xl w-full rounded-2xl shadow-2xl p-6 space-y-5 text-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <School className="w-6 h-6 text-[#0d9488]" />
                <span className="font-bold font-serif text-lg">Official Academic Marksheet Transcript</span>
              </div>
              <button
                onClick={() => setSelectedMarksheet(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4 font-sans text-xs">
              <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-3">
                <h2 className="text-lg font-bold text-[#0d9488] font-serif">BAHUKA HIGH SCHOOL, SIRAJGANJ</h2>
                <p className="text-[11px] text-slate-500">EIIN: 131220 | School Code: 3765 | Established 1967</p>
                <span className="inline-block mt-2 px-3 py-1 rounded bg-teal-500/20 text-[#0d9488] font-extrabold uppercase tracking-wider text-[10px]">
                  {selectedMarksheet.examType.toUpperCase()} - {selectedMarksheet.year}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <p>Student Name: <strong className="text-slate-900 dark:text-white">{selectedMarksheet.studentName}</strong></p>
                <p>Student ID: <strong className="font-mono text-teal-600">{selectedMarksheet.studentId}</strong></p>
                <p>Class: <strong>{selectedMarksheet.class}</strong></p>
                <p>Status: <strong className="text-emerald-600">{selectedMarksheet.status}</strong></p>
              </div>

              <table className="w-full text-xs text-left border-collapse border border-slate-200 dark:border-slate-800">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                    <th className="p-2 border border-slate-200 dark:border-slate-800">Subject</th>
                    <th className="p-2 text-center border border-slate-200 dark:border-slate-800">Full Marks</th>
                    <th className="p-2 text-center border border-slate-200 dark:border-slate-800">Obtained</th>
                    <th className="p-2 text-center border border-slate-200 dark:border-slate-800">Grade</th>
                    <th className="p-2 text-center border border-slate-200 dark:border-slate-800">GP</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedMarksheet.subjects.map((s, idx) => (
                    <tr key={idx} className="border-b border-slate-200 dark:border-slate-800">
                      <td className="p-2 border border-slate-200 dark:border-slate-800 font-semibold">{s.name}</td>
                      <td className="p-2 text-center border border-slate-200 dark:border-slate-800 font-mono">{s.fullMarks}</td>
                      <td className="p-2 text-center border border-slate-200 dark:border-slate-800 font-mono font-bold text-[#0d9488]">{s.obtainedMarks}</td>
                      <td className="p-2 text-center border border-slate-200 dark:border-slate-800 font-bold">{s.grade}</td>
                      <td className="p-2 text-center border border-slate-200 dark:border-slate-800 font-mono">{s.point.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex items-center justify-between p-3 bg-teal-50 dark:bg-teal-950/60 rounded-lg border border-teal-200 dark:border-teal-800 font-mono text-xs">
                <span>Total Obtained: <strong>{selectedMarksheet.totalMarks}</strong></span>
                <span className="text-[#0d9488] text-sm">GPA: <strong>{selectedMarksheet.gpa.toFixed(2)}</strong> ({selectedMarksheet.grade})</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setSelectedMarksheet(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 font-bold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-[#0d9488] text-white font-bold text-xs flex items-center gap-1.5 shadow"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Marksheet</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: VIEW ADMISSION DOCUMENT */}
      {selectedAdmission && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 max-w-xl w-full rounded-2xl shadow-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white font-serif border-b border-slate-800 pb-2">
              Submitted Documents for {selectedAdmission.studentName}
            </h3>

            <div className="space-y-2 text-xs text-slate-300">
              <p>Application ID: <strong className="text-emerald-400">{selectedAdmission.id}</strong></p>
              <p>Applied Class: <strong>{selectedAdmission.appliedClass}</strong></p>
              <p>Father: <strong>{selectedAdmission.fatherName}</strong> | Phone: <strong>{selectedAdmission.phone}</strong></p>
              <p>Address: <strong>{selectedAdmission.address}</strong></p>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1 mt-3">
                <p className="font-bold text-white">Uploaded Files:</p>
                <p>• Birth Certificate: {selectedAdmission.documents?.birthCertificateName || "Digital_Birth_Certificate.pdf"}</p>
                <p>• Student Photo: {selectedAdmission.documents?.photoName || "Student_Passport_Photo.jpg"}</p>
                <p>• Guardian NID: {selectedAdmission.documents?.guardianNidName || "Guardian_NID_Card.pdf"}</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
              <button
                onClick={() => setSelectedAdmission(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
