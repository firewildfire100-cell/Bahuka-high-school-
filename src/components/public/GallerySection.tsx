import React, { useState } from "react";
import { Image as ImageIcon, Video, Filter, Eye, X } from "lucide-react";
import { GalleryItem } from "../../types";

interface GalleryProps {
  galleryItems: GalleryItem[];
  isBn: boolean;
}

export const GallerySection: React.FC<GalleryProps> = ({
  galleryItems,
  isBn,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = ["All", "Campus", "Academic", "Sports", "Cultural", "Science Fair"];

  const filteredItems = galleryItems.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory
  );

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {isBn ? "স্মৃতি ও কার্যক্রম" : "Campus Memories & Activities"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-serif mt-1">
              {isBn ? "ফটো ও ভিডিও গ্যালারি" : "Photo & Video Gallery"}
            </h2>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-emerald-600 text-white"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-4 flex flex-col justify-end">
                <span className="self-start px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-600 text-white mb-1">
                  {item.category}
                </span>
                <h4 className="text-sm font-bold text-white leading-snug group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h4>
                <p className="text-[10px] text-slate-300 mt-1">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-white hover:bg-emerald-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={activeItem.url}
              alt={activeItem.title}
              className="w-full max-h-[70vh] object-contain bg-black"
            />
            <div className="p-6 bg-slate-900 text-white">
              <span className="px-2.5 py-0.5 rounded text-xs font-bold uppercase bg-emerald-600 text-white">
                {activeItem.category}
              </span>
              <h3 className="text-xl font-bold font-serif mt-2">{activeItem.title}</h3>
              <p className="text-xs text-slate-400 mt-1">Captured on: {activeItem.date} | Bahuka High School Archive</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
