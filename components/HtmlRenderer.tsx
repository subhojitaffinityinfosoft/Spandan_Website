"use client";

import React, { useMemo } from "react";
import createDOMPurify from "dompurify";

interface Props {
  htmlContent: string;
}

const HtmlRenderer: React.FC<Props> = ({ htmlContent }) => {
  const cleanHtml = useMemo(() => {
    if (typeof window === "undefined") return htmlContent;

    const DOMPurify = createDOMPurify(window);
    return DOMPurify.sanitize(htmlContent);
  }, [htmlContent]);

  return <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />;
};

export default HtmlRenderer;