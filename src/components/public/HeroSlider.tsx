import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Users,
  BookOpen,
  Award,
  Video,
  FileCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { SchoolInfo } from "../../types";

interface HeroSliderProps {
  schoolInfo: SchoolInfo;
  isBn: boolean;
  setActiveSection?: (sec: string) => void;
  onSelectRole?: (role: any) => void;
}

const slides = [
  {
    id: 1,
    title: "Welcome to Bahuka High School",
    bnTitle: "বাহুকা উচ্চ বিদ্যালয়ে স্বাগতম",
    subtitle: "Excellence in Education Since 1967 | EIIN: 131220 | Code: 3765",
    bnSubtitle: "১৯৬৭ সাল থেকে শিক্ষার মানোন্নয়নে নিবেদিত | ইআইআইএন: ১৩১২২০",
    image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=1600",
    badge: "Government Approved Secondary School",
  },
  {
    id: 2,
    title: "Smart Digital Classrooms & Modern Science Labs",
    bnTitle: "আধুনিক স্মার্ট ডিজিটাল ক্লাসরুম ও বিজ্ঞানাগার",
    subtitle: "Empowering Students with 21st Century ICT & Science Education",
    bnSubtitle: "একুশ শতকের উপযোগী তথ্যপ্রযুক্তি ও ব্যবহারিক শিক্ষা",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1600",
    badge: "10 Smart Classrooms & 3 Science Labs",
  },
  {
    id: 3,
    title: "Holistic Development, Sports & Cultural Heritage",
    bnTitle: "ক্রীড়া, সংস্কৃতি ও নৈতিক মূল্যবোধ বিকাশ",
    subtitle: "Spacious Playground, Wi-Fi Campus, 64 CCTV Security System",
    bnSubtitle: "বিশাল খেলার মাঠ, ওয়াইফাই ক্যাম্পাস ও ৬৪ টি সিসিটিভি ক্যামেরা নিরাপত্তা",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1600",
    badge: "96% Annual Success Rate",
  },
];

export const HeroSlider: React.FC<HeroSliderProps> = ({
  schoolInfo,
  isBn,
  setActiveSection,
  onSelectRole,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative bg-slate-900 text-white overflow-hidden">
      {/* Slide Image & Overlay */}
      <div className="relative h-[480px] sm:h-[540px] md:h-[600px] w-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover brightness-[0.4]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 backdrop-blur">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    {slide.badge}
                  </span>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight font-serif">
                    {isBn ? slide.bnTitle : slide.title}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                    {isBn ? slide.bnSubtitle : slide.subtitle}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        if (setActiveSection) {
                          setActiveSection("admission");
                        } else {
                          const el = document.getElementById("admission") || document.getElementById("admission-section");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <span>{isBn ? "অনলাইন ভর্তি আবেদন" : "Apply Online"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (setActiveSection) {
                          setActiveSection("notices");
                        } else {
                          const el = document.getElementById("notices") || document.getElementById("notice-board");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="px-5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      {isBn ? "নোটিশ দেখুন" : "View Notice Board"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-slate-900/60 text-white hover:bg-emerald-600 transition-colors border border-slate-700"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-slate-900/60 text-white hover:bg-emerald-600 transition-colors border border-slate-700"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide ? "w-8 bg-emerald-500" : "w-2 bg-slate-500/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Statistics Counter Strip */}
      <div className="bg-slate-950 border-t border-slate-800 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl text-center">
            <GraduationCap className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <div className="text-xl font-bold font-mono text-white">
              {schoolInfo.stats.totalStudents}
            </div>
            <div className="text-[11px] text-slate-400">
              {isBn ? "মোট শিক্ষার্থী" : "Total Students"}
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl text-center">
            <Users className="w-5 h-5 text-blue-400 mx-auto mb-1" />
            <div className="text-xl font-bold font-mono text-white">
              {schoolInfo.stats.totalTeachers}
            </div>
            <div className="text-[11px] text-slate-400">
              {isBn ? "মোট শিক্ষকবৃন্দ" : "Total Teachers"}
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl text-center">
            <Video className="w-5 h-5 text-purple-400 mx-auto mb-1" />
            <div className="text-xl font-bold font-mono text-white">
              {schoolInfo.stats.smartClassrooms}
            </div>
            <div className="text-[11px] text-slate-400">
              {isBn ? "স্মার্ট ক্লাসরুম" : "Smart Classrooms"}
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl text-center">
            <BookOpen className="w-5 h-5 text-amber-400 mx-auto mb-1" />
            <div className="text-xl font-bold font-mono text-white">
              {schoolInfo.stats.libraryBooks.toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-400">
              {isBn ? "লাইব্রেরি বই" : "Library Books"}
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl text-center">
            <FileCheck className="w-5 h-5 text-teal-400 mx-auto mb-1" />
            <div className="text-xl font-bold font-mono text-white">
              {schoolInfo.stats.cctvCameras}
            </div>
            <div className="text-[11px] text-slate-400">
              {isBn ? "সিসিটিভি ক্যামেরা" : "CCTV Cameras"}
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl text-center">
            <Award className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
            <div className="text-xl font-bold font-mono text-emerald-400">
              {schoolInfo.stats.passRate}%
            </div>
            <div className="text-[11px] text-slate-400">
              {isBn ? "বার্ষিক পাস হার" : "Annual Pass Rate"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
