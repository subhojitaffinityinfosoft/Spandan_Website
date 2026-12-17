"use client";

import { useUnitTypeStore } from "@/store/useUnitTypeStore";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IconBrandFacebook, IconBrandInstagram, IconBrandTwitter, IconChevronDown, IconMail, IconMapPin, IconPhone } from "@tabler/icons-react";

const faqs = [
  {
    q: "What services do you provide?",
    a: "We provide comprehensive healthcare services.",
  },
  {
    q: "How can I book an appointment?",
    a: "You can book via phone or online form.",
  },
  {
    q: "Where are you located?",
    a: "We are located at your provided address.",
  },
];

const Footer = () => {
  const { unit_master } = useUnitTypeStore();
  const [active, setActive] = useState<number | null>(0);

  return (
    <>
      <section className="bg-[linear-gradient(135deg,_#3f51b524,_#3cb0e566,_#1c257b30)] py-20">
        <div className="max-w-7xl mx-auto px-4 space-y-20">

          {/* 🔥 TOP SECTION */}
          <div className="grid md:grid-cols-2 gap-10 items-stretch">

            {/* IMAGE */}
            <div className="relative w-full h-full min-h-[420px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/enquiry_now.avif"
                alt="Hospital reception"
                fill
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            {/* FORM */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-primary mb-6">
                  Enquiry Now
                </h2>

                <form className="space-y-4">
                  <input className="w-full rounded-full px-5 py-3 bg-gray-100 focus:bg-white outline-none transition" placeholder="Your Name" />
                  <input className="w-full rounded-full px-5 py-3 bg-gray-100 focus:bg-white outline-none transition" placeholder="Your Email" />
                  <input className="w-full rounded-full px-5 py-3 bg-gray-100 focus:bg-white outline-none transition" placeholder="Your Contact Number" />
                  <textarea className="w-full rounded-2xl px-5 py-3 bg-gray-100 focus:bg-white outline-none h-24 transition" placeholder="Message here..." />

                  <button className="w-full bg-primary text-white rounded-full py-3 font-medium hover:scale-[1.02] transition shadow-lg">
                    Send Enquiry →
                  </button>
                </form>
              </div>

              {/* CONTACT */}
              <address className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 text-sm not-italic">
                <div>
                  <p className="text-gray-500">Phone</p>
                  <Link href={`tel:${unit_master?.contact_no}`} className="font-semibold hover:text-primary">
                    {unit_master?.contact_no}
                  </Link>
                </div>

                <div>
                  <p className="text-gray-500">Address</p>
                  <span className="font-semibold">
                    {unit_master?.address}
                  </span>
                </div>

                <div>
                  <p className="text-gray-500">Email</p>
                  <Link href={`mailto:${unit_master?.email_id}`} className="font-semibold hover:text-primary">
                    {unit_master?.email_id}
                  </Link>
                </div>
              </address>
            </div>
          </div>

          {/* 🔥 MAP */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/30">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3688.1189985463475!2d87.31845311524661!3d22.424546485259196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d5b47492caaa5%3A0x20d92c35ab6351de!2sSpandan+Diagnostic+Centre!5e0!3m2!1sen!2sin!4v1546331812430"
              className="w-full h-[300px]"
              loading="lazy"
            />
          </div>

          {/* 🔥 FAQ + IMAGE */}
          <div className="grid md:grid-cols-2 gap-10 items-stretch">

            {/* FAQ */}
            <div className="flex flex-col justify-center">
              <p className="text-sm text-gray-600 mb-2">ASK QUESTION</p>
              <h2 className="text-3xl font-bold mb-6">
                Frequently Asked Questions
              </h2>

              <div className="space-y-4">
                {faqs.map((item, i) => {
                  const isOpen = active === i;

                  return (
                    <div
                      key={i}
                      className="bg-white rounded-2xl shadow-md overflow-hidden transition-all"
                    >
                      {/* HEADER */}
                      <button
                        onClick={() => setActive(isOpen ? null : i)}
                        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition"
                      >
                        <span className="font-semibold text-lg">
                          {item.q}
                        </span>

                        <IconChevronDown
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-primary" : ""
                          }`}
                        />
                      </button>

                      {/* CONTENT */}
                      <div
                        className={`px-5 transition-all duration-300 overflow-hidden ${
                          isOpen ? "max-h-40 pb-4" : "max-h-0"
                        }`}
                      >
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* IMAGE */}
            <div className="relative w-full h-full min-h-[420px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/enquiry_now.avif"
                alt="Doctor consultation"
                fill
                className="object-cover transition duration-700 hover:scale-105"
              />

              {/* FLOAT CARD */}
              <div className="absolute -bottom-6 right-6 bg-white rounded-2xl shadow-2xl p-5 w-[220px] border">
                <p className="text-gray-500 text-sm">Phone</p>
                <a href={`tel:${unit_master?.contact_no}`} className="font-semibold block mb-2">
                  {unit_master?.contact_no}
                </a>

                <p className="text-gray-500 text-sm">Email</p>
                <Link href={`mailto:${unit_master?.email_id}`} className="font-semibold">
                  {unit_master?.email_id}
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>
      <footer className="bg-[#0B2A5B] text-white pt-16 pb-6">
          <div className="max-w-7xl mx-auto px-6">

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/10 pb-10">

              {/* LOGO */}
              <div>
                <h2 className="text-xl font-bold mb-4">SPANDAN</h2>
                <p className="text-white/70 text-sm mb-6">
                  Delivering quality healthcare with compassion.
                </p>

                <div className="flex gap-3">
                  <IconBrandFacebook />
                  <IconBrandTwitter />
                  <IconBrandInstagram />
                </div>
              </div>

              {/* CONTACT */}
              <div>
                <h3 className="font-semibold mb-4">Contact</h3>
                <ul className="space-y-3 text-sm text-white/70">
                  <li className="flex gap-2">
                    <IconMail size={16} /> {unit_master?.email_id}
                  </li>
                  <li className="flex gap-2">
                    <IconPhone size={16} /> {unit_master?.contact_no}
                  </li>
                  <li className="flex gap-2">
                    <IconMapPin size={16} /> {unit_master?.address}
                  </li>
                </ul>
              </div>

              {/* LINKS */}
              <div>
                <h3 className="font-semibold mb-4">Pages</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#">Home</Link></li>
                  <li><Link href="#">About</Link></li>
                  <li><Link href="#">Services</Link></li>
                </ul>
              </div>

              {/* SUBSCRIBE */}
              <div>
                <h3 className="font-semibold mb-4">Stay Connected</h3>
                <div className="flex bg-white/10 rounded-full overflow-hidden">
                  <input className="px-4 py-2 bg-transparent outline-none w-full" placeholder="Email" />
                  <button className="bg-primary px-4">Send</button>
                </div>
              </div>

            </div>

            {/* BOTTOM */}
            <div className="flex justify-between items-center mt-6 text-sm text-white/60">
              <p>© {new Date().getFullYear()} Spandan Hospital</p>

              <div className="flex gap-6">
                <Link href="#">Privacy Policy</Link>
                <Link href="#">Terms</Link>
              </div>
            </div>

          </div>
      </footer>
    </>
  );
};

export default Footer;