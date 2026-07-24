import React, { useState } from "react";
import {
  School,
  GraduationCap,
  Users,
  UserCheck,
  ShieldCheck,
  Sun,
  Moon,
  Globe,
  Bell,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  FileText,
  Calendar,
  Image as ImageIcon,
  LogIn,
  Download,
} from "lucide-react";
import { Role, SchoolInfo } from "../../types";

export interface NavbarProps {
  schoolInfo?: SchoolInfo;
  currentRole: Role;
  onRoleChange?: (role: Role) => void;
  onSelectRole?: (role: Role) => void;
  isBn?: boolean;
  lang?: "bn" | "en";
  onToggleLanguage?: () => void;
  setLang?: (lang: "bn" | "en") => void;
  theme?: "light" | "dark";
  darkMode?: boolean;
  onToggleTheme?: () => void;
  setDarkMode?: (val: boolean) => void;
  onOpenAi?: () => void;
  onOpenAiModal?: () => void;
  activeSection?: string;
  setActiveSection?: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  schoolInfo,
  currentRole,
  onRoleChange,
  onSelectRole,
  isBn: propIsBn,
  lang,
  onToggleLanguage,
  setLang,
  theme,
  darkMode,
  onToggleTheme,
  setDarkMode,
  onOpenAi,
  onOpenAiModal,
  activeSection = "home",
  setActiveSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isBn = propIsBn ?? (lang === "bn");

  const handleRoleSelect = (role: Role) => {
    if (onRoleChange) onRoleChange(role);
    if (onSelectRole) onSelectRole(role);
  };

  const handleLangToggle = () => {
    if (onToggleLanguage) {
      onToggleLanguage();
    } else if (setLang) {
      setLang(isBn ? "en" : "bn");
    }
  };

  const handleThemeToggle = () => {
    if (onToggleTheme) {
      onToggleTheme();
    } else if (setDarkMode) {
      setDarkMode(!darkMode);
    }
  };

  const handleOpenAiTrigger = () => {
    if (onOpenAi) onOpenAi();
    else if (onOpenAiModal) onOpenAiModal();
  };

  const isDark = theme === "dark" || darkMode;

