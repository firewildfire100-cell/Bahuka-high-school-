import React, { useState, useEffect } from "react";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSlider } from "./components/public/HeroSlider";
import { NoticeBoard } from "./components/public/NoticeBoard";
import { SchoolProfile } from "./components/public/SchoolProfile";
import { GallerySection } from "./components/public/GallerySection";
import { OnlineAdmissionForm } from "./components/public/OnlineAdmissionForm";
import { ContactSection } from "./components/public/ContactSection";
import { StudentPortal } from "./components/student/StudentPortal";
import { TeacherPortal } from "./components/teacher/TeacherPortal";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { AiAssistantModal } from "./components/common/AiAssistantModal";
import { PortalLoginGateway } from "./components/auth/PortalLoginGateway";
import { Role, Student, Teacher, AdmissionApplication, Notice, StudentResult, CanteenVendor, FiberNetworkConfig } from "./types";
import { subscribeAdmissions, saveAdmissionToFirestore, updateAdmissionStatusInFirestore } from "./lib/firebase";
import { LogOut, Sun, Moon, UserCheck, ShieldCheck, GraduationCap, Users } from "lucide-react";
import {
  initialSchoolInfo,
  initialStudents,
  initialTeachers,
  initialNotices,
  initialAdmissions,
  initialResults,
  initialFeeRecords,
  initialRoutines,
  initialGallery,
  initialLibraryBooks,
  initialVisitorStats,
  initialCanteenVendors,
  initialFiberNetwork,
  sampleMySqlDdl,
} from "./data/initialData";

