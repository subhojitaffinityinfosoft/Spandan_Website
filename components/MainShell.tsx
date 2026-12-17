"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import PatientHeader from "./PatientHeader";
export default function MainShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-[#4b3fa5]">

      {/* SIDEBAR */}
      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        collapsed={collapsed}
      />

      {/* CONTENT */}
      <div
        className={`transition-all duration-300 ${
          collapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        <PatientHeader
          setSidebar={setSidebarOpen}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />

        <main className="max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}