import {useEffect, useState} from 'react';
import {BulletinDrawer} from './components/BulletinDrawer';
import {Header} from './components/Header';
import {NewsDetailView} from './components/NewsDetailView';
import {NewsFeedView} from './components/NewsFeedView';
import {SourceComparisonModal} from './components/SourceComparisonModal';
import {INITIAL_BULLETIN_IDS, NEWS_STORIES} from './data/newsStories';

const STORAGE_BULLETIN_KEY = 'globaldesk_bulletin_ids';
const STORAGE_DARK_KEY = 'globaldesk_dark_mode';

export default function App() {
  const [viewMode, setViewMode] = useState<'detail' | 'feed'>('detail');
  const [activeStoryId, setActiveStoryId] = useState<string>(NEWS_STORIES[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [isBulletinOpen, setIsBulletinOpen] = useState(false);
  const [isAllSourcesOpen, setIsAllSourcesOpen] = useState(false);

  const [bulletinIds, setBulletinIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_BULLETIN_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_BULLETIN_IDS;
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_DARK_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [editedDrafts, setEditedDrafts] = useState<
    Record<string, {dateline: string; paragraphs: string[]}>
  >({});

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_DARK_KEY, String(isDark));
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BULLETIN_KEY, JSON.stringify(bulletinIds));
    } catch {
      // ignore storage errors
    }
  }, [bulletinIds]);

  const activeStory =
    NEWS_STORIES.find((story) => story.id === activeStoryId) ?? NEWS_STORIES[0];

  const savedStories = bulletinIds
    .map((id) => {
      const story = NEWS_STORIES.find((s) => s.id === id);
      if (!story) {
        return null;
      }
      const customDraft = editedDrafts[id];
      return customDraft
        ? {
            ...story,
            bernamaDateline: customDraft.dateline,
            bernamaParagraphs: customDraft.paragraphs,
          }
        : story;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const handleToggleBulletin = (storyId: string) => {
    setBulletinIds((prev) =>
      prev.includes(storyId)
        ? prev.filter((id) => id !== storyId)
        : [...prev, storyId]
    );
  };

  const handleMoveBulletinStory = (storyId: string, direction: 'up' | 'down') => {
    setBulletinIds((prev) => {
      const idx = prev.indexOf(storyId);
      if (idx === -1) {
        return prev;
      }
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.length) {
        return prev;
      }
      const next = [...prev];
      [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
      return next;
    });
  };

  const handleSelectStory = (storyId: string) => {
    setActiveStoryId(storyId);
    setViewMode('detail');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] dark:bg-[#131b2e] dark:text-[#eef0ff]">
      <Header
        stories={NEWS_STORIES}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectStory={handleSelectStory}
        onGoHome={() => setViewMode('feed')}
        bulletinCount={savedStories.length}
        onOpenBulletin={() => setIsBulletinOpen(true)}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {viewMode === 'detail' ? (
          <NewsDetailView
            story={activeStory}
            isSavedInBulletin={bulletinIds.includes(activeStory.id)}
            onToggleBulletin={() => handleToggleBulletin(activeStory.id)}
            onBackToFeed={() => setViewMode('feed')}
            onOpenAllSources={() => setIsAllSourcesOpen(true)}
            editedDraft={editedDrafts[activeStory.id]}
            onSaveEditedDraft={(dateline, paragraphs) =>
              setEditedDrafts((prev) => ({
                ...prev,
                [activeStory.id]: {dateline, paragraphs},
              }))
            }
            onResetEditedDraft={() =>
              setEditedDrafts((prev) => {
                const next = {...prev};
                delete next[activeStory.id];
                return next;
              })
            }
          />
        ) : (
          <NewsFeedView
            stories={NEWS_STORIES}
            bulletinIds={bulletinIds}
            onToggleBulletin={handleToggleBulletin}
            onSelectStory={handleSelectStory}
          />
        )}
      </main>

      <BulletinDrawer
        isOpen={isBulletinOpen}
        onClose={() => setIsBulletinOpen(false)}
        savedStories={savedStories}
        activeStoryId={activeStory.id}
        onSelectStory={handleSelectStory}
        onRemoveStory={(storyId) =>
          setBulletinIds((prev) => prev.filter((id) => id !== storyId))
        }
        onMoveStory={handleMoveBulletinStory}
      />

      <SourceComparisonModal
        isOpen={isAllSourcesOpen}
        onClose={() => setIsAllSourcesOpen(false)}
        story={activeStory}
      />
    </div>
  );
}
