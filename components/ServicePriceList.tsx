"use client";

import { IconClock, IconFlask, IconArrowRight, IconShieldCheck } from "@tabler/icons-react";

// Hardcoded sample data - you can replace this with API data later
const priceList = [
  { 
    id: 1, 
    name: "Complete Blood Count (CBC)", 
    category: "Hematology", 
    price: "300", 
    time: "24 Hours", 
    desc: "Measures different features of your blood, including red blood cells, white blood cells, and platelets." 
  },
  { 
    id: 2, 
    name: "Lipid Profile", 
    category: "Biochemistry", 
    price: "550", 
    time: "12 Hours", 
    desc: "A panel of blood tests that serves as an initial screening tool for abnormalities in lipids, such as cholesterol and triglycerides." 
  },
  { 
    id: 3, 
    name: "Thyroid Profile (T3, T4, TSH)", 
    category: "Endocrinology", 
    price: "600", 
    time: "24 Hours", 
    desc: "Evaluates thyroid gland function and helps diagnose thyroid disorders like hypothyroidism or hyperthyroidism." 
  },
  { 
    id: 4, 
    name: "Liver Function Test (LFT)", 
    category: "Biochemistry", 
    price: "700", 
    time: "24 Hours", 
    desc: "Measures various proteins, liver enzymes, and bilirubin in your blood to track liver health." 
  },
  { 
    id: 5, 
    name: "Vitamin D (25-OH)", 
    category: "Special Immunology", 
    price: "1,200", 
    time: "48 Hours", 
    desc: "Determines if you have a vitamin D deficiency, which is crucial for bone health and immune function." 
  },
];

export default function ServicePriceList() {
  return (
    <section className="py-16 bg-white relative z-10 font-sans">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        
        {/* ================= HEADER ================= */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 mb-4">
            <IconShieldCheck size={16} className="text-primary" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
              Transparent & Affordable
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#071B3D] tracking-tight mb-4">
            Service & Test Pricing
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-[15px] leading-relaxed">
            We believe in complete transparency. View our affordable pricing for common diagnostic tests and services, designed to provide you with the best healthcare without hidden costs.
          </p>
        </div>

        {/* ================= PRICING LIST ================= */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgba(7,27,61,0.06)] overflow-hidden">
          
          {/* List Header (Hidden on small mobile) */}
          <div className="hidden md:grid grid-cols-12 gap-4 items-center bg-slate-50 border-b border-slate-200 px-8 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
            <div className="col-span-6">Test Details</div>
            <div className="col-span-3 text-center">Turnaround</div>
            <div className="col-span-3 text-right">Pricing</div>
          </div>

          {/* List Items */}
          <div className="divide-y divide-slate-100">
            {priceList.map((item) => (
              <div 
                key={item.id} 
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-6 md:px-8 py-6 transition-colors duration-200 hover:bg-slate-50/80 group"
              >
                
                {/* 1. Test Name & Desc */}
                <div className="col-span-1 md:col-span-6 flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-600">
                      <IconFlask size={12} stroke={2.5} />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#071B3D] leading-snug group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed pr-4">
                    {item.desc}
                  </p>
                </div>

                {/* 2. Turnaround Time (Mobile inline, Desktop center) */}
                <div className="col-span-1 md:col-span-3 flex items-center md:justify-center gap-2 mt-2 md:mt-0">
                  <span className="md:hidden text-xs font-bold text-slate-400 uppercase">Report in:</span>
                  <div className="flex items-center gap-1.5 text-[13px] font-medium text-slate-600 bg-slate-100/80 px-3 py-1.5 rounded-lg border border-slate-200/60">
                    <IconClock size={14} stroke={2} className="text-slate-400" />
                    {item.time}
                  </div>
                </div>

                {/* 3. Price & Action */}
                <div className="col-span-1 md:col-span-3 flex items-center justify-between md:flex-col md:items-end gap-3 mt-4 md:mt-0 pt-4 md:pt-0 border-t border-slate-100 md:border-none">
                  <div className="flex flex-col md:items-end">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Price</span>
                    <span className="text-2xl font-black text-[#0B2A5B]">
                      ₹ {item.price}
                    </span>
                  </div>
                  
                  <button className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-primary hover:bg-[#071B3D] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                    Book Now
                    <IconArrowRight size={14} stroke={2.5} />
                  </button>
                </div>

              </div>
            ))}
          </div>
          
          {/* List Footer / CTA */}
          <div className="bg-slate-50 border-t border-slate-200 px-8 py-5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Need a test not listed here?
            </span>
            <button className="text-sm font-bold text-primary hover:text-[#071B3D] transition-colors inline-flex items-center gap-1">
              View All Prices
              <IconArrowRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}