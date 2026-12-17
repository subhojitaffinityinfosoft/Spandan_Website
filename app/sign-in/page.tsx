import LoginForm from "@/components/LoginForm";
import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 
    bg-gradient-to-br from-[#32226e] via-[#4b3fa5] to-[#6b7aa6]">

      {/* MAIN CONTAINER   
      shadow-[0_20px_60px_rgba(0,0,0,0.35)]*/}
      <div className="w-full max-w-7xl grid md:grid-cols-2 rounded-3xl 
      overflow-hidden backdrop-blur-xl bg-white/5"
      >

        {/* LEFT SECTION */}
        <div className="flex flex-col items-center justify-center 
        text-center px-14 py-20 text-white">

          <h1 className="text-4xl font-semibold mb-6">
            HMS Portal
          </h1>

          <p className="text-lg mb-2 opacity-95">
            "Secure healthcare at your fingertips."
          </p>

          <p className="text-sm opacity-80 mb-12 max-w-md">
            Secure access to appointments, prescriptions, and medical records anytime.
          </p>

          {/* LOGO */}
          <Image
            src="/logo.png"
            alt="Spandan Hospital Logo"
            width={180}
            height={180}
            className="mb-10"
            priority
          />

          {/* SECURITY TEXT */}
          <p className="text-sm opacity-90 flex items-center gap-2">
            🔒 Encrypted · Secure · Privacy Protected
          </p>

        </div>

        {/* RIGHT SECTION  
          bg-white/10 backdrop-blur-lg 

          shadow-[0_10px_40px_rgba(0,0,0,0.25)]  bg-white/10 backdrop-blur-xl*/}
        <div className="flex items-center justify-center 
        p-12 
        ">

          <div className="w-full max-w-md 
          rounded-2xl p-10 
          "
          >

            <LoginForm />

          </div>

        </div>

      </div>

    </div>
  );
}