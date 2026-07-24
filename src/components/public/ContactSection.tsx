import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, ChevronDown, ChevronUp, MessageSquare } from "lucide-react";
import { SchoolInfo } from "../../types";

interface ContactSectionProps {
  schoolInfo: SchoolInfo;
  isBn: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ schoolInfo, isBn }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [msgSent, setMsgSent] = useState(false);
  const [contactMsg, setContactMsg] = useState({ name: "", phone: "", email: "", text: "" });

  const faqs = [
    {
      q: "What is the procedure for online admission at Bahuka High School?",
      a: "Parents or students can fill out the online admission form on our portal, upload birth certificate, photo, guardian NID, and marksheet. Once approved by the administration, an interview date and seat assignment SMS will be sent.",
    },
    {
      q: "What academic streams are available for Classes 9 and 10?",
      a: "Bahuka High School offers Science, Business Studies, and Humanities departments for Classes 9 and 10 with fully equipped labs and expert subject faculty.",
    },
    {
      q: "How can parents monitor student attendance and marks?",
      a: "Parents can log into the Parent Portal using their assigned Student ID to view live daily attendance, term results, class routines, fee payment status, and send direct messages to class teachers.",
    },
    {
      q: "Are there computer labs and smart classrooms available?",
      a: "Yes, Bahuka High School features 10 Smart Digital Classrooms and a state-of-the-art Computer Lab with 30 PCs and high-speed internet for ICT classes.",
    },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMsg.name || !contactMsg.phone) {
      alert("Please enter your name and phone number.");
      return;
    }
    setMsgSent(true);
    setTimeout(() => {
      setMsgSent(false);
      setContactMsg({ name: "", phone: "", email: "", text: "" });
      alert("Thank you! Your message has been sent to Bahuka High School administration.");
    }, 1000);
  };

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            {isBn ? "যোগাযোগ ও অবস্থান" : "Contact Us & Location"}
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-serif mt-1">
            {isBn ? "বিদ্যালয় ঠিকানা ও প্রশ্নাবলী" : "Get in Touch with Bahuka High School"}
          </h2>
        </div>

        {/* Info Grid & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif border-l-4 border-emerald-500 pl-2">
              {isBn ? "যোগাযোগ মাধ্যম" : "Official Contact Info"}
            </h3>

            <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">School Address</h4>
                  <p className="mt-0.5">{schoolInfo.address}</p>
                  <p className="text-[10px] text-slate-400 mt-1">EIIN: 131220 | School Code: 3765</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Phone Hotline</h4>
                  <a href={`tel:${schoolInfo.phone}`} className="hover:text-emerald-600 font-semibold mt-0.5 block">
                    {schoolInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Official Email</h4>
                  <a href={`mailto:${schoolInfo.email}`} className="hover:text-emerald-600 font-semibold mt-0.5 block">
                    {schoolInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Office Hours</h4>
                  <p className="mt-0.5">Sunday - Thursday: 9:30 AM - 4:00 PM</p>
                  <p className="text-[10px] text-amber-600 dark:text-amber-400">Closed on Friday & Saturday</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif border-l-4 border-blue-500 pl-2 mb-4">
              {isBn ? "বার্তা পাঠান" : "Send Us a Message"}
            </h3>

            <form onSubmit={handleSendMessage} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={contactMsg.name}
                  onChange={(e) => setContactMsg({ ...contactMsg, name: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="01711000000"
                  value={contactMsg.phone}
                  onChange={(e) => setContactMsg({ ...contactMsg, phone: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Message Detail</label>
                <textarea
                  rows={3}
                  placeholder="Ask any question regarding admission, routines, or result..."
                  value={contactMsg.text}
                  onChange={(e) => setContactMsg({ ...contactMsg, text: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          {/* Interactive Google Map Simulation */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif border-l-4 border-purple-500 pl-2 mb-3">
                {isBn ? "গুগল ম্যাপ অবস্থান" : "Location on Google Maps"}
              </h3>
              <p className="text-xs text-slate-500 mb-3">
                Located at Bahuka-6700, Sirajganj Sadar, Sirajganj, Bangladesh.
              </p>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 h-56 bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
              <iframe
                title="Bahuka High School Google Map Location"
                src="https://maps.google.com/maps?q=Sirajganj%20Sadar%20Sirajganj%20Bangladesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-700">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white font-serif mb-6 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-500" />
            {isBn ? "সাধারণ জিজ্ঞাসা (FAQ)" : "Frequently Asked Questions (FAQ)"}
          </h3>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left font-bold text-xs sm:text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </button>
                  {isOpen && (
                    <div className="p-4 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
