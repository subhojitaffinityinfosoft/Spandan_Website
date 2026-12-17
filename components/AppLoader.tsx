'use client';
import { motion } from "framer-motion";
import Image from 'next/image';
const AppLoader = () => {
  return (
       <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/70 backdrop-blur-md">

      <div className="flex flex-col items-center gap-8">

        {/* ================= LOGO WITH CIRCLE ANIMATION ================= */}
        <div className="relative w-28 h-28 flex items-center justify-center">

          {/* Static Circle (background ring) */}
          <div className="absolute inset-0 rounded-full border-4 border-primary/20" />

          {/* Animated Circle Border */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent"
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "linear",
            }}
          />

          {/* Glow Pulse */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-primary/30"
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
            }}
          />

          {/* LOGO */}
          <div className="relative z-10 w-16 h-16">
            <Image
              src="/logo.png" // 👉 replace with your logo
              alt="Hospital Logo"
              fill  sizes="64px"
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* ================= HEARTBEAT WAVE ================= */}
      <div className="w-64 h-16 relative overflow-hidden">
        <motion.svg
          viewBox="0 0 300 60"
          className="w-full h-full"
        >
          <motion.path
            d="M0 30 
              L30 30 
              L40 10 
              L50 50 
              L60 20 
              L70 30 
              L100 30 
              L110 10 
              L120 50 
              L130 20 
              L140 30 
              L300 30"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-primary drop-shadow-[0_0_6px_rgba(0,150,255,0.7)]"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{
              pathLength: [0, 1],   // 👈 draws the line
              opacity: [0.3, 1, 0.3], // subtle pulse
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut",
            }}
          />
        </motion.svg>

        {/* Moving pulse dot */}
        <motion.div
          className="absolute top-1/2 w-2 h-2 bg-primary rounded-full"
          animate={{
            x: [0, 260], // moves left → right
            y: [0, -10, 10, -5, 0], // 👈 UP & DOWN motion
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut",
          }}
          style={{ translateY: "-50%" }}
        />

      </div>

        {/* ================= TEXT ================= */}
        <motion.p
          className="text-sm text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Preparing your healthcare experience...
        </motion.p>

      </div>
    </div>
  )
}

export default AppLoader