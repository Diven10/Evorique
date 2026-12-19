import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center px-6 py-36 text-center bg-[#F5F1E7]">
      <div className="max-w-xl mx-auto space-y-8">
        <p className="font-serif italic text-base text-[#756F65]">
          Error 404
        </p>

        <div className="space-y-4">
          <h1 className="font-serif text-5xl sm:text-7xl font-normal tracking-tight text-[#292622]">
            Page Not Found<span className="italic">.</span>
          </h1>
          <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed">
            The page or project you requested could not be located. It may have been moved or is under revision.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-serif italic text-lg px-7 py-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            to="/#work"
            className="inline-flex items-center gap-2 border border-[#D8D1C5] text-[#292622] hover:border-[#292622] font-serif italic text-lg px-7 py-3 transition-colors"
          >
            <span>Browse Selected Work</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
