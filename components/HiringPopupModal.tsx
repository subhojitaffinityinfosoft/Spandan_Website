"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconX,
  IconMail,
  IconCopy,
  IconCheck,
  IconBriefcase,
  IconMapPin,
  IconCalendarEvent,
  IconDownload,
  IconExternalLink,
  IconSparkles,
  IconSpeakerphone,
  IconSchool,
  IconClock,
} from "@tabler/icons-react";
import { HIRING_NOTICE_DATA } from "@/data/hiringNotice";

let hasAutoOpenedOnLoad = false;

export default function HiringPopupModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"poster" | "details">("poster");

  const now = mounted ? new Date().getTime() : 0;
  const deadline = new Date(HIRING_NOTICE_DATA.deadlineISO).getTime();
  const isActive = mounted && now <= deadline;

  useEffect(() => {
    setMounted(true);
    const currentTime = new Date().getTime();
    const expiryTime = new Date(HIRING_NOTICE_DATA.deadlineISO).getTime();

    if (currentTime <= expiryTime && !hasAutoOpenedOnLoad) {
      hasAutoOpenedOnLoad = true;
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    },
    [isOpen]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(HIRING_NOTICE_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleApplyEmail = (
    subject = "Application for Job Vacancy at Spandan Hospital"
  ) => {
    const email = HIRING_NOTICE_DATA.email;
    const body = [
      "Dear HR Team,",
      "",
      "I would like to apply for an open position at Spandan Hospital. Please find my updated CV attached.",
      "",
      "Name:",
      "Phone Number:",
      "Position Applied For:",
      "",
      "Regards,",
    ].join("\n");

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    } else {
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        email
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }
  };

  if (!mounted || !isActive) {
    return null;
  }

  return (
    <>
      {/* FLOATING ACTION PILL */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Open Hiring Announcement"
          className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 flex items-center gap-2.5 px-4 py-2.5 
            rounded-full bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 text-white 
            shadow-[0_8px_25px_rgba(2,132,199,0.4)] border border-white/25 backdrop-blur-md cursor-pointer transition-all"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-100"></span>
          </span>
          <IconSpeakerphone size={19} className="text-sky-100" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide">
            We Are Hiring!{" "}
            <span className="opacity-90 font-normal hidden sm:inline">
              (Till 4th Dec)
            </span>
          </span>
        </motion.button>
      )}

      {/* MODAL OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-2xl md:rounded-3xl 
                shadow-[0_25px_60px_-15px_rgba(2,132,199,0.35)] border border-sky-100 overflow-hidden z-10"
              role="dialog"
              aria-modal="true"
              aria-labelledby="hiring-modal-title"
            >
              {/* TOP HEADER BAR */}
              <div className="relative bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-500 text-white px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-md">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shadow-inner">
                    <IconSpeakerphone size={18} className="text-sky-100" />
                  </div>
                  <div>
                    <h2
                      id="hiring-modal-title"
                      className="text-sm sm:text-base font-bold tracking-wide text-white leading-tight flex items-center gap-2"
                    >
                      {HIRING_NOTICE_DATA.organization}
                      <span className="hidden sm:inline-block text-[11px] font-medium bg-white/20 text-white border border-white/30 px-2 py-0.5 rounded-full">
                        Walk-in / Apply Now
                      </span>
                    </h2>
                    <p className="text-[11px] text-sky-100 hidden sm:block">
                      {HIRING_NOTICE_DATA.accreditation}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden xs:flex items-center gap-1.5 bg-sky-950/25 px-2.5 py-1 rounded-full text-[11px] font-medium text-sky-50 border border-white/25">
                    <IconCalendarEvent size={14} />
                    <span>Last Date: {HIRING_NOTICE_DATA.deadlineFormatted}</span>
                  </div>

                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all cursor-pointer"
                    aria-label="Close dialog"
                  >
                    <IconX size={18} />
                  </button>
                </div>
              </div>

              {/* MOBILE TABS */}
              <div className="md:hidden flex border-b border-sky-100 bg-sky-50/50 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab("poster")}
                  className={`flex-1 py-2.5 text-center transition-all cursor-pointer ${
                    activeTab === "poster"
                      ? "text-sky-700 border-b-2 border-sky-600 bg-white font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  🖼️ Notice Poster
                </button>
                <button
                  onClick={() => setActiveTab("details")}
                  className={`flex-1 py-2.5 text-center transition-all cursor-pointer ${
                    activeTab === "details"
                      ? "text-sky-700 border-b-2 border-sky-600 bg-white font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  📋 Job Roles & Apply
                </button>
              </div>

              {/* MODAL BODY */}
              <div className="overflow-y-auto flex-1 p-3 sm:p-5 md:p-6 custom-scroll">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  {/* LEFT COLUMN: POSTER IMAGE */}
                  <div
                    className={`md:col-span-5 flex flex-col items-center ${
                      activeTab === "details" ? "hidden md:flex" : "flex"
                    }`}
                  >
                    <div className="relative w-full rounded-xl overflow-hidden border border-sky-100 shadow-md group bg-sky-50/30">
                      <Image
                        src={HIRING_NOTICE_DATA.imageSrc}
                        alt="Spandan Hospital Hiring Announcement"
                        width={600}
                        height={750}
                        priority
                        className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                    </div>

                    <div className="w-full flex items-center justify-between gap-2 mt-2.5 text-xs text-slate-500">
                      <a
                        href={HIRING_NOTICE_DATA.imageSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sky-600 hover:text-sky-700 hover:underline font-medium py-1"
                      >
                        <IconExternalLink size={14} />
                        View Full Image
                      </a>
                      <a
                        href={HIRING_NOTICE_DATA.imageSrc}
                        download="Spandan_Hospital_Hiring_Notice.jpg"
                        className="flex items-center gap-1 text-slate-600 hover:text-sky-600 font-medium py-1"
                      >
                        <IconDownload size={14} />
                        Download Flyer
                      </a>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: VACANCY DETAILS & QUICK APPLY */}
                  <div
                    className={`md:col-span-7 flex flex-col gap-4 ${
                      activeTab === "poster" ? "hidden md:flex" : "flex"
                    }`}
                  >
                    {/* Highlight Box */}
                    <div className="bg-gradient-to-br from-sky-50 to-cyan-50/70 border border-sky-200/80 rounded-xl p-3.5 sm:p-4">
                      <div className="flex items-center justify-between gap-2 flex-wrap mb-1.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-600 text-white shadow-xs">
                          <IconSparkles size={12} />
                          {HIRING_NOTICE_DATA.title}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-900 bg-sky-100/90 px-2.5 py-1 rounded-md">
                          <IconCalendarEvent size={14} className="text-sky-600" />
                          <span>Last Date: 4th December 2026</span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                        Send your updated CV to{" "}
                        <strong className="text-sky-700 font-bold">
                          {HIRING_NOTICE_DATA.email}
                        </strong>{" "}
                        on or before <strong>4th December 2026</strong>.
                      </p>

                      {/* ACTION BUTTONS */}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleApplyEmail(
                              "Application for Job Vacancy at Spandan Hospital"
                            )
                          }
                          className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-3.5 py-2 
                            rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold 
                            shadow-md shadow-sky-600/20 transition-all cursor-pointer"
                        >
                          <IconMail size={16} />
                          <span>Send CV via Email</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg 
                            bg-white hover:bg-sky-50 text-slate-700 border border-sky-200 text-xs sm:text-sm font-medium 
                            transition-all cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <IconCheck size={15} className="text-emerald-600" />
                              <span className="text-emerald-600 font-semibold">
                                Copied!
                              </span>
                            </>
                          ) : (
                            <>
                              <IconCopy size={15} className="text-sky-600" />
                              <span>Copy Email</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* OPEN POSITIONS LIST */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                          <IconBriefcase size={16} className="text-sky-600" />
                          Current Openings ({HIRING_NOTICE_DATA.positions.length})
                        </h3>
                        <span className="text-[11px] text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full font-medium">
                          Full Time
                        </span>
                      </div>

                      <div className="space-y-2">
                        {HIRING_NOTICE_DATA.positions.map((item, idx) => (
                          <div
                            key={item.id}
                            className="p-2.5 sm:p-3 rounded-lg border border-slate-200/90 hover:border-sky-400/70 
                              bg-white hover:bg-sky-50/40 transition-all shadow-2xs flex flex-col gap-1.5"
                          >
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                                <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center text-[10px] font-bold">
                                  {idx + 1}
                                </span>
                                {item.role}
                              </span>

                              {item.gender && (
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                                  {item.gender}
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
                              <span className="flex items-center gap-1 text-slate-700">
                                <IconSchool size={13} className="text-sky-500" />
                                <strong className="font-medium text-slate-500">
                                  Qual:
                                </strong>{" "}
                                {item.qualification}
                              </span>

                              {item.experience && (
                                <span className="flex items-center gap-1 text-slate-700">
                                  <IconClock size={13} className="text-sky-700" />
                                  <strong className="font-medium text-slate-500">
                                    Exp:
                                  </strong>{" "}
                                  {item.experience}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* LOCATION FOOTER */}
                    <div className="flex items-start gap-2 p-2.5 rounded-lg bg-sky-50/50 border border-sky-100 text-[11px] text-slate-600">
                      <IconMapPin
                        size={16}
                        className="text-sky-600 shrink-0 mt-0.5"
                      />
                      <div>
                        <span className="font-semibold text-slate-800">
                          Location:{" "}
                        </span>
                        {HIRING_NOTICE_DATA.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* MODAL FOOTER */}
              <div className="bg-sky-50/60 border-t border-sky-100 px-4 py-3 flex items-center justify-between gap-3 text-xs">
                <div className="text-slate-600 text-[11px] flex items-center gap-1.5">
                  <IconCalendarEvent size={14} className="text-sky-600" />
                  <span>
                    Valid till: <strong>4th December 2026</strong>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleApplyEmail("Application for Recruitment")
                    }
                    className="px-3.5 py-1.5 rounded-md bg-sky-600 hover:bg-sky-700 text-white font-medium transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <IconMail size={14} />
                    <span>Apply Now</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-3 py-1.5 rounded-md bg-white hover:bg-sky-50 text-slate-700 border border-sky-200 font-medium transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}