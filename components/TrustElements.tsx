import { 
  IconAward, 
  IconStethoscope, 
  IconUsers, 
  IconHeartRateMonitor,
  IconShieldCheck 
} from "@tabler/icons-react";

// Map the string from JSON to the actual Tabler Icon component
const iconMap: Record<string, any> = {
  history: IconAward,
  doctors: IconStethoscope,
  patients: IconUsers,
  technology: IconHeartRateMonitor,
};

export default function TrustElements({ data }: { data: any[] }) {
  if (!data || data.length === 0) return null;

  return (
    <section className="py-10 lg:py-12 bg-white relative z-10 font-sans border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* ================= COMPACT HEADER (Side-by-Side on Desktop) ================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-3 py-1 mb-3 border border-primary/10">
              <IconShieldCheck size={14} className="text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                Why Choose Spandan
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#071B3D] tracking-tight">
              A Legacy of Healing & Trust
            </h2>
          </div>
          <p className="text-xs md:text-sm text-gray-500 max-w-sm md:text-right pb-1">
            Combining state-of-the-art technology with compassionate care to deliver exceptional healthcare outcomes.
          </p>
        </div>

        {/* ================= COMPACT 4-COLUMN GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.map((item) => {
            const IconComponent = iconMap[item.icon];

            return (
              <div 
                key={item.id} 
                className="group bg-[#f8fafc] rounded-2xl p-5 border border-gray-100 hover:border-primary/30 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  
                  {/* Icon Box (Smaller, sits on the left) */}
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white shadow-sm text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {IconComponent && <IconComponent size={24} stroke={1.5} />}
                  </div>

                  {/* Text Content */}
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-black text-[#0B2A5B] tracking-tighter mb-0.5 group-hover:text-primary transition-colors duration-300">
                      {item.metric}
                    </h3>
                    <h4 className="text-[12px] font-bold text-gray-800 uppercase tracking-wider mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-[11px] lg:text-[12px] text-gray-500 leading-snug line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}