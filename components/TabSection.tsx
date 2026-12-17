"use client";

import { useState } from "react";
import HtmlRenderer from "./HtmlRenderer";

const tabs = [
  { id: "description", label: "Description" },
  // { id: "additional", label: "Additional Information" },
  // { id: "reviews", label: "Reviews (1)" },
];

export type Props = {
    description:any;
}

export default function AnimatedTabs({description}:Props) {
  const [activeTab, setActiveTab] = useState("description");
  return (
    <div className="mt-10">
      
      {/* TAB HEADERS */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative overflow-hidden px-6 py-3 text-sm font-medium border-t border-l border-r group
                ${isActive ? "border-primary text-white" : "border-gray-200 text-gray-600"}
              `}
            >
              {/* 🔥 Animated background (top → bottom) */}
              <span
                className={`absolute inset-0 origin-top transform transition-transform duration-300 ease-out
                  ${
                    isActive
                      ? "scale-y-100 bg-primary"
                      : "scale-y-0 bg-primary group-hover:scale-y-100"
                  }
                `}
              ></span>

              {/* TEXT */}
              <span className="relative z-10 group-hover:text-background">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}
      <div className="border border-gray-200 p-6 text-sm text-gray-600 leading-relaxed">
        
        {activeTab === "description" && (
          <div className="space-y-4">
            {/* <p>
              I must explain to you how all this mistaken idea of denouncing
              pleasure and praising pain was born and I will give you a complete
              account of the system...
            </p>

            <ul className="space-y-2">
              <li>→ Nam at elit nec neque suscipit gravida.</li>
              <li>→ Aenean egestas orci eu maximus tincidunt.</li>
              <li>→ Curabitur vel turpis id tellus cursus laoreet.</li>
            </ul>

            <p>
              Quas molestias excepturi sint occaecati cupiditate non provident...
            </p> */}
           {description ? <HtmlRenderer
              htmlContent={description}
            /> : 
            <p className="text-sm text-muted-foreground">
              {"No description available yet."}
            </p>
          }
          </div>
        )}
{/* 
        {activeTab === "additional" && (
          <div>
            <p>Additional information content goes here.</p>
          </div>
        )}

        {activeTab === "reviews" && (
          <div>
            <p>No reviews yet.</p>
          </div>
        )} */}

      </div>
    </div>
  );
}