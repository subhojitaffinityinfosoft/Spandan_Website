"use client";

import { motion } from "framer-motion";

export default function BookingStepper({
  step,
}: {
  step: 1 | 2 | 3;
}) {
  const steps = [
    {
      id: 1,
      title: "Enter Mobile",
    },
    {
      id: 2,
      title: "Verify OTP",
    },
    {
      id: 3,
      title: "Patient Details",
    },
  ];

  return (
    <div className="w-full mb-7">
      <div className="flex items-start">
        {steps.map((item, index) => {
          const active = step >= item.id;

          const current = step === item.id;

          const completed = step > item.id;

          return (
            <div
              key={item.id}
              className="relative flex-1 flex flex-col items-center"
            >
              {/* LINE */}
              {index !== steps.length - 1 && (
                <div className="absolute top-[8px] left-1/2 w-full">
                  
                  {/* INACTIVE */}
                  <div className="h-[2px] bg-background rounded-full w-full" />

                  {/* ACTIVE */}
                  <motion.div
                    className="absolute left-0 top-0 h-[2px] bg-green-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{
                      width:
                        completed
                          ? "100%"
                          : current
                          ? "0%"
                          : "0%",
                    }}
                    transition={{
                      duration: 0.7,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                  />
                </div>
              )}

              {/* DOT */}
              <div className="relative z-10 flex items-center justify-center w-4 h-4 bg-card rounded-full">
                
                {/* RIPPLE */}
                {current && (
                  <motion.div
                    className="absolute inset-1 rounded-full border border-green-500/60"
                    animate={{
                      scale: [1, 2.5],
                      opacity: [0.5, 0],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                )}

                {/* MAIN DOT */}
                <motion.div
                  animate={{
                    scale: current
                      ? [1, 1.15, 1]
                      : 1,
                  }}
                  transition={{
                    duration: 2,
                    repeat: current
                      ? Infinity
                      : 0,
                    ease: "easeInOut",
                  }}
                  className={`
                    w-4 h-4 rounded-full transition-all duration-300

                    ${
                      active
                        ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.45)]"
                        : "bg-background dark:bg-zinc-600"
                    }
                  `}
                />
              </div>

              {/* LABEL */}
              <p
                className={`
                  mt-2 text-[11px] text-center font-medium transition-colors

                  ${
                    active
                      ? "text-success"
                      : "text-muted-foreground"
                  }
                `}
              >
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}