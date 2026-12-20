import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export const NotFound: React.FC = () => {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center bg-[#F5F1E7] px-6 py-36 text-center">
      <PageMeta
        title="Page Not Found — Evorique"
        description="The page you requested could not be found."
      />

      <div className="mx-auto max-w-xl space-y-8">
        <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
          Error 404
        </p>

        <div className="space-y-4">
          <h1 className="font-serif text-5xl font-normal tracking-tight text-[#292622] sm:text-7xl">
            Page not found<span className="italic">.</span>
          </h1>
          <p className="font-sans text-sm leading-relaxed text-[#5E584F] sm:text-base">
            The page or project you requested could not be located. It may have been moved or is no longer available.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-[#292622] bg-[#292622] px-7 py-3 font-serif italic text-lg text-[#F5F1E7] transition-colors hover:bg-[#3D3934]"
          >
            <ArrowLeft className="h-4 w-4 stroke-[1.5]" />
            <span>Return home</span>
          </Link>

          <Link
            to="/work"
            className="inline-flex items-center gap-2 border border-[#D8D1C5] px-7 py-3 font-serif italic text-lg text-[#292622] transition-colors hover:border-[#292622]"
          >
            <span>Browse selected work</span>
          </Link>
        </div>
      </div>
    </main>
  );
};
