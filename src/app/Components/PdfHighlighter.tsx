/* eslint-disable react/no-unescaped-entities */
"use client";
import React, { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

interface CitationBadgeProps {
  id: string;
  onClick: (id: string) => void;
}

const CitationBadge: React.FC<CitationBadgeProps> = ({ id, onClick }) => (
  <span
    onClick={() => onClick(id)}
    className=
    "inline-block bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded text-sm font-medium cursor-pointer hover:bg-blue-200 transition-colors mx-0.5"
  >
    [{id}]
  </span>
);

interface PDFViewerProps
{
  fileUrl: string;
  activeHighlight: string | null;
  setActiveHighlight: (id: string | null) => void;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ fileUrl, activeHighlight }) => {
  const highlights: Record<string, { page: number; top: string; left: string; width: string; height: string; marginTop?: string }> = {
    '1': { page: 3, top: '25%', left: '10%', width: '80%', height: '8%', marginTop: '-50px'},
    '2': { page: 5, top: '45%', left: '10%', width: '65%', height: '12%'},
    '3': { page: 15, top: '45%', left: '10%', width: '30%', height: '4%', marginTop: '-60px'}
  };

  const active = activeHighlight ? highlights[activeHighlight] : null;

  return (
    <Document file={fileUrl} loading={<div className="text-center py-10">Loading PDF...</div>}>
      {[1, 2, 3, 4, 5, 15].map((pageNum) => (
        <div key={pageNum} className="relative">
          <Page pageNumber={pageNum} scale={1.2} renderTextLayer={true} />
          {active && active.page === pageNum && (
            <div className="absolute bg-yellow-400 opacity-70 pointer-events-none z-10 border-2 border-yellow-500 rounded border-dashed"
                 style={{ top: active.top, left: active.left, width: active.width, height: active.height, marginTop: active.marginTop }} />
          )}
        </div>
      ))}
    </Document>
  );
};

const PDFCitationHighlighter: React.FC = () => {
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null);

  const handleCitationClick = (citationId: string) => {
    setActiveHighlight(citationId);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Panelr */}
      <div className="w-1/2 bg-white border-r border-gray-200 overflow-auto flex flex-col items-center justify-start">
   
        <div className="w-full max-w-3xl p-4">
          <PDFViewer
            fileUrl="/Report.pdf"
            activeHighlight={activeHighlight}
            setActiveHighlight={setActiveHighlight}
          />
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-1/2 bg-white overflow-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Analysis</h2>

          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              No extraordinary or one-off items affecting EBITDA were reported
              in Maersk's Q2 2025 results. The report explicitly notes that
              EBITDA improvements stemmed from operational performance—including
              volume growth, cost control, and margin improvement across Ocean,
              Logistics & Services, and Terminals segments{' '}
              <CitationBadge id="1" onClick={handleCitationClick} />
              <CitationBadge id="2" onClick={handleCitationClick} />. Gains or losses from asset sales, which
              could qualify as extraordinary items, are shown separately under
              EBIT and not included in EBITDA. The gain on sale of non-current
              assets was USD 25 m in Q2 2025, significantly lower than USD 208 m
              in Q2 2024, but these affect EBIT, not EBITDA{' '}
              <CitationBadge id="3" onClick={handleCitationClick} />. Hence, Q2 2025 EBITDA reflects core
              operating activities without one-off extraordinary adjustments.
            </p>
          </div>

          <h3 className="text-xl font-bold text-gray-800 mt-8 mb-4">
            Findings
          </h3>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold text-gray-800 mb-1">
                Page 3 — Highlights Q2 2025
              </h4>
              <p className="text-gray-700 text-sm">
                EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year)
                attributed to operational improvements; no mention of
                extraordinary or one-off items. <CitationBadge id="1" onClick={handleCitationClick} />
              </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold text-gray-800 mb-1">
                Page 5 — Review Q2 2025
              </h4>
              <p className="text-gray-700 text-sm">
                EBITDA rise driven by higher revenue and cost control across all
                segments; no extraordinary gains or losses included.{' '}
                <CitationBadge id="2" onClick={handleCitationClick} />
              </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold text-gray-800 mb-1">
                Page 15 — Condensed Income Statement
              </h4>
              <p className="text-gray-700 text-sm">
                Gain on sale of non-current assets USD 25 m (vs USD 208 m prior
                year) reported separately below EBITDA; therefore, not part of
                EBITDA. <CitationBadge id="3" onClick={handleCitationClick} />
              </p>
            </div>
          </div>

          <h3 className="text-xl font-bold text-gray-800 mt-8 mb-4">
            Supporting Evidence
          </h3>

          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-start mb-2">
                <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold mr-2">
                  [1]
                </span>
                <p className="text-xs text-gray-600">
                  A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) —
                  Page 3
                </p>
              </div>
              <p className="text-sm text-gray-700 italic ml-8">
                "Maersk's results continued to improve year-on-year … EBITDA of
                USD 2.3 bn (USD 2.1 bn) … driven by volume and other revenue
                growth in Ocean, margin improvements in Logistics & Services and
                significant top line growth in Terminals."
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-start mb-2">
                <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold mr-2">
                  [2]
                </span>
                <p className="text-xs text-gray-600">
                  A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) —
                  Page 5
                </p>
              </div>
              <p className="text-sm text-gray-700 italic ml-8">
                "EBITDA increased to USD 2.3 bn (USD 2.1 bn) … driven by higher
                revenue and cost management … Ocean's EBITDA … slightly
                increased by USD 36 m … Logistics & Services contributed
                significantly with a USD 71 m increase … Terminals' EBITDA
                increased by USD 50 m."
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-start mb-2">
                <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold mr-2">
                  [3]
                </span>
                <p className="text-xs text-gray-600">
                  A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) —
                  Page 15
                </p>
              </div>
              <p className="text-sm text-gray-700 italic ml-8">
                "Gain on sale of non-current assets, etc., net 25 (208) …
                Profit before depreciation, amortisation and impairment losses,
                etc. (EBITDA) 2,298"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFCitationHighlighter;