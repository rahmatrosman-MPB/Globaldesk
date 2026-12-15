import React from 'react';
import {BadgeCheck, ExternalLink, MapPin, ShieldCheck, X} from 'lucide-react';
import type {NewsStory} from '../data/newsStories';

interface SourceComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  story: NewsStory;
}

export const SourceComparisonModal: React.FC<SourceComparisonModalProps> = ({
  isOpen,
  onClose,
  story,
}) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#131b2e]/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Semakan Silang Semua Sumber"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-white dark:bg-[#1b2438] border border-[#c4c5d7] dark:border-[#2e3a54] rounded-xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[#c4c5d7] dark:border-[#2e3a54] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="w-5 h-5 text-[#0037b0] dark:text-[#b7c4ff] shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display text-[18px] leading-[24px] font-semibold text-[#131b2e] dark:text-[#eef0ff] truncate">
                Matriks Semakan Silang {story.sources.length} Sumber
              </h2>
              <p className="text-[12px] text-[#434655] dark:text-[#b9c2d8] truncate">
                {story.headline}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup perbandingan penuh"
            className="p-2 rounded-lg text-[#434655] dark:text-[#b9c2d8] hover:bg-[#f2f3ff] dark:hover:bg-[#232d45] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="bg-[#f2f3ff] dark:bg-[#232d45] border border-[#c4c5d7] dark:border-[#384666] rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#0037b0] dark:text-[#b7c4ff]">
              <BadgeCheck className="w-4 h-4 shrink-0" />
              <span>Dapatan Konsensus Semakan Fakta</span>
            </div>
            <ul className="space-y-2 text-[14px] leading-[21px] text-[#131b2e] dark:text-[#eef0ff]">
              {story.consensusNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0037b0] dark:bg-[#b7c4ff] shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {story.sources.map((src) => (
              <div
                key={src.id}
                className="rounded-xl border border-[#c4c5d7] dark:border-[#2e3a54] bg-white dark:bg-[#1b2438] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
                      {src.agency}
                    </span>
                    <span className="text-[12px] text-[#434655] dark:text-[#98a3be] tabular-nums">
                      {src.publishedAgo}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[12px] text-[#434655] dark:text-[#b9c2d8]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{src.correspondentLocation}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#0037b0] dark:text-[#b7c4ff] font-medium">
                      {src.domain}
                    </span>
                  </div>
                  <h3 className="text-[16px] leading-[22px] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
                    {src.headline}
                  </h3>
                  <p className="text-[13px] leading-[19px] text-[#434655] dark:text-[#b9c2d8]">
                    {src.summary}
                  </p>
                  <div className="pt-2 border-t border-[#eaedff] dark:border-[#2e3a54] text-[12px] text-[#131b2e] dark:text-[#eef0ff]">
                    <span className="font-semibold text-[#0037b0] dark:text-[#b7c4ff]">
                      Fakta Teras:{' '}
                    </span>
                    <span>{src.verifiedFactPoint}</span>
                  </div>
                </div>

                <div className="flex justify-end">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f2f3ff] dark:bg-[#232d45] hover:bg-[#eaedff] dark:hover:bg-[#2e3a54] text-[#131b2e] dark:text-[#eef0ff] text-[12px] font-semibold transition-colors"
                  >
                    <span>Buka Pautan Asal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
