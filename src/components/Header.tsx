import React, {useEffect, useRef, useState} from 'react';
import {Moon, Search, Sun, X} from 'lucide-react';
import type {NewsStory} from '../data/newsStories';

interface HeaderProps {
  stories: NewsStory[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectStory: (storyId: string) => void;
  onGoHome: () => void;
  bulletinCount: number;
  onOpenBulletin: () => void;
  isDark: boolean;
  onToggleDark: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  stories,
  searchQuery,
  onSearchChange,
  onSelectStory,
  onGoHome,
  bulletinCount,
  onOpenBulletin,
  isDark,
  onToggleDark,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const matchingStories = trimmedQuery
    ? stories.filter((story) => {
        const inHeadline = story.headline.toLowerCase().includes(trimmedQuery);
        const inCategory = story.category.toLowerCase().includes(trimmedQuery);
        const inAgency = story.sources.some(
          (src) =>
            src.agency.toLowerCase().includes(trimmedQuery) ||
            src.domain.toLowerCase().includes(trimmedQuery)
        );
        return inHeadline || inCategory || inAgency;
      })
    : [];

  return (
    <header className="sticky top-0 z-40 w-full bg-white dark:bg-[#1b2438] border-b border-[#c4c5d7] dark:border-[#2e3a54]">
      <div className="flex justify-between items-center gap-4 md:gap-8 w-full px-4 sm:px-6 py-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 sm:gap-6 min-w-0">
          <button
            type="button"
            onClick={onGoHome}
            className="font-display text-[18px] leading-[24px] font-bold text-[#0037b0] dark:text-[#b7c4ff] tracking-tight whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] rounded"
          >
            GlobalDesk
          </button>

          <div ref={searchContainerRef} className="relative w-52 sm:w-72 md:w-80">
            <Search
              aria-hidden="true"
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#434655] dark:text-[#b9c2d8] pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchOpen(true);
              }}
              placeholder="Cari berita, topik, atau agensi..."
              aria-label="Cari berita, topik, atau agensi"
              className="w-full pl-9 pr-8 py-1.5 bg-[#f2f3ff] dark:bg-[#232d45] border border-[#c4c5d7] dark:border-[#384666] rounded-lg text-[14px] leading-[20px] text-[#131b2e] dark:text-[#eef0ff] placeholder:text-[#434655] dark:placeholder:text-[#98a3be] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Kosongkan carian"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#434655] dark:text-[#b9c2d8] hover:text-[#131b2e] dark:hover:text-white p-0.5 rounded"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {searchOpen && trimmedQuery.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#1b2438] border border-[#c4c5d7] dark:border-[#384666] rounded-xl shadow-lg overflow-hidden z-50">
                {matchingStories.length > 0 ? (
                  <ul className="divide-y divide-[#eaedff] dark:divide-[#2e3a54] max-h-80 overflow-y-auto">
                    {matchingStories.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectStory(item.id);
                            setSearchOpen(false);
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-[#f2f3ff] dark:hover:bg-[#232d45] transition-colors space-y-1"
                        >
                          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#0037b0] dark:text-[#b7c4ff]">
                            <span>{item.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#434655] dark:text-[#98a3be] font-normal">
                              {item.timestamp}
                            </span>
                          </div>
                          <p className="text-[13px] font-semibold text-[#131b2e] dark:text-[#eef0ff] line-clamp-2">
                            {item.headline}
                          </p>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-4 text-[13px] text-[#434655] dark:text-[#b9c2d8]">
                    Tiada berita sepadan dengan &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <nav className="flex items-center gap-3 sm:gap-5 shrink-0">
          <button
            type="button"
            id="nav-bulletin"
            onClick={onOpenBulletin}
            className="text-[14px] leading-[20px] font-medium text-[#434655] dark:text-[#b9c2d8] hover:text-[#131b2e] dark:hover:text-[#eef0ff] hover:underline underline-offset-4 transition-all duration-150 whitespace-nowrap shrink-0 tabular-nums cursor-pointer px-2 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
          >
            Pilihan Buletin ({bulletinCount})
          </button>
          <button
            type="button"
            id="dark-mode-toggle"
            onClick={onToggleDark}
            aria-label={isDark ? 'Tukar ke Mod Cerah' : 'Tukar Mod Gelap'}
            title={isDark ? 'Mod Cerah' : 'Mod Gelap'}
            className="p-2 rounded-lg text-[#434655] dark:text-[#b9c2d8] hover:bg-[#f2f3ff] dark:hover:bg-[#232d45] hover:text-[#131b2e] dark:hover:text-[#eef0ff] active:scale-95 transition-all duration-150 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </nav>
      </div>
    </header>
  );
};
