import React, { useRef, useState, useLayoutEffect } from "react";
import HtmlRenderer from "./HtmlRenderer";

interface Props {
  content: string;
  id: string;
}

const ReadMoreCollapse: React.FC<Props> = ({ content }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const [expanded, setExpanded] = useState(false);
  const [height, setHeight] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useLayoutEffect(() => {
    if (!innerRef.current) return;

    const element = innerRef.current;

    const fullHeight = element.scrollHeight;

    const lineHeight = parseFloat(getComputedStyle(element).lineHeight);

    const twoLineHeight = lineHeight * 2;

    setShowButton(fullHeight > twoLineHeight + 1);

    setHeight(expanded ? fullHeight : twoLineHeight);
  }, [expanded, content]);

  return (
    <div className="max-w-7xl mx-auto text-center">

      {/* Text Container */}
      <div
        ref={containerRef}
        style={{
          height: height,
          overflow: "hidden",
          transition: "height 0.4s ease",
        }}
      >
        <div
          ref={innerRef}
          className={!expanded ? "line-clamp-2 text-base  leading-relaxed" : ""}
        >
          <HtmlRenderer htmlContent={content} />
        </div>
      </div>

      {/* Button */}
      {showButton && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="
          mt-4 inline-flex items-center gap-2
          px-4 py-2
          rounded-full
          text-sm font-medium
          bg-primary text-background
          hover:scale-105
          transition-all duration-300
          shadow-md
          "
        >
          {expanded ? "Read Less" : "Read More"}

          <span
            className={`transition-transform duration-300 ${
              expanded ? "rotate-180" : ""
            }`}
          >
            ↓
          </span>
        </button>
      )}
    </div>
  );
};

export default ReadMoreCollapse;