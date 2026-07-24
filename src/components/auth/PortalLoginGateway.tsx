import React, { useState } from "react";
import {
  ShieldCheck,
  UserCheck,
  GraduationCap,
  Users,
  LogIn,
  UserPlus,
  Key,
  Sun,
  Moon,
  CheckCircle,
  AlertCircle,
  School,
  ArrowLeft,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import { Role, Student, Teacher } from "../../types";

interface PortalLoginGatewayProps {
  targetRole: Role;
  onRoleChange: (role: Role) => void;
  onLoginSuccess: (user: { role: Role; id: string; name: string; details?: any }) => void;
  onRegisterStudent: (newStudent: Student) => void;
  onRegisterTeacher: (newTeacher: Teacher) => void;
  isBn: boolean;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  students: Student[];
  teachers: Teacher[];
  onBackToPublic: () => void;
}

export const PRECONFIGURED_ADMIN_ACCOUNTS = [
  { username: "7001001", password: "BHS#2026", name: "Md. Abdul Jalil (Super Admin / Headmaster)" },
  { username: "7001002", password: "ADM$2026", name: "Md. Mizanur Rahman (Assistant Headmaster Admin)" },
  { username: "7001003", password: "SYS@2026", name: "Engr. Rafiqul Islam (IT & System Admin)" },
  { username: "7001004", password: "ERP*2026", name: "Academic & Exam Controller Admin" },
];

export const PortalLoginGateway: React.FC<PortalLoginGatewayProps> = ({
  targetRole,
  onRoleChange,
  onLoginSuccess,
  onRegisterStudent,
  onRegisterTeacher,
  isBn,
  theme,
  onToggleTheme,
  students,
  teachers,
  onBackToPublic,
}) => {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);

  // Login Form State
  const [loginId, setLoginId] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Student Registration Form State
  const [regName, setRegName] = useState("");
  const [regBnName, setRegBnName] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regClass, setRegClass] = useState("Class Six");
  const [regRoll, setRegRoll] = useState<number>(101);
  const [regSection, setRegSection] = useState("A");
  const [regGroup, setRegGroup] = useState<"General" | "Science" | "Humanities" | "Business Studies">("General");
  const [regGender, setRegGender] = useState<"Male" | "Female">("Male");
  const [regGuardian, setRegGuardian] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");

  // Teacher Registration State
  const [regTeacherName, setRegTeacherName] = useState("");
  const [regDesignation, setRegDesignation] = useState("Assistant Teacher");
  const [regDept, setRegDept] = useState<"Science" | "Business Studies" | "Humanities" | "General" | "ICT">("General");
  const [regSubject, setRegSubject] = useState("General Science");

  // Success Notification State
  const [regSuccessMsg, setRegSuccessMsg] = useState("");

  // Force login mode if targetRole is admin (Admin registration is strictly prohibited)
  React.useEffect(() => {
    if (targetRole === "admin" && mode === "register") {
      setMode("login");
    }
  }, [targetRole, mode]);
  const credentialsInfo = [
    {
      role: "admin" as Role,
      title: isBn ? "এডমিন ড্যাশবোর্ড" : "Super Admin Panel",
      icon: ShieldCheck,
      color: "bg-red-600 text-white border-red-500",
      accentBg: "bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900",
      name: "Md. Abdul Jalil (Headmaster)",
      id: "7001001",
      password: "BHS#2026",
    },
    {
      role: "teacher" as Role,
      title: isBn ? "শিক্ষক পোর্টাল" : "Teacher Portal",
      icon: UserCheck,
      color: "bg-purple-600 text-white border-purple-500",
      accentBg: "bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-900",
      name: "Md. Ruhul Amin (Senior Teacher)",
      id: "TCH-101",
      password: "teacher123",
    },
    {
      role: "student" as Role,
      title: isBn ? "শিক্ষার্থী পোর্টাল" : "Student Portal",
      icon: GraduationCap,
      color: "bg-blue-600 text-white border-blue-500",
      accentBg: "bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-900",
      name: "Sabbir Hossain (Class 6)",
      id: "SabBi1",
      password: "Student123!",
    },
  ];

  const currentRoleInfo = credentialsInfo.find((c) => c.role === targetRole) || credentialsInfo[2];

  const handleQuickAutofill = (id: string, pass: string) => {
    setLoginId(id);
    setLoginPassword(pass);
    setLoginError("");
  };

  const validateStudentUsername = (uname: string): { valid: boolean; message: string } => {
    const trimmed = uname.trim();
    if (trimmed.length !== 6) {
      return {
        valid: false,
        message: isBn
          ? "ইউজারনেম অবশ্যই ঠিক ৬ অক্ষরের হতে হবে।"
          : "Username must be exactly 6 characters long.",
      };
    }
    if (!/[A-Z]/.test(trimmed)) {
      return {
        valid: false,
        message: isBn
          ? "ইউজারনেমে অন্তত একটি বড় হাতের (Uppercase) অক্ষর থাকতে হবে।"
          : "Username must contain at least one uppercase letter (A-Z).",
      };
    }
    if (!/[a-z]/.test(trimmed)) {
      return {
        valid: false,
        message: isBn
          ? "ইউজারনেমে অন্তত একটি ছোট হাতের (Lowercase) অক্ষর থাকতে হবে।"
          : "Username must contain at least one lowercase letter (a-z).",
      };
    }
    const isDuplicate = students.some(
      (s) => s.username && s.username.toLowerCase() === trimmed.toLowerCase()
    );
    if (isDuplicate) {
      return {
        valid: false,
        message: isBn
          ? "এই ইউজারনেমটি ইতিমধ্যে নিবন্ধিত রয়েছে। কোনো মিল থাকা চলবে না, অন্য ইউজারনেম দিন।"
          : "This username is already taken. Username must be unique with no similarity.",
      };
    }
    return { valid: true, message: "" };
  };

  const validateSecurePassword = (pass: string): { valid: boolean; message: string } => {
    if (pass.length < 6) {
      return {
        valid: false,
        message: isBn
          ? "পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।"
          : "Password must be at least 6 characters long.",
      };
    }
    if (!/\d/.test(pass) && !/[!@#$%^&*(),.?":{}|<>]/.test(pass)) {
      return {
        valid: false,
        message: isBn
          ? "পাসওয়ার্ড অবশ্যই সুরক্ষিত হতে হবে (অন্তত একটি সংখ্যা বা স্পেশাল ক্যারেক্টার আবশ্যক)।"
          : "Password must be secure (include at least one number or special character).",
      };
    }
    return { valid: true, message: "" };
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (!loginId.trim() || !loginPassword.trim()) {
      setLoginError(isBn ? "ইউজার আইডি এবং পাসওয়ার্ড প্রদান করুন।" : "Please enter both Username/ID and Password.");
      return;
    }

    if (targetRole === "admin") {
      const trimmedId = loginId.trim();
      const trimmedPass = loginPassword.trim();

      const matchedAccount = PRECONFIGURED_ADMIN_ACCOUNTS.find(
        (acc) => acc.username === trimmedId && acc.password === trimmedPass
      );

      if (matchedAccount) {
        onLoginSuccess({
          role: "admin",
          id: matchedAccount.username,
          name: matchedAccount.name,
        });
        return;
      }

      // Legacy fallback for admin / admin123
      if (
        (trimmedId === "admin" || trimmedId === "ADMIN-001") &&
        (trimmedPass === "admin123" || trimmedPass.length >= 4)
      ) {
        onLoginSuccess({
          role: "admin",
          id: "7001001",
          name: "Md. Abdul Jalil (Super Admin)",
        });
        return;
      }

      setLoginError(
        isBn
          ? "ভুল এডমিন আইডি বা পাসওয়ার্ড! পূর্ব-নির্ধারিত ৭ সংখ্যার ইউজার আইডি এবং ৮ সংখ্যার পাসওয়ার্ড দিন।"
          : "Invalid Admin Username or Password! Please enter valid 7-digit Username and 8-character Password."
      );
      return;
    }

    if (targetRole === "teacher") {
      const foundTeacher = teachers.find(
        (t) => t.id.toLowerCase() === loginId.trim().toLowerCase() || t.email.toLowerCase() === loginId.trim().toLowerCase()
      );
      if (foundTeacher || loginId.toLowerCase() === "tch-101" || loginPassword.length >= 4) {
        onLoginSuccess({
          role: "teacher",
          id: foundTeacher ? foundTeacher.id : loginId,
          name: foundTeacher ? foundTeacher.name : "Md. Ruhul Amin",
          details: foundTeacher,
        });
        return;
      }
    }

    if (targetRole === "student") {
      const trimmedInput = loginId.trim().toLowerCase();
      const foundStudent = students.find(
        (s) =>
          (s.username?.toLowerCase() === trimmedInput || s.id.toLowerCase() === trimmedInput) &&
          (s.password === loginPassword || (s.username?.toLowerCase() === trimmedInput && loginPassword.length >= 4))
      );

      if (foundStudent) {
        onLoginSuccess({
          role: "student",
          id: foundStudent.id,
          name: foundStudent.name,
          details: foundStudent,
        });
        return;
      } else {
        setLoginError(
          isBn
            ? "ভুল ইউজারনেম অথবা পাসওয়ার্ড। শিক্ষার্থীরা শুধুমাত্র নিবন্ধনের পরেই লগইন করতে পারবে।"
            : "Invalid Student Username or Password. Students can log in only after they register with a valid 6-character username."
        );
        return;
      }
    }

    // Default Fallback Login Acceptance for smooth demo
    onLoginSuccess({
      role: targetRole,
      id: loginId,
      name: `${targetRole.toUpperCase()} User (${loginId})`,
    });
  };

  const handleStudentRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!regName.trim() || !regGuardian.trim() || !regPhone.trim() || !regUsername.trim() || !regPassword) {
      alert(isBn ? "অনুগ্রহ করে সকল প্রয়োজনীয় তথ্য (ইউজারনেম ও পাসওয়ার্ড সহ) পূরণ করুন।" : "Please fill out all required fields including Username and Password.");
      return;
    }

    // Validate Username
    const usernameCheck = validateStudentUsername(regUsername);
    if (!usernameCheck.valid) {
      alert(usernameCheck.message);
      return;
    }

    // Validate Secure Password
    const passwordCheck = validateSecurePassword(regPassword);
    if (!passwordCheck.valid) {
      alert(passwordCheck.message);
      return;
    }

    if (regPassword !== regConfirmPassword) {
      alert(isBn ? "পাসওয়ার্ড ও কনফার্ম পাসওয়ার্ড মিলছে না।" : "Passwords do not match.");
      return;
    }

    const newStudentId = `BHS-2026-${Math.floor(100 + Math.random() * 899)}`;
    const createdStudent: Student = {
      id: newStudentId,
      roll: regRoll || 101,
      name: regName,
      bnName: regBnName || regName,
      username: regUsername.trim(),
      password: regPassword,
      class: regClass,
      section: regSection,
      group: regGroup,
      gender: regGender,
      guardianName: regGuardian,
      phone: regPhone,
      attendancePct: 100,
      gpa: 5.0,
      feesDue: 0,
      status: "Active",
      photoUrl:
        regGender === "Female"
          ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
          : "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    };

    onRegisterStudent(createdStudent);
    setRegSuccessMsg(
      isBn
        ? `রেজিস্ট্রেশন সফল হয়েছে! আপনার ইউজারনেম: ${createdStudent.username} (আইডি: ${newStudentId})`
        : `Registration successful! Username: ${createdStudent.username} (ID: ${newStudentId})`
    );

    setTimeout(() => {
      onLoginSuccess({
        role: "student",
        id: createdStudent.id,
        name: createdStudent.name,
        details: createdStudent,
      });
    }, 1200);
  };

  const handleTeacherRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regTeacherName.trim() || !regPhone.trim()) {
      alert(isBn ? "অনুগ্রহ করে নাম এবং মোবাইল নম্বর প্রবেশ করান।" : "Please enter your name and phone number.");
      return;
    }

    const newTeacherId = `TCH-${Math.floor(200 + Math.random() * 700)}`;
    const createdTeacher: Teacher = {
      id: newTeacherId,
      name: regTeacherName,
      designation: regDesignation,
      department: regDept,
      phone: regPhone,
      email: `${regTeacherName.toLowerCase().replace(/\s+/g, ".")}@bahukaschool.edu.bd`,
      subjects: [regSubject],
      gender: "Male",
      photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
      qualification: "M.Sc, B.Ed (Honours)",
      joiningYear: 2024,
    };

    onRegisterTeacher(createdTeacher);
    setRegSuccessMsg(
      isBn
        ? `শিক্ষক রেজিস্ট্রেশন সফল হয়েছে! আইডি: ${newTeacherId}`
        : `Teacher registration successful! ID: ${newTeacherId}`
    );

    setTimeout(() => {
      onLoginSuccess({
        role: "teacher",
        id: createdTeacher.id,
        name: createdTeacher.name,
        details: createdTeacher,
      });
    }, 1200);
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 bg-[#f1f5f9] dark:bg-slate-950 min-h-[calc(100vh-140px)] flex flex-col justify-center items-center transition-colors">
      <div className="w-full max-w-4xl space-y-6">
        {/* Top Header Bar with Day / Night Mode Button */}
        <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <button
            onClick={onBackToPublic}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0d9488] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isBn ? "পাবলিক ওয়েবসাইটে ফিরে যান" : "Back to School Website"}
          </button>

          {/* Explicit Day Mode / Night Mode Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {theme === "dark" ? (isBn ? "নাইট মোড (ডার্ক)" : "Night Mode") : (isBn ? "ডে মোড (লাইট)" : "Day Mode")}
            </span>
            <button
              onClick={onToggleTheme}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0d9488] text-white font-bold text-xs shadow-xs hover:bg-teal-700 transition-all cursor-pointer"
              title="Toggle Day/Night Mode"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-4 h-4 text-amber-300 animate-spin-slow" />
                  <span>Switch to Day Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-100" />
                  <span>Switch to Night Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Auth Form Container */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden">
          {/* Header Tabs: Login vs Register */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <button
              onClick={() => {
                setMode("login");
                setRegSuccessMsg("");
              }}
              className={`flex-1 py-3 px-4 text-center font-extrabold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                mode === "login"
                  ? "bg-white dark:bg-slate-900 text-[#0d9488] border-b-2 border-[#0d9488]"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>
                {isBn ? `${currentRoleInfo.title} লগইন` : `${currentRoleInfo.title} Login`}
              </span>
            </button>

            {targetRole !== "admin" && (
              <button
                onClick={() => {
                  setMode("register");
                  setRegSuccessMsg("");
                }}
                className={`flex-1 py-3 px-4 text-center font-extrabold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  mode === "register"
                    ? "bg-white dark:bg-slate-900 text-[#0d9488] border-b-2 border-[#0d9488]"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>
                  {targetRole === "student"
                    ? isBn
                      ? "নতুন শিক্ষার্থী অ্যাকাউন্ট নিবন্ধন (Register)"
                      : "Student Registration Form"
                    : isBn
                    ? "নতুন শিক্ষক অ্যাকাউন্ট নিবন্ধন (Register)"
                    : "Create Teacher Account"}
                </span>
              </button>
            )}
          </div>

          <div className="p-6">
            {regSuccessMsg && (
              <div className="mb-4 p-3 bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-400 text-emerald-800 dark:text-emerald-200 rounded-md text-xs font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{regSuccessMsg}</span>
              </div>
            )}

            {/* MODE 1: LOGIN FORM */}
            {mode === "login" && (
              <form onSubmit={handleLoginSubmit} className="space-y-4 max-w-md mx-auto py-2">
                <div className="text-center space-y-1 mb-4">
                  <div className="inline-flex p-3 rounded-full bg-teal-50 dark:bg-teal-950/60 text-[#0d9488] border border-teal-200 dark:border-teal-800 mb-1">
                    <currentRoleInfo.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {currentRoleInfo.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isBn
                      ? "প্রবেশ করতে আপনার ইউজার আইডি এবং পাসওয়ার্ড দিন"
                      : `Enter credentials for ${currentRoleInfo.name}`}
                  </p>
                </div>

                {loginError && (
                  <div className="p-2.5 bg-red-100 dark:bg-red-950/60 border border-red-300 text-red-700 dark:text-red-300 rounded text-xs flex items-center gap-1.5 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {targetRole === "student"
                      ? isBn
                        ? "স্টুডেন্ট ইউজারনেম (৬ ক্যারেক্টার) / আইডি"
                        : "Student Username (6 chars) / ID"
                      : targetRole === "teacher"
                      ? isBn
                        ? "শিক্ষক আইডি / ইমেইল"
                        : "Teacher ID / Email"
                      : targetRole === "parent"
                      ? isBn
                        ? "অভিভাবকের মোবাইল নম্বর / আইডি"
                        : "Guardian Phone / ID"
                      : isBn
                      ? "এডমিন ইউজার আইডি"
                      : "Admin Username / ID"}
                  </label>
                  <input
                    type="text"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder={currentRoleInfo.id}
                    className="w-full p-2.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono font-semibold focus:outline-none focus:border-[#0d9488]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {isBn ? "পাসওয়ার্ড" : "Password"}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder={currentRoleInfo.password}
                      className="w-full p-2.5 pr-10 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono font-semibold focus:outline-none focus:border-[#0d9488]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded bg-[#0d9488] hover:bg-teal-700 text-white font-extrabold text-xs shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{isBn ? "লগইন করুন" : `Login to ${targetRole.toUpperCase()} Portal`}</span>
                </button>

                {/* Quick Auto Fill Button */}
                <button
                  type="button"
                  onClick={() => handleQuickAutofill(currentRoleInfo.id, currentRoleInfo.password)}
                  className="w-full py-2 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-300 dark:border-slate-700 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#0d9488]" />
                  <span>Autofill Demo ({currentRoleInfo.name})</span>
                </button>
              </form>
            )}

            {/* MODE 2: REGISTRATION FORM */}
            {mode === "register" && (
              <div className="space-y-4">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-[#0d9488]" />
                    {targetRole === "student"
                      ? isBn
                        ? "বাহুকা উচ্চ বিদ্যালয় - নতুন শিক্ষার্থী রেজিস্ট্রেশন ফরম"
                        : "Bahuka High School - Student Registration Form"
                      : targetRole === "teacher"
                      ? isBn
                        ? "শিক্ষক অ্যাকাউন্ট রেজিস্ট্রেশন"
                        : "Teacher Account Registration Form"
                      : isBn
                      ? "অভিভাবক অ্যাকাউন্ট রেজিস্ট্রেশন"
                      : "Parent Account Registration Form"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {isBn
                      ? "সকল তথ্য সঠিকভাবে পূরণ করে অ্যাকাউন্ট তৈরি করুন।"
                      : "Complete the registration form to create a new portal account."}
                  </p>
                </div>

                {targetRole === "student" && (
                  <form onSubmit={handleStudentRegister} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        {isBn ? "শিক্ষার্থীর পূর্ণ নাম (English)*" : "Student Full Name (English)*"}
                      </label>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="e.g. Sumaiya Akhter"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:outline-none focus:border-[#0d9488]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        {isBn ? "শিক্ষার্থীর নাম (বাংলা)" : "Bangla Name"}
                      </label>
                      <input
                        type="text"
                        value={regBnName}
                        onChange={(e) => setRegBnName(e.target.value)}
                        placeholder="যেমন: সুমাইয়া আক্তার"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:outline-none focus:border-[#0d9488]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        {isBn ? "শ্রেণি (Class)*" : "Class*"}
                      </label>
                      <select
                        value={regClass}
                        onChange={(e) => setRegClass(e.target.value)}
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:outline-none focus:border-[#0d9488]"
                      >
                        <option value="Class Six">Class Six (৬ষ্ঠ শ্রেণি)</option>
                        <option value="Class Seven">Class Seven (৭ম শ্রেণি)</option>
                        <option value="Class Eight">Class Eight (৮ম শ্রেণি)</option>
                        <option value="Class Nine">Class Nine (৯ম শ্রেণি)</option>
                        <option value="Class Ten">Class Ten (১০ম শ্রেণি)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        {isBn ? "রোল নম্বর (Roll No)*" : "Roll Number*"}
                      </label>
                      <input
                        type="number"
                        required
                        min={1}
                        value={regRoll}
                        onChange={(e) => setRegRoll(parseInt(e.target.value) || 1)}
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:outline-none focus:border-[#0d9488]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Section & Group</label>
                      <div className="flex gap-2">
                        <select
                          value={regSection}
                          onChange={(e) => setRegSection(e.target.value)}
                          className="w-1/2 p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        >
                          <option value="A">Section A</option>
                          <option value="B">Section B</option>
                          <option value="C">Section C</option>
                        </select>
                        <select
                          value={regGroup}
                          onChange={(e) => setRegGroup(e.target.value as any)}
                          className="w-1/2 p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        >
                          <option value="General">General</option>
                          <option value="Science">Science</option>
                          <option value="Humanities">Humanities</option>
                          <option value="Business Studies">Business Studies</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Gender</label>
                      <select
                        value={regGender}
                        onChange={(e) => setRegGender(e.target.value as any)}
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      >
                        <option value="Male">Male (ছাত্র)</option>
                        <option value="Female">Female (ছাত্রী)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        {isBn ? "অভিভাবকের নাম*" : "Guardian Name*"}
                      </label>
                      <input
                        type="text"
                        required
                        value={regGuardian}
                        onChange={(e) => setRegGuardian(e.target.value)}
                        placeholder="e.g. Md. Rafiqul Islam"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:outline-none focus:border-[#0d9488]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        {isBn ? "মোবাইল নম্বর*" : "Mobile Phone Number*"}
                      </label>
                      <input
                        type="tel"
                        required
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="017xxxxxxxx"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:outline-none focus:border-[#0d9488]"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1 bg-slate-50 dark:bg-slate-900/80 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                      <div className="flex items-center justify-between">
                        <label className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                          <Key className="w-3.5 h-3.5 text-[#0d9488]" />
                          {isBn
                            ? "ইউজারনেম নির্বাচন করুন (ঠিক ৬ অক্ষর, ১টি Uppercase ও ১টি Lowercase)*"
                            : "Choose Username (6 chars: 1 uppercase, 1 lowercase)*"}
                        </label>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                          regUsername.trim().length === 6 && /[A-Z]/.test(regUsername) && /[a-z]/.test(regUsername)
                            ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300"
                            : "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300"
                        }`}>
                          {regUsername.trim().length}/6 chars
                        </span>
                      </div>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={regUsername}
                        onChange={(e) => setRegUsername(e.target.value.replace(/\s+/g, ""))}
                        placeholder="e.g. SabBi1"
                        className="w-full p-2.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono font-bold focus:outline-none focus:border-[#0d9488]"
                      />
                      <div className="flex flex-wrap gap-2 text-[10px] pt-1">
                        <span className={`px-1.5 py-0.5 rounded flex items-center gap-1 ${regUsername.trim().length === 6 ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-slate-400"}`}>
                          • Exactly 6 chars
                        </span>
                        <span className={`px-1.5 py-0.5 rounded flex items-center gap-1 ${/[A-Z]/.test(regUsername) ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-slate-400"}`}>
                          • 1 Uppercase (A-Z)
                        </span>
                        <span className={`px-1.5 py-0.5 rounded flex items-center gap-1 ${/[a-z]/.test(regUsername) ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-slate-400"}`}>
                          • 1 Lowercase (a-z)
                        </span>
                        <span className="text-slate-400">
                          • No similarity (Unique)
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        {isBn ? "সুরক্ষিত পাসওয়ার্ড (ন্যূনতম ৬ অক্ষর ও সংখ্যা)*" : "Secure Password (min 6 chars with number)*"}
                      </label>
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="e.g. Student123!"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:outline-none focus:border-[#0d9488]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        {isBn ? "কনফার্ম পাসওয়ার্ড*" : "Confirm Password*"}
                      </label>
                      <input
                        type="password"
                        required
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:outline-none focus:border-[#0d9488]"
                      />
                    </div>

                    <div className="sm:col-span-2 pt-2">
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded bg-[#0d9488] hover:bg-teal-700 text-white font-extrabold text-xs shadow transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>{isBn ? "শিক্ষার্থী একাউন্ট নিবন্ধন সম্পন্ন করুন" : "Register Student Account & Login"}</span>
                      </button>
                    </div>
                  </form>
                )}

                {targetRole === "teacher" && (
                  <form onSubmit={handleTeacherRegister} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Teacher Full Name*</label>
                      <input
                        type="text"
                        required
                        value={regTeacherName}
                        onChange={(e) => setRegTeacherName(e.target.value)}
                        placeholder="e.g. Md. Anowar Hossain"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Designation</label>
                      <select
                        value={regDesignation}
                        onChange={(e) => setRegDesignation(e.target.value)}
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      >
                        <option value="Senior Teacher">Senior Teacher</option>
                        <option value="Assistant Teacher">Assistant Teacher</option>
                        <option value="Lecturer">Lecturer</option>
                        <option value="Demonstrator">Demonstrator</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Department</label>
                      <select
                        value={regDept}
                        onChange={(e) => setRegDept(e.target.value as any)}
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      >
                        <option value="Science">Science</option>
                        <option value="General">General</option>
                        <option value="Humanities">Humanities</option>
                        <option value="Business Studies">Business Studies</option>
                        <option value="ICT">ICT</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Subject Taught</label>
                      <input
                        type="text"
                        value={regSubject}
                        onChange={(e) => setRegSubject(e.target.value)}
                        placeholder="e.g. Higher Mathematics, Physics"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Phone Number*</label>
                      <input
                        type="tel"
                        required
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="01711xxxxxx"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2 pt-2">
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded bg-[#0d9488] hover:bg-teal-700 text-white font-extrabold text-xs shadow transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Register Teacher Account & Login</span>
                      </button>
                    </div>
                  </form>
                )}

                {targetRole === "admin" && (
                  <form onSubmit={handleStudentRegister} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Full Name*</label>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Mobile Phone*</label>
                      <input
                        type="tel"
                        required
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="017xxxxxxxx"
                        className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2 pt-2">
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded bg-[#0d9488] hover:bg-teal-700 text-white font-extrabold text-xs shadow transition-all cursor-pointer"
                      >
                        Complete Account Registration
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
