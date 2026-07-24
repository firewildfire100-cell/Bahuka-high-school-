import React, { useState } from "react";
import {
  Bell,
  Search,
  Pin,
  Calendar,
  Download,
  FileText,
  Filter,
  Eye,
  X,
  CheckCircle,
} from "lucide-react";
import { Notice } from "../../types";

interface NoticeBoardProps {
  notices: Notice[];
  isBn: boolean;
}

export const NoticeBoard: React.FC<NoticeBoardProps> = ({ notices, isBn }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalNotice, setActiveModalNotice] = useState<Notice | null>(null);

  const categories = ["All", "Academic", "Exam", "Admission", "Event", "Holiday"];

  const filteredNotices = notices.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (n.bnTitle && n.bnTitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
      n.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || n.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1">
              <Bell className="w-4 h-4 animate-bounce" />
              {isBn ? "অফিসিয়াল ঘোষণা ও নোটিশ" : "Official Envision System"}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-serif">
              {isBn ? "অফিসিয়াল এনভিশন সিস্টেম নোটিশ বোর্ড" : "Official Envision System Notice Board"}
            </h2>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={isBn ? "নোটিশ খুঁজুন..." : "Search notices..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-emerald-600 text-white"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredNotices.map((notice) => (
            <div
              key={notice.id}
              className={`p-5 rounded-xl border transition-all duration-200 bg-white dark:bg-slate-800/90 hover:shadow-md flex flex-col justify-between ${
                notice.pinned
                  ? "border-amber-400 dark:border-amber-500/50 shadow-amber-500/5"
                  : "border-slate-200 dark:border-slate-700/80"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    {notice.pinned && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-800">
                        <Pin className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                        {isBn ? "পপিন করা" : "PINNED"}
                      </span>
                    )}
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      {notice.category}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {notice.date}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug mb-2 font-serif hover:text-emerald-600 transition-colors">
                  {isBn && notice.bnTitle ? notice.bnTitle : notice.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-4">
                  {notice.content}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500">
                  Target: <strong className="text-slate-700 dark:text-slate-300">{notice.audience}</strong>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveModalNotice(notice)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {isBn ? "বিস্তারিত" : "Read Full"}
                  </button>

                  {notice.attachmentName && (
                    <a
                      href={`#download-${notice.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        alert(`Downloading document: ${notice.attachmentName}`);
                      }}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors cursor-pointer"
                      title={`Download ${notice.attachmentName}`}
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredNotices.length === 0 && (
            <div className="col-span-full text-center py-12 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500">
              <FileText className="w-10 h-10 mx-auto text-slate-400 mb-2" />
              <p>{isBn ? "কোনো নোটিশ পাওয়া যায়নি" : "No notices found matching your query."}</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Notice Viewer */}
      {activeModalNotice && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95">
            {/* Header */}
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-emerald-800 text-white">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-emerald-700 rounded text-amber-300">
                  {activeModalNotice.category}
                </span>
                <p className="text-xs text-emerald-200 mt-1">
                  Issued: {activeModalNotice.date} | Target: {activeModalNotice.audience}
                </p>
              </div>
              <button
                onClick={() => setActiveModalNotice(null)}
                className="p-1.5 rounded-lg text-emerald-100 hover:bg-emerald-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-serif">
                {isBn && activeModalNotice.bnTitle ? activeModalNotice.bnTitle : activeModalNotice.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bahuka High School, Bahuka-6700, Sirajganj Sadar, Sirajganj | EIIN: 131220
              </p>

              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-sans whitespace-pre-wrap">
                {activeModalNotice.content}
              </div>

              {activeModalNotice.attachmentName && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {activeModalNotice.attachmentName}
                      </p>
                      <p className="text-[10px] text-slate-500">Official PDF Attachment</p>
                    </div>
                  </div>
                  <button
                    onClick={() => alert(`Downloading attachment: ${activeModalNotice.attachmentName}`)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 shadow"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span>Signatory: Headmaster / Administration</span>
              <button
                onClick={() => setActiveModalNotice(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700 font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
