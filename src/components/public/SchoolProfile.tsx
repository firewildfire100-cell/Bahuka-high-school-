import React, { useState } from "react";
import {
  School,
  Award,
  Users,
  BookOpen,
  CheckCircle2,
  Shield,
  UserCheck,
  Monitor,
  Flame,
  Search,
  Sparkles,
  MapPin,
  Calendar,
} from "lucide-react";
import { SchoolInfo, Teacher } from "../../types";

interface SchoolProfileProps {
  schoolInfo: SchoolInfo;
  teachers: Teacher[];
  isBn: boolean;
}

export const SchoolProfile: React.FC<SchoolProfileProps> = ({
  schoolInfo,
  teachers,
  isBn,
}) => {
  const [activeTab, setActiveTab] = useState<
    "history" | "messages" | "committee" | "teachers" | "facilities" | "rules"
  >("history");

  const [teacherSearch, setTeacherSearch] = useState("");
  const [teacherDept, setTeacherDept] = useState("All");

  const filteredTeachers = teachers.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(teacherSearch.toLowerCase()) ||
      t.subjects.some((s) => s.toLowerCase().includes(teacherSearch.toLowerCase()));
    const matchesDept = teacherDept === "All" || t.department === teacherDept;
    return matchesSearch && matchesDept;
  });

  const committeeMembers = [
    { name: "Alhaj Md. Nazmul Haque", role: "President (Managing Committee)", occupation: "Social Worker & Philanthropist" },
    { name: "Md. Ruhul Amin", role: "Member Secretary", occupation: "Head Teacher, Bahuka High School" },
    { name: "Md. Golam Mustafa", role: "Teacher Representative", occupation: "Senior Teacher" },
    { name: "Most. Fatema Begum", role: "Female Teacher Representative", occupation: "Assistant Head Teacher" },
    { name: "Md. Jalal Uddin", role: "Guardian Representative", occupation: "Education Advocate" },
    { name: "Md. Enamul Hoque", role: "Guardian Representative", occupation: "Businessman" },
  ];

  const facilitiesList = [
    { name: "Smart Digital Classrooms", desc: "10 classrooms equipped with interactive displays and high-speed internet", icon: Monitor },
    { name: "Computer Laboratory", desc: "1 modern lab with 30 high-spec PCs and broadband connectivity", icon: School },
    { name: "Science Laboratories", desc: "3 separate well-equipped labs for Physics, Chemistry, and Biology practicals", icon: Flame },
    { name: "Central Library", desc: "Over 6,500 curated books, journals, and quiet reading hall", icon: BookOpen },
    { name: "Spacious Playground", desc: "Large athletic ground for Football, Cricket, Badminton & Annual Sports", icon: Award },
    { name: "CCTV Security System", desc: "64 high-definition cameras monitoring 24/7 campus security", icon: Shield },
    { name: "Prayer Room & Ablution", desc: "Clean and peaceful dedicated room for daily prayers", icon: Users },
    { name: "Generator Backup", desc: "Uninterrupted power supply for labs, classrooms, and exams", icon: Sparkles },
  ];

  return (
    <section className="py-12 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
            {isBn ? "আমাদের পরিচয়" : "School Profile & Details"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3 font-serif">
            {isBn ? schoolInfo.bnName : schoolInfo.name}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 font-sans">
            {schoolInfo.address} | EIIN: <strong>{schoolInfo.eiin}</strong> | School Code: <strong>{schoolInfo.code}</strong>
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8 border-b border-slate-200 dark:border-slate-800">
          {[
            { id: "history", label: isBn ? "ইতিহাস ও ভিশন" : "History & Vision" },
            { id: "messages", label: isBn ? "প্রধান শিক্ষক ও সভাপতি বার্তা" : "Messages" },
            { id: "committee", label: isBn ? "ম্যানেজিং কমিটি" : "Managing Committee" },
            { id: "teachers", label: isBn ? "শিক্ষক ও কর্মকর্তা" : "Teachers & Staff" },
            { id: "facilities", label: isBn ? "সুযোগ-সুবিধা" : "Facilities" },
            { id: "rules", label: isBn ? "নিয়মকানুন ও পোশাক" : "Rules & Dress Code" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: HISTORY & VISION */}
        {activeTab === "history" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-serif border-l-4 border-emerald-500 pl-3">
                {isBn ? "বিদ্যালয়ের ইতিহাস" : "Glorious History (Established 1967)"}
              </h3>
              <p>
                Founded in 1967, Bahuka High School stands as a beacon of academic excellence in Sirajganj Sadar, Bangladesh. Spanning over decades, the school has consistently produced doctors, engineers, military officers, civil servants, and business leaders who serve the nation with honor.
              </p>
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl border border-emerald-200 dark:border-emerald-800 space-y-2">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-200 text-base">
                  {isBn ? "আমাদের লক্ষ্য ও উদ্দেশ্য (Mission & Vision)" : "Mission & Vision"}
                </h4>
                <p className="text-xs text-emerald-800 dark:text-emerald-300">
                  To nurture enlightened, morally upright, and technologically empowered citizens capable of excelling globally while holding high the values and pride of Bangladesh.
                </p>
              </div>
              <ul className="space-y-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Government Recognized & Board Approved Institution
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Science, Business Studies & Humanities Streams in Classes 9 & 10
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Consistently achieving 95%+ Pass Rate in SSC Examinations
                </li>
              </ul>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=800"
                alt="Bahuka High School Campus"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-6 flex flex-col justify-end text-white">
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Main Campus Building</p>
                <p className="text-lg font-serif font-bold">Bahuka-6700, Sirajganj Sadar, Bangladesh</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MESSAGES */}
        {activeTab === "messages" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Principal / Head Teacher Message */}
            <div className="bg-slate-50 dark:bg-slate-800/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
                  alt="Head Teacher"
                  className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
                />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg font-serif">
                    Md. Ruhul Amin
                  </h4>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                    Head Teacher, Bahuka High School
                  </p>
                </div>
              </div>
              <blockquote className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed border-l-2 border-emerald-500 pl-3">
                "Welcome to the official digital portal of Bahuka High School. Education is the foundation of character, progress, and societal transformation. We blend traditional discipline with 21st-century Smart Classroom technology to equip our students for future leadership."
              </blockquote>
            </div>

            {/* Managing Committee President Message */}
            <div className="bg-slate-50 dark:bg-slate-800/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
                  alt="President"
                  className="w-16 h-16 rounded-full object-cover border-2 border-amber-500"
                />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg font-serif">
                    Alhaj Md. Nazmul Haque
                  </h4>
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                    President, Managing Committee
                  </p>
                </div>
              </div>
              <blockquote className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed border-l-2 border-amber-500 pl-3">
                "Our managing committee is deeply committed to upgrading campus infrastructure, maintaining 64 CCTV camera security, ensuring safe drinking water, and providing continuous financial aid to meritorious and underprivileged students."
              </blockquote>
            </div>
          </div>
        )}

        {/* TAB 3: MANAGING COMMITTEE */}
        {activeTab === "committee" && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white font-serif mb-4">
              {isBn ? "ম্যানেজিং কমিটির সদস্যবৃন্দ" : "Managing Committee Members"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {committeeMembers.map((member, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{member.name}</h4>
                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{member.role}</p>
                    <p className="text-[11px] text-slate-500">{member.occupation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TEACHERS & STAFF */}
        {activeTab === "teachers" && (
          <div className="space-y-6">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={isBn ? "শিক্ষকের নাম বা বিষয়..." : "Search teacher name/subject..."}
                  value={teacherSearch}
                  onChange={(e) => setTeacherSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
                {["All", "Science", "Business Studies", "Humanities", "ICT", "General"].map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setTeacherDept(dept)}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      teacherDept === dept
                        ? "bg-emerald-600 text-white"
                        : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            {/* Teachers Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTeachers.map((t) => (
                <div
                  key={t.id}
                  className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <img
                    src={t.photoUrl}
                    alt={t.name}
                    className="w-16 h-16 rounded-xl object-cover border-2 border-emerald-500 shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base">{t.name}</h4>
                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{t.designation}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{t.qualification}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {t.subjects.map((sub, i) => (
                        <span
                          key={i}
                          className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-[10px] font-medium"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: FACILITIES */}
        {activeTab === "facilities" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {facilitiesList.map((f, idx) => {
              const IconComp = f.icon;
              return (
                <div
                  key={idx}
                  className="p-5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 hover:border-emerald-500 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 flex items-center justify-center font-bold">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{f.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 6: RULES & DRESS CODE */}
        {activeTab === "rules" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif border-l-4 border-emerald-500 pl-2">
                {isBn ? "বিদ্যালয়ের নিয়মাবলী" : "School Discipline Rules"}
              </h3>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                  Must maintain 85%+ annual attendance to qualify for terminal examinations.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                  Morning assembly at 9:45 AM is mandatory for all students and teaching staff.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                  Mobile phones are strictly prohibited in classrooms during school hours.
                </li>
              </ul>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif border-l-4 border-blue-500 pl-2">
                {isBn ? "ইউনিফর্ম ও পোশাক কোড" : "Official Dress Code"}
              </h3>
              <div className="text-xs text-slate-700 dark:text-slate-300 space-y-2">
                <p>
                  <strong>Boys:</strong> Navy blue trousers, white full/half shirt with school emblem badge, white shoes, and ID card cardholder.
                </p>
                <p>
                  <strong>Girls:</strong> Navy blue kameez, white salwar, white dupatta, white shoes, and ID card cardholder.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
