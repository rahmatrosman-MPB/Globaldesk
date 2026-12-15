import React, {useState} from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BookmarkCheck,
  BookmarkPlus,
  Clock,
} from 'lucide-react';
import type {NewsStory} from '../data/newsStories';

interface NewsFeedViewProps {
  stories: NewsStory[];
  bulletinIds: string[];
  onToggleBulletin: (storyId: string) => void;
  onSelectStory: (storyId: string) => void;
}

export const NewsFeedView: React.FC<NewsFeedViewProps> = ({
  stories,
  bulletinIds,
  onToggleBulletin,
  onSelectStory,
}) => {
  const categories = ['Semua', ...Array.from(new Set(stories.map((s) => s.category)))];
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredStories =
    selectedCategory === 'Semua'
      ? stories
      : stories.filter((s) => s.category === selectedCategory);

  const getCategoryClasses = (tone: NewsStory['categoryTone']) => {
    if (tone === 'alert') {
      return 'bg-[#bb0112] text-white';
    }
    if (tone === 'primary') {
      return 'bg-[#0037b0] text-white';
    }
    return 'bg-[#434655] text-white';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-[28px] leading-[36px] tracking-[-0.015em] font-bold text-[#131b2e] dark:text-[#eef0ff]">
            Meja Berita &amp; Semakan Fakta
          </h1>
          <p className="text-[14px] leading-[20px] text-[#434655] dark:text-[#b9c2d8]">
            Pilih laporan berita yang telah disemak silang daripada agensi berita utama untuk suntingan skrip siaran.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#eaedff] dark:bg-[#1b2438] border border-[#c4c5d7] dark:border-[#2e3a54] rounded-lg">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#232d45] text-[#0037b0] dark:text-[#b7c4ff] shadow-sm'
                    : 'text-[#434655] dark:text-[#b9c2d8] hover:text-[#131b2e] dark:hover:text-[#eef0ff]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredStories.map((story) => {
          const isSaved = bulletinIds.includes(story.id);
          return (
            <article
              key={story.id}
              className="bg-white dark:bg-[#1b2438] border border-[#c4c5d7] dark:border-[#2e3a54] rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#747686] dark:hover:border-[#4b5b82] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wider ${getCategoryClasses(
                      story.categoryTone
                    )}`}
                  >
                    {story.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#434655] dark:text-[#b9c2d8]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{story.timestamp}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#dce1ff] dark:bg-[#263868] text-[#0037b0] dark:text-[#b7c4ff] text-[11px] font-semibold tabular-nums">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>Disahkan {story.verifiedCount} Sumber</span>
                  </span>
                </div>

                <h2 className="font-display text-[20px] leading-[28px] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
                  <button
                    type="button"
                    onClick={() => onSelectStory(story.id)}
                    className="text-left hover:text-[#0037b0] dark:hover:text-[#b7c4ff] transition-colors cursor-pointer"
                  >
                    {story.headline}
                  </button>
                </h2>

                <p className="text-[14px] leading-[21px] text-[#434655] dark:text-[#b9c2d8] line-clamp-2">
                  {story.summaryPoints[0]}
                </p>
              </div>

              <div className="pt-3 border-t border-[#eaedff] dark:border-[#2e3a54] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onToggleBulletin(story.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isSaved
                      ? 'bg-[#dce1ff] dark:bg-[#263868] text-[#0037b0] dark:text-[#b7c4ff]'
                      : 'bg-[#f2f3ff] dark:bg-[#232d45] text-[#131b2e] dark:text-[#eef0ff] hover:bg-[#eaedff] dark:hover:bg-[#2e3a54]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <BookmarkCheck className="w-4 h-4" />
                      <span>Dalam Buletin</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-4 h-4" />
                      <span>Simpan Buletin</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onSelectStory(story.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1d4ed8] hover:bg-[#0037b0] text-white text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Buka Semakan Fakta</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
