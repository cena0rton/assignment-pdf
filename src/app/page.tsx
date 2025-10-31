'use client';

import dynamic from 'next/dynamic';

const PDFCitationHighlighter = dynamic(() => import("./Components/PdfHighlighter"), {
  ssr: false,
});

export default function Home() {
  return <PDFCitationHighlighter />;
}
