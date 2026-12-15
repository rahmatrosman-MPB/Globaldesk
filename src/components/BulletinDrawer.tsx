import React, {useState} from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookmarkCheck,
  Check,
  Copy,
  Trash2,
  X,
} from 'lucide-react';
import type {NewsStory} from '../data/newsStories';

interface BulletinDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedStories: NewsStory[];
  activeStoryId: string;
  onSelectStory: (storyId: string) => void;
  onRemoveStory: (storyId: string) => void;
  onMoveStory: (storyId: string, direction: 'up' | 'down') => void;
}

export const BulletinDrawer: React.FC<BulletinDrawerProps> = ({
  isOpen,
  onClose,
  savedStories,
  activeStoryId,
  onSelectStory,
  onRemoveStory,
  onMoveStory,
}) => {
  const [copiedAll, setCopiedAll] = useState(false);

  if (!isOpen) {
    return null;
  }

  const handleCopyAllScripts = async () => {
    const compiled = savedStories
      .map((story, idx) => {
        const body = `${story.bernamaDateline} ${story.bernamaParagraphs.join('\n\n')}`;
        return `BERITA ${idx + 1}: [${story.category.toUpperCase()}]\n${story.headline}\n\n${body}`;
      })
      .join('\n\n----------------------------------------\n\n');

    try {
      await navigator.clipboard?.writeText(compiled);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#131b2e]/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Senarai Pilihan Buletin"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative w-full max-w-lg bg-white dark:bg-[#1b2438] border-l border-[#c4c5d7] dark:border-[#2e3a54] h-full flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-[#c4c5d7] dark:border-[#2e3a54] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BookmarkCheck className="w-5 h-5 text-[#0037b0] dark:text-[#b7c4ff]" />
            <div>
              <h2 className="font-display text-[18px] leading-[24px] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
                Pilihan Buletin ({savedStories.length})
              </h2>
              <p className="text-[12px] text-[#434655] dark:text-[#b9c2d8]">
                Susunan skrip berita untuk siaran berita utama
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel pilihan buletin"
            className="p-2 rounded-lg text-[#434655] dark:text-[#b9c2d8] hover:bg-[#f2f3ff] dark:hover:bg-[#232d45] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {savedStories.length === 0 ? (
            <div className="rounded-xl border border-[#c4c5d7] dark:border-[#384666] bg-[#f2f3ff] dark:bg-[#232d45] p-6 text-center space-y-2">
              <p className="text-[15px] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
                Tiada berita dalam senarai buletin
              </p>
              <p className="text-[13px] text-[#434655] dark:text-[#b9c2d8]">
                Klik butang &ldquo;Simpan untuk Buletin&rdquo; pada mana-mana berita untuk memasukkannya ke susunan siaran.
              </p>
            </div>
          ) : (
            savedStories.map((story, idx) => {
              const isActive = story.id === activeStoryId;
              return (
                <div
                  key={story.id}
                  className={`rounded-xl border p-4 space-y-3 transition-colors ${
                    isActive
                      ? 'border-[#1d4ed8] bg-[#f2f3ff] dark:bg-[#232d45]'
                      : 'border-[#c4c5d7] dark:border-[#2e3a54] bg-white dark:bg-[#1b2438]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-[#434655] dark:text-[#b9c2d8] tabular-nums">
                        <span className="text-[#0037b0] dark:text-[#b7c4ff]">
                          Turutan #{idx + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{story.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.timestamp}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectStory(story.id);
                          onClose();
                        }}
                        className="text-left font-display text-[15px] leading-[21px] font-semibold text-[#131b2e] dark:text-[#eef0ff] hover:text-[#0037b0] dark:hover:text-[#b7c4ff] transition-colors cursor-pointer"
                      >
                        {story.headline}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#eaedff] dark:border-[#2e3a54]">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => onMoveStory(story.id, 'up')}
                        aria-label="Naikkan turutan"
                        className="p-1.5 rounded-lg text-[#434655] dark:text-[#b9c2d8] hover:bg-[#eaedff] dark:hover:bg-[#2e3a54] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === savedStories.length - 1}
                        onClick={() => onMoveStory(story.id, 'down')}
                        aria-label="Turunkan turutan"
                        className="p-1.5 rounded-lg text-[#434655] dark:text-[#b9c2d8] hover:bg-[#eaedff] dark:hover:bg-[#2e3a54] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectStory(story.id);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#0037b0] dark:text-[#b7c4ff] hover:bg-[#eaedff] dark:hover:bg-[#2e3a54] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Buka Butiran
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveStory(story.id)}
                        aria-label={`Buang ${story.headline}`}
                        className="p-1.5 rounded-lg text-[#ba1a1a] dark:text-[#ffb4ab] hover:bg-[#ffdad6]/60 dark:hover:bg-[#93000a]/30 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {savedStories.length > 0 && (
          <div className="p-6 border-t border-[#c4c5d7] dark:border-[#2e3a54] bg-[#faf8ff] dark:bg-[#131b2e]">
            <button
              type="button"
              onClick={handleCopyAllScripts}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1d4ed8] hover:bg-[#0037b0] text-white text-[14px] font-medium active:scale-[0.99] transition-all duration-150 cursor-pointer"
            >
              {copiedAll ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Semua Skrip Buletin Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Semua Skrip Buletin ({savedStories.length})</span>
                </>
              )}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
