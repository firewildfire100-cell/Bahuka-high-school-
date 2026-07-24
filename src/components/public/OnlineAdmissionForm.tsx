import React, { useState } from "react";
import {
  GraduationCap,
  FileText,
  CheckCircle2,
  Printer,
  PhoneCall,
  Clock,
  MapPin,
  HelpCircle,
  ShieldCheck,
  BookOpen,
  Building2,
  Users,
  ArrowRight,
  ArrowLeft,
  Upload,
  AlertCircle,
  Loader2,
  CheckCircle,
  Send,
  FileCheck,
  FileEdit,
  Sparkles,
  Search,
  UserCheck,
  BadgeCheck,
} from "lucide-react";
import { AdmissionApplication } from "../../types";
import { saveAdmissionToFirestore } from "../../lib/firebase";
import { AdmissionStatusChecker } from "./AdmissionStatusChecker";

interface AdmissionFormProps {
  isBn: boolean;
  admissions?: AdmissionApplication[];
  onSubmitAdmission?: (app: AdmissionApplication) => void;
  defaultPage?: 1 | 2 | 3;
}

export const OnlineAdmissionForm: React.FC<AdmissionFormProps> = ({
  isBn,
  admissions = [],
  onSubmitAdmission,
  defaultPage = 1,
}) => {
  // Page 1 = Prospectus/Information, Page 2 = Online Form Application, Page 3 = Admission Status
  const [currentPage, setCurrentPage] = useState<1 | 2 | 3>(defaultPage);

  // Form State initialized with non-empty default values so no field is left blank
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    studentName: isBn ? "তানভীর হাসান সাব্বিত" : "Tanvir Hasan Sabbit",
    username: "tanvir2026",
    collegeName: isBn ? "বহুকা উচ্চ বিদ্যালয় ও কলেজ" : "Bahuka High School & College",
    fatherName: isBn ? "মো: আব্দুল করিম" : "Md. Abdul Karim",
    motherName: isBn ? "বেগম রাবেয়া খাতুন" : "Begum Rabeya Khatun",
    gender: "Male",
    appliedClass: "Class 6",
    group: "General",
    religion: "Islam",
    phone: "01712345678",
    address: isBn ? "বহুকা, সিরাজগঞ্জ সদর, সিরাজগঞ্জ" : "Bahuka, Sirajganj Sadar, Sirajganj",
    prevSchool: isBn ? "বহুকা সরকারি প্রাথমিক বিদ্যালয়" : "Bahuka Primary School",
  });

  const [files, setFiles] = useState<{
    birthCertificate?: string;
    studentPhoto?: string;
    guardianNid?: string;
    transferCert?: string;
    marksheet?: string;
  }>({});

  const [submittedApp, setSubmittedApp] = useState<any>(null);

  const handlePrintProspectus = () => {
    window.print();
  };

  const handleFileUpload = (field: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileName = e.target.files[0].name;
      setFiles((prev) => ({ ...prev, [field]: fileName }));
    }
  };

  const seatsData = [
    {
      optionId: 1,
      classVal: "Class 6",
      className: isBn ? "ষষ্ঠ শ্রেণি (Class 6)" : "Class Six (6)",
      seats: "120 Seats",
      defaultGroup: "General",
      groups: isBn ? "সাধারণ শাখা (General)" : "General",
      eligibility: isBn ? "প্রাথমিক সমাপনী / ৫মে পাস বা সমমান" : "Passed Class 5 / Equivalent",
      fees: "৳ 1,200",
      sampleStudent: isBn ? "তানভীর হাসান সাব্বিত" : "Tanvir Hasan Sabbit",
      sampleFather: isBn ? "মো: আব্দুল করিম" : "Md. Abdul Karim",
      sampleMother: isBn ? "বেগম রাবেয়া খাতুন" : "Begum Rabeya Khatun",
      sampleSchool: isBn ? "বহুকা সরকারি প্রাথমিক বিদ্যালয়" : "Bahuka Primary School",
    },
    {
      optionId: 2,
      classVal: "Class 7",
      className: isBn ? "সপ্তম শ্রেণি (Class 7)" : "Class Seven (7)",
      seats: "30 Seats",
      defaultGroup: "General",
      groups: isBn ? "সাধারণ শাখা (General)" : "General",
      eligibility: isBn ? "ষষ্ঠ শ্রেণি পাস বা ছাড়পত্র" : "Passed Class 6 / TC",
      fees: "৳ 1,200",
      sampleStudent: isBn ? "রাফসান জামান" : "Rafsan Zaman",
      sampleFather: isBn ? "মো: রফিকুল ইসলাম" : "Md. Rafiqul Islam",
      sampleMother: isBn ? "মোসাম্মাৎ নাসরিন আক্তার" : "Mosammat Nasrin Akter",
      sampleSchool: isBn ? "বহুকা মডেল স্কুল" : "Bahuka Model School",
    },
    {
      optionId: 3,
      classVal: "Class 8",
      className: isBn ? "অষ্টম শ্রেণি (Class 8)" : "Class Eight (8)",
      seats: "25 Seats",
      defaultGroup: "General",
      groups: isBn ? "সাধারণ শাখা (General)" : "General",
      eligibility: isBn ? "সপ্তম শ্রেণি পাস বা ছাড়পত্র" : "Passed Class 7 / TC",
      fees: "৳ 1,300",
      sampleStudent: isBn ? "মোছা: খাদিজা পারভীন" : "Most. Khadija Parvin",
      sampleFather: isBn ? "মো: জাহাঙ্গীর আলম" : "Md. Jahangir Alam",
      sampleMother: isBn ? "শাহানাজ পারভীন" : "Shahanaz Parvin",
      sampleSchool: isBn ? "বহুকা উচ্চ বিদ্যালয় জুনিয়র সেকশন" : "Bahuka High School Junior Section",
    },
    {
      optionId: 4,
      classVal: "Class 9",
      className: isBn ? "নবম শ্রেণি (Class 9)" : "Class Nine (9)",
      seats: "150 Seats",
      defaultGroup: "Science",
      groups: isBn ? "বিজ্ঞান (50), মানবিক (60), ব্যবসায় শিক্ষা (40)" : "Science (50), Humanities (60), Business (40)",
      eligibility: isBn ? "জেএসসি / অষ্টম শ্রেণি পাস" : "Passed Class 8 / JSC Equivalent",
      fees: "৳ 1,500",
      sampleStudent: isBn ? "আরিফ হোসেন" : "Arif Hossain",
      sampleFather: isBn ? "মো: শাহজাহান আলী" : "Md. Shahjahan Ali",
      sampleMother: isBn ? "আমেনা বেগম" : "Amena Begum",
      sampleSchool: isBn ? "সিরিশ পুর জুনিয়র হাইস্কুল" : "Sirishpur Junior High School",
    },
    {
      optionId: 5,
      classVal: "Class 10",
      className: isBn ? "দশম শ্রেণি (Class 10)" : "Class Ten (10)",
      seats: "50 Seats",
      defaultGroup: "Science",
      groups: isBn ? "বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা" : "Science, Humanities, Business Studies",
      eligibility: isBn ? "নবম শ্রেণির ছাড়পত্র ও রেজিস্ট্রেশন" : "Class 9 Transfer / Board Reg.",
      fees: "৳ 1,500",
      sampleStudent: isBn ? "মেহজাবীন সুলতানা" : "Mehjabin Sultana",
      sampleFather: isBn ? "মো: আইয়ুব হোসেন" : "Md. Aiyub Hossain",
      sampleMother: isBn ? "রেশমা বেগম" : "Reshma Begum",
      sampleSchool: isBn ? "সিরাজগঞ্জ হাইস্কুল" : "Sirajganj High School",
    },
  ];

  const handleSelectOption = (row: typeof seatsData[0]) => {
    setFormData({
      studentName: row.sampleStudent,
      fatherName: row.sampleFather,
      motherName: row.sampleMother,
      gender: row.classVal === "Class 8" || row.classVal === "Class 10" ? "Female" : "Male",
      appliedClass: row.classVal,
      group: row.defaultGroup,
      religion: "Islam",
      phone: "01712345678",
      address: isBn ? "বহুকা, সিরাজগঞ্জ সদর, সিরাজগঞ্জ" : "Bahuka, Sirajganj Sadar, Sirajganj",
      prevSchool: row.sampleSchool,
    });
    setCurrentPage(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.fatherName) {
      alert(
        isBn
          ? "অনুগ্রহ করে শিক্ষার্থীর নাম এবং পিতার নাম প্রদান করুন।"
          : "Please fill in required fields (Student Name and Father's Name)."
      );
      return;
    }

    setLoading(true);

    const generatedId = `BHS-ADM-${Math.floor(10000 + Math.random() * 90000)}`;
    const newApp: AdmissionApplication = {
      id: generatedId,
      username: formData.username || `student${Math.floor(1000 + Math.random() * 9000)}`,
      collegeName: formData.collegeName || (isBn ? "বহুকা উচ্চ বিদ্যালয় ও কলেজ" : "Bahuka High School & College"),
      studentName: formData.studentName,
      fatherName: formData.fatherName,
      motherName: formData.motherName,
      appliedClass: formData.appliedClass,
      group: formData.group,
      gender: (formData.gender as "Male" | "Female") || "Male",
      birthDate: "2012-05-15",
      phone: formData.phone || "01712345678",
      address: formData.address,
      previousSchool: formData.prevSchool,
      documents: {
        birthCertificateName: files.birthCertificate || "Digital_Birth_Certificate.pdf",
        photoName: files.studentPhoto || "Student_Passport_Photo.jpg",
        guardianNidName: files.guardianNid || "Guardian_NID_Card.pdf",
        transferCertificateName: files.transferCert || "Transfer_Certificate.pdf",
        marksheetName: files.marksheet || "Academic_Marksheet.pdf",
      },
      submittedAt: new Date().toISOString(),
      status: "Pending",
    };

    // Save directly to Firestore for real-time cloud storage across sessions
    saveAdmissionToFirestore(newApp);

    try {
      const res = await fetch("/api/public/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newApp),
      });
      const data = await res.json();
      if (data.success && data.application) {
        setSubmittedApp(data.application);
        if (onSubmitAdmission) onSubmitAdmission(data.application);
      } else {
        setSubmittedApp(newApp);
        if (onSubmitAdmission) onSubmitAdmission(newApp);
      }
    } catch (err) {
      // Fallback local receipt generation & state store
      setSubmittedApp(newApp);
      if (onSubmitAdmission) onSubmitAdmission(newApp);
    } finally {
      setLoading(false);
    }
  };

  const combinedAdmissionsList = [
    ...(submittedApp ? [submittedApp] : []),
    ...admissions,
  ];

  return (
    <section id="admission-info" className="py-12 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100">
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        
        {/* Navigation Step Tabs Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0d9488] text-white flex items-center justify-center font-bold">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-white font-serif text-base sm:text-lg">
                {isBn ? "অনলাইন ভর্তি পোর্টাল ২০২৬" : "Online Admission Portal 2026"}
              </h3>
              <p className="text-xs text-slate-500">Bahuka High School & College | EIIN: 131220</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 flex-wrap">
            <button
              onClick={() => setCurrentPage(1)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                currentPage === 1
                  ? "bg-[#0d9488] text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <span>১. {isBn ? "ভর্তি তথ্য" : "Page 1: Info"}</span>
            </button>
            <button
              onClick={() => setCurrentPage(2)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                currentPage === 2
                  ? "bg-[#0d9488] text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <FileEdit className="w-3.5 h-3.5" />
              <span>২. {isBn ? "আবেদন ফরম" : "Page 2: Apply"}</span>
            </button>
            <button
              onClick={() => setCurrentPage(3)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                currentPage === 3
                  ? "bg-[#0d9488] text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <BadgeCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>৩. {isBn ? "ভর্তি স্ট্যাটাস" : "Page 3: Admission Status"}</span>
            </button>
          </div>
        </div>

        {/* PAGE 1: PROSPECTUS & INFORMATION */}
        {currentPage === 1 && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Header Banner */}
            <div className="text-center space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 shadow-2xs">
                <GraduationCap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                {isBn ? "ভর্তি সংক্রান্ত নির্দেশিকা ও তথ্য ২০২৬" : "Admission Guidelines & Information 2026"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-serif tracking-tight">
                {isBn ? "বহুকা উচ্চ বিদ্যালয় ভর্তি সহায়িকা" : "Bahuka High School Admission Desk"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                {isBn
                  ? "বহুকা উচ্চ বিদ্যালয়ে ২০২৬ শিক্ষাবর্ষে ষষ্ঠ থেকে দশম শ্রেণিতে ভর্তি চলছে। নিচে তথ্য দেখে পেজ ২-এ ক্লিক করে অনলাইনে আবেদন করুন।"
                  : "Admissions open for Class 6 to 10 for the 2026 academic session. Review details below and click Page 2 to apply online."}
              </p>
            </div>

            {/* Prominent Action Banner to go to Page 2 */}
            <div className="bg-gradient-to-r from-teal-600 via-[#0d9488] to-emerald-700 text-white p-6 sm:p-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-teal-500">
              <div className="space-y-2 text-center md:text-left">
                <span className="inline-block bg-white/20 backdrop-blur-md px-3 py-0.5 rounded-full text-[11px] font-extrabold tracking-wider uppercase text-teal-100 border border-white/30">
                  {isBn ? "অনলাইন আবেদন অপশন" : "Online Application Ready"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif">
                  {isBn ? "অনলাইনে ভর্তির আবেদন ফরম পূরণ করতে চান?" : "Want to Fill Out the Admission Form Online?"}
                </h3>
                <p className="text-xs sm:text-sm text-teal-100 max-w-xl">
                  {isBn
                    ? "নিচের বাটনে ক্লিক করে দ্বিতীয় পৃষ্ঠায় (Page 2) নিয়ে যাওয়া হবে যেখানে শিক্ষার্থী ও ভর্তি সংক্রান্ত প্রয়োজনীয় তথ্য পূরণ করে সরাসরি জমা দিতে পারবেন।"
                    : "Click the button below to open Page 2 where you can complete and submit the official online application form."}
                </p>
              </div>

              <button
                onClick={() => setCurrentPage(2)}
                className="px-6 py-3.5 rounded-xl bg-white text-teal-900 hover:bg-teal-50 text-sm font-extrabold flex items-center gap-2.5 shadow-2xl transition-all hover:scale-105 shrink-0 cursor-pointer"
              >
                <span>{isBn ? "অনলাইন আবেদন ফরম পূরণ করুন (পেজ ২)" : "Fill Online Admission Form (Page 2)"}</span>
                <ArrowRight className="w-5 h-5 text-teal-700" />
              </button>
            </div>

            {/* Office Notice Card */}
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-500 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-600 text-white shrink-0 mt-0.5 shadow-md">
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">
                    {isBn ? "অনলাইন ও সরাসরি অফিসে ভর্তি সহায়তা" : "Online & On-Campus Admission Process"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isBn
                      ? "শিক্ষার্থীগণ অনলাইনে ঘরে বসেই আবেদন জমা দিতে পারবেন অথবা সরাসরি বহুকা উচ্চ বিদ্যালয়ের প্রশাসনিক ভবনে এসে তথ্য ফরম পূরণ করতে পারবেন। অনলাইন আবেদনের পর সাথে সাথেই ডাউনলোডযোগ্য ট্র্যাকিং স্লিপ প্রদান করা হবে।"
                      : "Students can apply online from home or directly visit the Bahuka High School admin office. An instant tracking slip is provided upon online submission."}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-emerald-200 dark:border-emerald-800/80 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-200 dark:border-emerald-900">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{isBn ? "অফিস সময়: শনি-বৃহস্পতিবার (৯:০০ AM - ৩:০০ PM)" : "Office Hours: Sat-Thu (9:00 AM - 3:00 PM)"}</span>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-200 dark:border-emerald-900">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{isBn ? "স্থান: রুম ১০২, প্রশাসনিক ভবন" : "Location: Room 102, Admin Building"}</span>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-200 dark:border-emerald-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{isBn ? "সহজ অনলাইন ও স্পট এনরোলমেন্ট" : "Fast Online & Spot Enrollment"}</span>
                </div>
              </div>
            </div>

            {/* Option Cards for Fast Selection */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#0d9488]" />
                  {isBn ? "ভর্তির অপশন ও শ্রেণি নির্বাচন (Option 1 - 5)" : "Select Admission Option (Options 1 to 5)"}
                </h3>
                <span className="text-xs text-slate-500">
                  {isBn ? "যে কোনো অপশনে ক্লিক করে ২য় পৃষ্ঠার ফরম পূরণ করুন" : "Click any option to fill out the Page 2 form"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {seatsData.map((row) => (
                  <div
                    key={row.optionId}
                    className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-[#0d9488] dark:hover:border-teal-500 transition-all flex flex-col justify-between gap-3 group"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                          Option {row.optionId}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{row.seats}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm font-serif group-hover:text-[#0d9488] transition-colors">
                        {row.className}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-snug">{row.groups}</p>
                      <p className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">{row.fees}</p>
                    </div>

                    <button
                      onClick={() => handleSelectOption(row)}
                      className="w-full py-2 px-3 rounded-lg bg-[#0d9488] hover:bg-teal-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                    >
                      <span>{isBn ? "পেজ ২ আবেদন ফরম" : "Fill Page 2 Form"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Available Seats & Fee Structure Table */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#0d9488]" />
                    {isBn ? "শ্রেণিভিত্তিক আসন সংখ্যা ও ভর্তি ফি বিবরণী" : "Class Seat Capacity & Admission Fee Structure"}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isBn ? "২০২৬ শিক্ষাবর্ষের অনুমোদিত আসন ও ফি" : "Approved capacity and fees for 2026 session"}
                  </p>
                </div>
                <button
                  onClick={handlePrintProspectus}
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 cursor-pointer w-fit shadow-xs"
                >
                  <Printer className="w-4 h-4 text-emerald-400" />
                  {isBn ? "ভর্তি প্রসপেক্টাস প্রিন্ট করুন" : "Print Prospectus"}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                      <th className="p-3">{isBn ? "অপশন ও শ্রেণি" : "Option & Class"}</th>
                      <th className="p-3">{isBn ? "মোট আসন" : "Capacity"}</th>
                      <th className="p-3">{isBn ? "শাখা / বিভাগ" : "Group / Section"}</th>
                      <th className="p-3">{isBn ? "ভর্তির যোগ্যতা" : "Eligibility Criteria"}</th>
                      <th className="p-3 font-mono font-bold">{isBn ? "ভর্তি ফি" : "Fee"}</th>
                      <th className="p-3 text-right">{isBn ? "আবেদন অ্যাকশন" : "Page 2 Form Action"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {seatsData.map((row) => (
                      <tr key={row.optionId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-3 font-bold text-slate-900 dark:text-white">
                          <span className="text-[10px] font-extrabold px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 rounded mr-2">
                            Opt {row.optionId}
                          </span>
                          {row.className}
                        </td>
                        <td className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">{row.seats}</td>
                        <td className="p-3">{row.groups}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-400">{row.eligibility}</td>
                        <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">{row.fees}</td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleSelectOption(row)}
                            className="px-3 py-1.5 rounded-lg bg-teal-50 dark:bg-teal-950 text-[#0d9488] dark:text-teal-300 hover:bg-[#0d9488] hover:text-white border border-teal-200 dark:border-teal-800 font-bold text-xs transition-all cursor-pointer inline-flex items-center gap-1"
                          >
                            <span>{isBn ? "পেজ ২-এ ফরম পূরণ" : "Fill Form Page 2"}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Admission Help Desk Footer Contact */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-400 bg-teal-950/80 px-2.5 py-1 rounded border border-teal-800">
                  {isBn ? "ভর্তি হেল্পডেস্ক" : "Admission Help Desk"}
                </span>
                <h4 className="text-xl font-bold font-serif pt-1">
                  {isBn ? "যেকোনো প্রশ্নের জন্য যোগাযোগ করুন" : "Have Questions About Admission?"}
                </h4>
                <p className="text-xs text-slate-300">
                  Bahuka High School, Bahuka, Sirajganj Sadar, Sirajganj
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => setCurrentPage(2)}
                  className="px-5 py-3 rounded-xl bg-[#0d9488] hover:bg-teal-600 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>{isBn ? "অনলাইন আবেদন ফরম (পেজ ২)" : "Go to Online Form (Page 2)"}</span>
                </button>
                <a
                  href="tel:01712345678"
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 border border-slate-700 transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>01712-345678</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 2: ONLINE ADMISSION APPLICATION FORM & SUBMISSION INTERFACE */}
        {currentPage === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Top Back Navigation Bar */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentPage(1)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-800 dark:text-slate-200 text-xs font-bold cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isBn ? "← প্রথম পৃষ্ঠায় ফিরুন (ভর্তি নির্দেশিকা)" : "← Back to Page 1 (Admission Info)"}</span>
              </button>
              <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
                {isBn ? "পৃষ্ঠা ২: প্রয়োজনীয় ভর্তি ফরম পূরণ" : "Page 2: Admission Application Form"}
              </span>
            </div>

            {submittedApp ? (
              /* Submission Receipt Success Card */
              <div className="bg-white dark:bg-slate-900 border-2 border-emerald-500 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                        {isBn ? "অফিসিয়াল ভর্তি স্লিপ (পৃষ্ঠা ২)" : "Official Admission Receipt Slip (Page 2)"}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-serif mt-1">
                        {isBn ? "অনলাইন আবেদন সফলভাবে সম্পন্ন হয়েছে!" : "Online Admission Application Submitted!"}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Bahuka High School, Sirajganj Sadar | EIIN: 131220
                      </p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right bg-[#0d9488]/10 dark:bg-slate-800 p-3 rounded-xl border border-teal-200 dark:border-slate-700">
                    <p className="text-[10px] text-teal-800 dark:text-teal-300 font-bold uppercase">Assigned Student Username</p>
                    <p className="font-mono text-lg font-extrabold text-[#0d9488]">@{submittedApp.username || "student_user"}</p>
                  </div>
                </div>

                {/* Admission Slip Voucher Format */}
                <div className="bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-2">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider font-serif">
                      {isBn ? "শিক্ষার্থী ও কলেজ ভর্তি তথ্য বিবরণী" : "Applicant Summary & College Particulars"}
                    </h4>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300">
                      {isBn ? "✓ স্বয়ংক্রিয় ভর্তি নিবন্ধন সম্পন্ন" : "✓ Automatic Application Registered"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="text-slate-500">{isBn ? "কলেজের নাম:" : "College Name:"}</p>
                      <p className="font-bold text-slate-900 dark:text-white text-sm">
                        {submittedApp.collegeName || "Bahuka High School & College"}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">{isBn ? "শিক্ষার্থীর নাম:" : "Student Name:"}</p>
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{submittedApp.studentName}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">{isBn ? "ইউজারনেম (Username):" : "Student Username:"}</p>
                      <p className="font-mono font-bold text-[#0d9488] text-sm">@{submittedApp.username}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">{isBn ? "ভর্তির শ্রেণি ও বিভাগ:" : "Applied Class & Group:"}</p>
                      <p className="font-bold text-slate-900 dark:text-white">
                        {submittedApp.appliedClass} ({submittedApp.group || "General"})
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">{isBn ? "পিতার নাম:" : "Father's Name:"}</p>
                      <p className="font-bold text-slate-900 dark:text-white">{submittedApp.fatherName}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">{isBn ? "মাতার নাম:" : "Mother's Name:"}</p>
                      <p className="font-bold text-slate-900 dark:text-white">{submittedApp.motherName || "Not Specified"}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      <strong>{isBn ? "সংযুক্তিসমূহ:" : "Attached Documents:"}</strong> Birth Certificate: {submittedApp.documents?.birthCertificateName} | Photo: {submittedApp.documents?.photoName} | Guardian NID: {submittedApp.documents?.guardianNidName}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                  <p className="font-bold">
                    {isBn
                      ? "✓ স্বয়ংক্রিয় অনলাইন ভর্তি প্রক্রিয়া সফলভাবে সম্পন্ন হয়েছে।"
                      : "✓ Automatic Online Admission Application Completed Successfully."}
                  </p>
                  <p className="text-[11px] opacity-90">
                    {isBn
                      ? `ভবিষ্যতে আপনার ইউজারনেম (@${submittedApp.username}) ব্যবহার করে "ভর্তি স্ট্যাটাস" ট্যাব থেকে যেকোনো সময় আপনার ক্লিন ভর্তি কপি প্রিন্ট করা যাবে।`
                      : `You can check or print your admission copy anytime using your username (@${submittedApp.username}).`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() => {
                      setCurrentPage(3);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Search className="w-4 h-4" />
                    <span>{isBn ? "ইউজারনেম দিয়ে ভর্তি স্ট্যাটাস চেক করুন (পৃষ্ঠা ৩)" : "View Admission Status (Page 3)"}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSubmittedApp(null)}
                      className="px-4 py-2 rounded-xl border border-[#0d9488] text-[#0d9488] hover:bg-teal-50 dark:hover:bg-teal-950/50 text-xs font-semibold cursor-pointer"
                    >
                      {isBn ? "পুনরায় আবেদন করুন" : "Submit Another Application"}
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      {isBn ? "ভর্তি স্লিপ প্রিন্ট করুন" : "Print Admission Slip"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Actual Admission Form on Page 2 */
              <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0d9488] uppercase tracking-wider mb-1">
                    <FileText className="w-4 h-4" />
                    <span>{isBn ? "অনলাইন ভর্তি আবেদন পত্র (দ্বিতীয় পৃষ্ঠা)" : "Online Admission Form (Page 2)"}</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white font-serif">
                    {isBn ? "প্রয়োজনীয় ভর্তি ফরম পূরণ করুন" : "Fill Out Necessary Admission Form Details"}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {isBn
                      ? "নিচে শিক্ষার্থীর সঠিক তথ্য প্রদান করে অনলাইন আবেদন সম্পন্ন করুন।"
                      : "Please provide accurate student and academic details below to complete your admission."}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Student Personal Details */}
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white border-l-4 border-[#0d9488] pl-2 font-serif">
                      ১. শিক্ষার্থীর ব্যক্তিগত বিবরণী (Student Personal Information)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Student Name (শিক্ষার্থীর পুরো নাম) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Tanvir Hasan Sabbit"
                          value={formData.studentName}
                          onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                          className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Father's Name (পিতার নাম) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Md. Abdul Karim"
                          value={formData.fatherName}
                          onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                          className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Mother's Name (মাতার নাম)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Begum Rabeya Khatun"
                          value={formData.motherName}
                          onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                          className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Gender (লিঙ্গ)</label>
                        <select
                          value={formData.gender}
                          onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                          className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        >
                          <option value="Male">Male (ছাত্র)</option>
                          <option value="Female">Female (ছাত্রী)</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Mobile Number (মোবাইল নম্বর - ঐচ্ছিক / Optional)
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. 01711000000 (Optional)"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Religion (ধর্ম)</label>
                        <select
                          value={formData.religion}
                          onChange={(e) => setFormData({ ...formData, religion: e.target.value })}
                          className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        >
                          <option value="Islam">Islam (ইসলাম)</option>
                          <option value="Hinduism">Hinduism (হিন্দু)</option>
                          <option value="Buddhism">Buddhism (বৌদ্ধ)</option>
                          <option value="Christianity">Christianity (খ্রিস্টান)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Academic Class Selection */}
                  <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white border-l-4 border-[#0d9488] pl-2 font-serif">
                      ২. ভর্তি ইচ্ছুক শ্রেণি ও শাখা (Class & Academic Group)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Select Target Class (ভর্তির শ্রেণি) *
                        </label>
                        <select
                          value={formData.appliedClass}
                          onChange={(e) => setFormData({ ...formData, appliedClass: e.target.value })}
                          className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-semibold"
                        >
                          <option value="Class 6">Class Six (ষষ্ঠ শ্রেণি)</option>
                          <option value="Class 7">Class Seven (সপ্তম শ্রেণি)</option>
                          <option value="Class 8">Class Eight (অষ্টম শ্রেণি)</option>
                          <option value="Class 9">Class Nine (নবম শ্রেণি)</option>
                          <option value="Class 10">Class Ten (দশম শ্রেণি)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Group / Stream (বিভাগ / শাখা)
                        </label>
                        <select
                          value={formData.group}
                          onChange={(e) => setFormData({ ...formData, group: e.target.value })}
                          className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        >
                          <option value="General">General (সাধারণ)</option>
                          <option value="Science">Science (বিজ্ঞান)</option>
                          <option value="Humanities">Humanities (মানবিক)</option>
                          <option value="Business Studies">Business Studies (ব্যবসায় শিক্ষা)</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                            Previous School Name (পূর্ববর্তী বিদ্যালয়ের নাম)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Bahuka Primary School"
                            value={formData.prevSchool}
                            onChange={(e) => setFormData({ ...formData, prevSchool: e.target.value })}
                            className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                            Present Address (বর্তমান ঠিকানা)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Bahuka, Sirajganj Sadar, Sirajganj"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Optional Document Uploads */}
                  <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white border-l-4 border-purple-500 pl-2 font-serif">
                        ৩. কাগজপত্র আপলোড (ছবি, সনদ ও এনআইডি - ঐচ্ছিক / Optional)
                      </h3>
                      <div className="mt-2 p-3 bg-amber-50 dark:bg-amber-950/40 rounded-lg border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <p>
                          <strong>{isBn ? "বিশেষ বিজ্ঞপ্তি:" : "Notice:"}</strong>{" "}
                          {isBn
                            ? "অনলাইনে ভর্তির আবেদনে মোবাইল নম্বর, জন্ম নিবন্ধন সনদপত্র এবং জাতীয় পরিচয়পত্র (NID) প্রদান করা বাধ্যতামূলক নয়। এগুলো পুরোপুরি ঐচ্ছিক।"
                            : "Providing a mobile number, birth registration certificate, or national identity card (NID) is NOT mandatory."}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      {/* Birth Cert */}
                      <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                        <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                          Digital Birth Certificate (জন্ম নিবন্ধন সনদ - ঐচ্ছিক)
                        </label>
                        <input
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg"
                          onChange={(e) => handleFileUpload("birthCertificate", e)}
                          className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                        />
                        {files.birthCertificate && (
                          <span className="text-[10px] text-emerald-600 font-bold block mt-1">✓ {files.birthCertificate}</span>
                        )}
                      </div>

                      {/* Photo */}
                      <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                        <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                          Passport Size Photo (শিক্ষার্থীর ছবি - ঐচ্ছিক)
                        </label>
                        <input
                          type="file"
                          accept=".png,.jpg,.jpeg"
                          onChange={(e) => handleFileUpload("studentPhoto", e)}
                          className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                        />
                        {files.studentPhoto && (
                          <span className="text-[10px] text-emerald-600 font-bold block mt-1">✓ {files.studentPhoto}</span>
                        )}
                      </div>

                      {/* Guardian NID */}
                      <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                        <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                          Guardian NID Card (অভিভাবকের জাতীয় পরিচয়পত্র - ঐচ্ছিক)
                        </label>
                        <input
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg"
                          onChange={(e) => handleFileUpload("guardianNid", e)}
                          className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                        />
                        {files.guardianNid && (
                          <span className="text-[10px] text-emerald-600 font-bold block mt-1">✓ {files.guardianNid}</span>
                        )}
                      </div>

                      {/* Previous TC or Marksheet */}
                      <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                        <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                          Transfer Cert / Marksheet (ছাড়পত্র বা নম্বরপত্র - ঐচ্ছিক)
                        </label>
                        <input
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg"
                          onChange={(e) => handleFileUpload("transferCert", e)}
                          className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                        />
                        {files.transferCert && (
                          <span className="text-[10px] text-emerald-600 font-bold block mt-1">✓ {files.transferCert}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setCurrentPage(1)}
                      className="text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                    >
                      {isBn ? "← নির্দেশিকায় ফেরত যান" : "← Cancel & Go Back"}
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#0d9488] to-emerald-600 hover:from-teal-600 hover:to-emerald-500 text-white font-extrabold text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{isBn ? "জমা দেওয়া হচ্ছে..." : "Submitting Application..."}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{isBn ? "অনলাইনে আবেদন জমা দিন (স্লিপ পাবেন)" : "Submit Admission Application"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