  return (
    <header className="sticky top-0 z-40 bg-[#0f172a] text-white border-b-[3px] border-[#0d9488] shadow-md">
      {/* High Density Top Branding & Portal Links Bar */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        {/* School Emblem & Info */}
        <div
          onClick={() => {
            handleRoleSelect("public");
            if (setActiveSection) setActiveSection("home");
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-[#0d9488] text-white rounded-md flex items-center justify-center font-extrabold text-lg shadow-sm shrink-0 group-hover:bg-teal-500 transition-colors">
            BHS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-base sm:text-lg text-white leading-tight tracking-tight">
                {isBn ? "বাহুকা উচ্চ বিদ্যালয়" : "Bahuka High School"}
              </h1>
            </div>
            <div className="text-[11px] text-slate-300 opacity-80 flex items-center gap-2 flex-wrap">
              <span>EIIN: {schoolInfo?.eiin || "131220"}</span>
              <span>•</span>
              <span>Code: {schoolInfo?.code || "3765"}</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Established: 1967</span>
            </div>
          </div>
        </div>

        {/* Top Navigation Portal Buttons (High Density Theme Pattern) */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={() => {
              handleRoleSelect("admin");
              if (setActiveSection) setActiveSection("portal");
            }}
            className={`px-3 py-1.5 rounded text-xs font-semibold border transition-all cursor-pointer ${
              currentRole === "admin"
                ? "bg-[#0d9488] border-[#0d9488] text-white shadow-xs font-bold"
                : "border-white/20 text-white bg-white/5 hover:bg-white/15"
            }`}
          >
            Admin Dashboard
          </button>
          <button
            onClick={() => {
              handleRoleSelect("teacher");
              if (setActiveSection) setActiveSection("portal");
            }}
            className={`px-3 py-1.5 rounded text-xs font-semibold border transition-all cursor-pointer ${
              currentRole === "teacher"
                ? "bg-[#0d9488] border-[#0d9488] text-white shadow-xs font-bold"
                : "border-white/20 text-white bg-white/5 hover:bg-white/15"
            }`}
          >
            Teacher Portal
          </button>
          <button
            onClick={() => {
              handleRoleSelect("student");
              if (setActiveSection) setActiveSection("portal");
            }}
            className={`px-3 py-1.5 rounded text-xs font-semibold border transition-all cursor-pointer ${
              currentRole === "student"
                ? "bg-[#0d9488] border-[#0d9488] text-white shadow-xs font-bold"
                : "border-white/20 text-white bg-white/5 hover:bg-white/15"
            }`}
          >
            Student Login
          </button>

          <button
            onClick={handleOpenAiTrigger}
            className="px-2.5 py-1.5 rounded text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white border border-purple-400/30 flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            AI Assistant
          </button>

          {/* Controls */}
          <div className="flex items-center gap-1.5 ml-2 border-l border-white/20 pl-2">
            <button
              onClick={handleLangToggle}
              className="px-2 py-1 rounded text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/15 flex items-center gap-1 cursor-pointer"
            >
              <Globe className="w-3 h-3" />
              {isBn ? "EN" : "বাংলা"}
            </button>
            <button
              onClick={handleThemeToggle}
              className="p-1.5 rounded text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Toggle dark/light mode"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <a
              href="/api/download-zip"
              download="bahuka-high-school-source-code.zip"
              className="px-2.5 py-1 rounded text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition-colors shadow-2xs"
              title="Download Complete Source Code ZIP"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export ZIP</span>
            </a>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={handleLangToggle}
            className="px-2 py-1 rounded text-xs font-bold bg-white/10 text-white border border-white/20"
          >
            {isBn ? "EN" : "বাংলা"}
          </button>
          <button
            onClick={handleThemeToggle}
            className="p-1.5 rounded text-white/80 hover:bg-white/10"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded text-white hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Sub-Navigation Bar for Main Public Sections */}
      <nav className="bg-[#f8fafc] dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-1.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-1 sm:space-x-2 text-xs font-medium">
            <button
              onClick={() => {
                handleRoleSelect("public");
                if (setActiveSection) setActiveSection("home");
              }}
              className={`px-3 py-1 rounded transition-all whitespace-nowrap cursor-pointer ${
                currentRole === "public" && activeSection === "home"
                  ? "bg-[#0d9488] text-white font-bold shadow-2xs"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {isBn ? "ওভারভিউ" : "Overview"}
            </button>
            <button
              onClick={() => {
                handleRoleSelect("public");
                if (setActiveSection) setActiveSection("gallery");
              }}
              className={`px-3 py-1 rounded transition-all whitespace-nowrap cursor-pointer ${
                activeSection === "gallery"
                  ? "bg-[#0d9488] text-white font-bold shadow-2xs"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {isBn ? "গ্যালারি" : "Gallery"}
            </button>
            <button
              onClick={() => {
                handleRoleSelect("public");
                if (setActiveSection) setActiveSection("admission");
              }}
              className={`px-3 py-1 rounded transition-all whitespace-nowrap cursor-pointer ${
                activeSection === "admission"
                  ? "bg-[#0d9488] text-white font-bold shadow-2xs"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {isBn ? "ভর্তি তথ্য" : "Admission Info"}
            </button>
            <button
              onClick={() => {
                handleRoleSelect("public");
                if (setActiveSection) setActiveSection("contact");
              }}
              className={`px-3 py-1 rounded transition-all whitespace-nowrap cursor-pointer ${
                activeSection === "contact"
                  ? "bg-[#0d9488] text-white font-bold shadow-2xs"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {isBn ? "যোগাযোগ" : "Contact"}
            </button>
          </div>

          {currentRole !== "public" && (
            <div className="text-[11px] font-bold px-2.5 py-0.5 bg-teal-100 dark:bg-teal-950 text-[#0d9488] dark:text-teal-300 border border-teal-300 dark:border-teal-800 rounded whitespace-nowrap">
              Active: {currentRole.toUpperCase()} PORTAL
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-[#0f172a] p-4 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => {
                handleRoleSelect("admin");
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded bg-[#0d9488] text-white font-bold flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" /> Admin Panel
            </button>
            <button
              onClick={() => {
                handleRoleSelect("teacher");
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded bg-white/10 text-white font-bold flex items-center gap-2"
            >
              <UserCheck className="w-4 h-4 text-teal-300" /> Teacher Portal
            </button>
            <button
              onClick={() => {
                handleRoleSelect("student");
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded bg-white/10 text-white font-bold flex items-center gap-2"
            >
              <GraduationCap className="w-4 h-4 text-blue-300" /> Student Login
            </button>
          </div>
          <button
            onClick={() => {
              handleOpenAiTrigger();
              setMobileMenuOpen(false);
            }}
            className="w-full py-2.5 rounded bg-purple-600 text-white font-bold text-xs flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            AI Assistant Helper
          </button>
        </div>
      )}
    </header>
  );
};