export default function App() {
  const [currentRole, setCurrentRole] = useState<Role>("public");
  const [isBn, setIsBn] = useState<boolean>(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem("bhs_theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    return "light";
  });

  // State
  const [schoolInfo] = useState(initialSchoolInfo);
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [notices, setNotices] = useState<Notice[]>(initialNotices);
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>(() => {
    try {
      const saved = localStorage.getItem("bhs_admissions");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error("Failed to load admissions from localStorage", e);
    }
    return initialAdmissions;
  });

  useEffect(() => {
    try {
      localStorage.setItem("bhs_admissions", JSON.stringify(admissions));
    } catch (e) {
      console.error("Failed to save admissions to localStorage", e);
    }
  }, [admissions]);

  // Firestore Real-time Sync
  useEffect(() => {
    const unsubscribe = subscribeAdmissions((firestoreAdmissions) => {
      setAdmissions(firestoreAdmissions);
    });
    return () => unsubscribe();
  }, []);
  const [results, setResults] = useState<StudentResult[]>(initialResults);
  const [feeRecords] = useState(initialFeeRecords);
  const [routines] = useState(initialRoutines);
  const [galleryItems] = useState(initialGallery);
  const [libraryBooks] = useState(initialLibraryBooks);
  const [visitorStats] = useState(initialVisitorStats);
  const [canteenVendors, setCanteenVendors] = useState<CanteenVendor[]>(initialCanteenVendors);
  const [fiberNetwork, setFiberNetwork] = useState<FiberNetworkConfig>(initialFiberNetwork);

  // Authenticated User State
  const [authenticatedUser, setAuthenticatedUser] = useState<{
    role: Role;
    id: string;
    name: string;
    details?: any;
  } | null>(null);

  // AI Modal State
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");

  // Theme Sync
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      root.classList.remove("dark");
      document.body.classList.remove("dark");
    }
    try {
      localStorage.setItem("bhs_theme", theme);
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleOpenAiModal = (promptText: string = "") => {
    setAiPrompt(promptText);
    setAiModalOpen(true);
  };

  const handleRegisterStudent = (newStudent: Student) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  const handleRegisterTeacher = (newTeacher: Teacher) => {
    setTeachers((prev) => [newTeacher, ...prev]);
  };

  // Admission Handlers
  const handleAddAdmission = (newApp: AdmissionApplication) => {
    setAdmissions((prev) => [newApp, ...prev.filter((a) => a.id !== newApp.id)]);
    saveAdmissionToFirestore(newApp);
  };

  const handleApproveAdmission = (id: string, comment: string) => {
    setAdmissions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Approved", adminComment: comment } : a))
    );
    updateAdmissionStatusInFirestore(id, "Approved", comment);
  };

  const handleRejectAdmission = (id: string, comment: string) => {
    setAdmissions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Rejected", adminComment: comment } : a))
    );
    updateAdmissionStatusInFirestore(id, "Rejected", comment);
  };

  // Notice Handlers
  const handleAddNotice = (newNotice: Notice) => {
    setNotices((prev) => [newNotice, ...prev]);
  };

  const handleDeleteNotice = (id: string) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  };

  const handleTogglePinNotice = (id: string) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  };

  // Result Handlers
  const handleAddResult = (newResult: StudentResult) => {
    setResults((prev) => [newResult, ...prev]);
  };

  const handleDeleteResult = (id: string) => {
    setResults((prev) => prev.filter((r) => r.id !== id));
  };

  // Canteen Vendor Handlers
  const handleAddCanteenVendor = (vendor: CanteenVendor) => {
    setCanteenVendors((prev) => [vendor, ...prev]);
  };

  const handleAddCanteenMenuItem = (vendorId: string, item: any) => {
    setCanteenVendors((prev) =>
      prev.map((v) =>
        v.id === vendorId ? { ...v, dailyMenu: [...v.dailyMenu, item] } : v
      )
    );
  };

  // Fiber Network Handler
  const handleUpdateFiberNetwork = (updated: FiberNetworkConfig) => {
    setFiberNetwork(updated);
  };

  const handleNavigateSection = (section: string) => {
    if (section === "portal") {
      setCurrentRole("student");
      return;
    }
    if (currentRole !== "public") {
      setCurrentRole("public");
    }
    setTimeout(() => {
      const targetId = section === "admission" ? "admission-section" : section === "gallery" ? "gallery-section" : section === "contact" ? "contact-section" : section === "notices" ? "notice-board" : "top";
      const el = document.getElementById(targetId) || document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 100);
  };

  const isRoleAuthenticated = currentRole === "public" || (authenticatedUser && authenticatedUser.role === currentRole);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Top Universal Navbar */}
      <Navbar
        schoolInfo={schoolInfo}
        currentRole={currentRole}
        onRoleChange={(role) => {
          setCurrentRole(role);
        }}
        isBn={isBn}
        onToggleLanguage={() => setIsBn(!isBn)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenAi={() => handleOpenAiModal("Draft an official academic notice for Bahuka High School...")}
        setActiveSection={handleNavigateSection}
      />

      {/* Authenticated Portal Session Header (when inside a portal) */}
      {currentRole !== "public" && isRoleAuthenticated && (
        <div className="bg-[#0f172a] text-white px-4 py-2 border-b border-slate-800 shadow-sm">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-[#0d9488] text-white font-extrabold text-[10px] uppercase">
                {currentRole.toUpperCase()} SESSION ACTIVE
              </span>
              <span className="font-semibold text-slate-200">
                Logged in as: <strong className="text-teal-300">{authenticatedUser?.name}</strong> (ID: {authenticatedUser?.id})
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Day / Night Mode Option */}
              <button
                onClick={toggleTheme}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center gap-1.5 border border-slate-700 transition-colors cursor-pointer"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    <span>Switch to Day Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-indigo-300" />
                    <span>Switch to Night Mode</span>
                  </>
                )}
              </button>

              {/* Log Out Button */}
              <button
                onClick={() => {
                  setAuthenticatedUser(null);
                }}
                className="px-2.5 py-1 rounded bg-red-600/80 hover:bg-red-600 text-white font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {currentRole === "public" && (
          <div className="space-y-0">
            {/* Homepage Hero Slider with Stats Bar */}
            <HeroSlider schoolInfo={schoolInfo} isBn={isBn} setActiveSection={handleNavigateSection} />

            {/* Public Notice Board & Announcement Search */}
            <NoticeBoard notices={notices} isBn={isBn} />

            {/* School Profile, History, Committee, Teachers & Facilities */}
            <SchoolProfile schoolInfo={schoolInfo} teachers={teachers} isBn={isBn} />

            {/* Photo & Video Campus Gallery */}
            <GallerySection galleryItems={galleryItems} isBn={isBn} />

            {/* Online Student Admission Portal */}
            <OnlineAdmissionForm isBn={isBn} onSubmitAdmission={handleAddAdmission} />

            {/* Contact Details, Interactive Google Map & FAQ */}
            <ContactSection schoolInfo={schoolInfo} isBn={isBn} />
          </div>
        )}

        {/* If current role requires login and user is not authenticated for this role, show Gateway */}
        {currentRole !== "public" && !isRoleAuthenticated && (
          <PortalLoginGateway
            targetRole={currentRole}
            onRoleChange={setCurrentRole}
            onLoginSuccess={(user) => {
              setAuthenticatedUser(user);
            }}
            onRegisterStudent={handleRegisterStudent}
            onRegisterTeacher={handleRegisterTeacher}
            isBn={isBn}
            theme={theme}
            onToggleTheme={toggleTheme}
            students={students}
            teachers={teachers}
            onBackToPublic={() => setCurrentRole("public")}
          />
        )}

        {currentRole === "student" && isRoleAuthenticated && (
          <StudentPortal
            students={students}
            results={results}
            routines={routines}
            notices={notices}
            feeRecords={feeRecords}
            isBn={isBn}
            onOpenAiAdvice={(std: Student) =>
              handleOpenAiModal(`Provide personalized academic advice for student ${std.name} with GPA ${std.gpa}...`)
            }
          />
        )}

        {currentRole === "teacher" && isRoleAuthenticated && (
          <TeacherPortal
            teachers={teachers}
            students={students}
            routines={routines}
            results={results}
            admissions={admissions}
            isBn={isBn}
            onOpenAiNotice={() => handleOpenAiModal("Draft a subject exam paper syllabus or notice...")}
            onApproveAdmission={handleApproveAdmission}
            onRejectAdmission={handleRejectAdmission}
          />
        )}

        {currentRole === "admin" && isRoleAuthenticated && (
          <AdminDashboard
            schoolInfo={schoolInfo}
            students={students}
            teachers={teachers}
            notices={notices}
            admissions={admissions}
            results={results}
            feeRecords={feeRecords}
            libraryBooks={libraryBooks}
            visitorStats={visitorStats}
            canteenVendors={canteenVendors}
            fiberNetwork={fiberNetwork}
            mySqlDdl={sampleMySqlDdl}
            isBn={isBn}
            onOpenAiNotice={() => handleOpenAiModal("Draft an administrative decision notice for school staff...")}
            onApproveAdmission={handleApproveAdmission}
            onRejectAdmission={handleRejectAdmission}
            onAddNotice={handleAddNotice}
            onDeleteNotice={handleDeleteNotice}
            onTogglePinNotice={handleTogglePinNotice}
            onAddResult={handleAddResult}
            onDeleteResult={handleDeleteResult}
            onAddCanteenVendor={handleAddCanteenVendor}
            onAddCanteenMenuItem={handleAddCanteenMenuItem}
            onUpdateFiberNetwork={handleUpdateFiberNetwork}
          />
        )}
      </main>

      {/* Universal Footer */}
      <Footer schoolInfo={schoolInfo} isBn={isBn} setActiveSection={handleNavigateSection} />

      {/* Gemini AI Assistant Modal */}
      <AiAssistantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        initialPrompt={aiPrompt}
        isBn={isBn}
      />
    </div>
  );
}
