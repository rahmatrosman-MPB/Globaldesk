import React, {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Clock,
  Copy,
  ExternalLink,
  FilePenLine,
  FileText,
  Newspaper,
  RotateCcw,
} from 'lucide-react';
import type {NewsStory} from '../data/newsStories';

interface NewsDetailViewProps {
  story: NewsStory;
  isSavedInBulletin: boolean;
  onToggleBulletin: () => void;
  onBackToFeed: () => void;
  onOpenAllSources: () => void;
  editedDraft?: {dateline: string; paragraphs: string[]};
  onSaveEditedDraft: (dateline: string, paragraphs: string[]) => void;
  onResetEditedDraft: () => void;
}

export const NewsDetailView: React.FC<NewsDetailViewProps> = ({
  story,
  isSavedInBulletin,
  onToggleBulletin,
  onBackToFeed,
  onOpenAllSources,
  editedDraft,
  onSaveEditedDraft,
  onResetEditedDraft,
}) => {
  const [summaryCopied, setSummaryCopied] = useState(false);
  const [bernamaCopied, setBernamaCopied] = useState(false);
  const [isEditingBernama, setIsEditingBernama] = useState(false);

  const activeDateline = editedDraft?.dateline ?? story.bernamaDateline;
  const activeParagraphs = editedDraft?.paragraphs ?? story.bernamaParagraphs;

  const [draftDateline, setDraftDateline] = useState(activeDateline);
  const [draftBody, setDraftBody] = useState(activeParagraphs.join('\n\n'));

  const bernamaSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setDraftDateline(editedDraft?.dateline ?? story.bernamaDateline);
    setDraftBody((editedDraft?.paragraphs ?? story.bernamaParagraphs).join('\n\n'));
    setIsEditingBernama(false);
    setSummaryCopied(false);
    setBernamaCopied(false);
  }, [story.id, story.bernamaDateline, story.bernamaParagraphs, editedDraft]);

  const handleCopySummary = async () => {
    const pointsText = story.summaryPoints
      .map((point, idx) => `${idx + 1}. ${point}`)
      .join('\n');
    try {
      await navigator.clipboard?.writeText(pointsText);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setSummaryCopied(true);
    setTimeout(() => setSummaryCopied(false), 1800);
  };

  const handleCopyBernama = async () => {
    const text = `${activeDateline} ${activeParagraphs.join('\n\n')}`;
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setBernamaCopied(true);
    setTimeout(() => setBernamaCopied(false), 1800);
  };

  const handleToggleBernamaEditor = () => {
    const nextState = !isEditingBernama;
    setIsEditingBernama(nextState);
    if (nextState) {
      setTimeout(() => {
        bernamaSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 40);
    }
  };

  const handleCommitBernamaEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedParagraphs = draftBody
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    onSaveEditedDraft(
      draftDateline.trim() || story.bernamaDateline,
      cleanedParagraphs.length > 0 ? cleanedParagraphs : story.bernamaParagraphs
    );
    setIsEditingBernama(false);
  };

  const getCategoryClasses = (tone: NewsStory['categoryTone']) => {
    if (tone === 'alert') {
      return 'bg-[#bb0112] text-white';
    }
    if (tone === 'primary') {
      return 'bg-[#0037b0] text-white';
    }
    return 'bg-[#434655] text-white';
  };

  const wordCount = `${activeDateline} ${activeParagraphs.join(' ')}`
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const estSeconds = Math.max(10, Math.round((wordCount / 135) * 60));

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={onBackToFeed}
          className="inline-flex items-center gap-1.5 text-[14px] leading-[20px] font-medium text-[#434655] dark:text-[#b9c2d8] hover:text-[#0037b0] dark:hover:text-[#b7c4ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] rounded px-1 py-0.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>
      </div>

      {/* Hero News Detail & Summary Section */}
      <section className="bg-white dark:bg-[#1b2438] border border-[#c4c5d7] dark:border-[#2e3a54] rounded-xl p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-3 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded text-[11px] leading-[14px] font-semibold uppercase tracking-wider ${getCategoryClasses(
                  story.categoryTone
                )}`}
              >
                {story.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] leading-[16px] tracking-[0.02em] font-semibold text-[#434655] dark:text-[#b9c2d8]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{story.timestamp}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#dce1ff] dark:bg-[#263868] text-[#0037b0] dark:text-[#b7c4ff] text-[11px] leading-[14px] tracking-[0.04em] font-semibold tabular-nums">
                <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Disahkan {story.verifiedCount} Sumber</span>
              </span>
            </div>

            <h1 className="font-display text-[26px] sm:text-[32px] leading-[1.25] tracking-[-0.015em] font-bold text-[#131b2e] dark:text-[#eef0ff] text-balance">
              {story.headline}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              id="btn-bernama-style"
              onClick={handleToggleBernamaEditor}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-[14px] leading-[20px] font-medium active:scale-95 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] ${
                isEditingBernama
                  ? 'bg-[#dce1ff] dark:bg-[#263868] border-[#1d4ed8] text-[#0037b0] dark:text-[#b7c4ff]'
                  : 'bg-white dark:bg-[#1b2438] border-[#c4c5d7] dark:border-[#384666] text-[#131b2e] dark:text-[#eef0ff] hover:bg-[#f2f3ff] dark:hover:bg-[#232d45]'
              }`}
            >
              <FilePenLine className="w-4 h-4" aria-hidden="true" />
              <span>
                {isEditingBernama ? 'Tutup Suntingan BERNAMA' : 'Tukar ke Gaya BERNAMA'}
              </span>
            </button>

            <button
              type="button"
              id="btn-copy-summary"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1d4ed8] hover:bg-[#0037b0] text-white text-[14px] leading-[20px] font-medium active:scale-95 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
            >
              {summaryCopied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Ringkasan Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Salin Ringkasan</span>
                </>
              )}
            </button>

            <button
              type="button"
              id="btn-save-bulletin"
              onClick={onToggleBulletin}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[14px] leading-[20px] font-medium active:scale-95 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] ${
                isSavedInBulletin
                  ? 'bg-[#0037b0] text-white ring-2 ring-[#b7c4ff]/40'
                  : 'bg-[#1d4ed8] hover:bg-[#0037b0] text-white'
              }`}
            >
              {isSavedInBulletin ? (
                <>
                  <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Disimpan dalam Buletin</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
                  <span>Simpan untuk Buletin</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Summary Points Box */}
        <div className="bg-[#f2f3ff] dark:bg-[#232d45] border border-[#c4c5d7] dark:border-[#384666] rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileText
                className="w-5 h-5 text-[#0037b0] dark:text-[#b7c4ff]"
                aria-hidden="true"
              />
              <h2 className="font-display text-[18px] leading-[24px] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
                Ringkasan Poin Penting
              </h2>
            </div>
            <span className="text-[11px] leading-[14px] tracking-[0.04em] font-semibold text-[#434655] dark:text-[#b9c2d8] uppercase">
              FORMAT SKRIP SIARAN TV
            </span>
          </div>

          <ul
            id="summary-points"
            className="space-y-3 text-[16px] leading-[24px] text-[#131b2e] dark:text-[#eef0ff]"
          >
            {story.summaryPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-2.5 w-2 h-2 rounded-full bg-[#0037b0] dark:bg-[#b7c4ff] shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Draf Berita Gaya BERNAMA Section */}
      <section
        ref={bernamaSectionRef}
        className={`bg-white dark:bg-[#1b2438] border rounded-xl p-6 space-y-4 transition-colors ${
          isEditingBernama
            ? 'border-[#1d4ed8] ring-2 ring-[#1d4ed8]/20'
            : 'border-[#c4c5d7] dark:border-[#2e3a54]'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Newspaper
                className="w-5 h-5 text-[#0037b0] dark:text-[#b7c4ff]"
                aria-hidden="true"
              />
              <h2 className="font-display text-[18px] leading-[24px] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
                Draf Berita Gaya BERNAMA
              </h2>
            </div>
            <span className="text-[11px] leading-[14px] tracking-[0.04em] font-semibold text-[#434655] dark:text-[#b9c2d8] px-2.5 py-0.5 rounded bg-[#f2f3ff] dark:bg-[#232d45] border border-[#c4c5d7] dark:border-[#384666] uppercase">
              FORMAT GAYA BERNAMA
            </span>
            {editedDraft && (
              <span className="text-[11px] font-semibold text-[#0037b0] dark:text-[#b7c4ff] tabular-nums">
                Disunting · {wordCount} patah perkataan (~{estSeconds}s siaran)
              </span>
            )}
          </div>

          <button
            type="button"
            id="btn-copy-bernama"
            onClick={handleCopyBernama}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#f2f3ff] dark:bg-[#232d45] hover:bg-[#eaedff] dark:hover:bg-[#2e3a54] text-[#131b2e] dark:text-[#eef0ff] border border-[#c4c5d7] dark:border-[#384666] text-[12px] leading-[16px] tracking-[0.02em] font-semibold active:scale-95 transition-all duration-150 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            {bernamaCopied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Teks BERNAMA Disalin</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Salin Teks BERNAMA</span>
              </>
            )}
          </button>
        </div>

        {isEditingBernama ? (
          <form onSubmit={handleCommitBernamaEdit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="bernama-dateline"
                className="block text-[12px] font-semibold text-[#434655] dark:text-[#b9c2d8]"
              >
                Baris Tarikh &amp; Agensi (Dateline)
              </label>
              <input
                id="bernama-dateline"
                type="text"
                value={draftDateline}
                onChange={(e) => setDraftDateline(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-[#f2f3ff] dark:bg-[#232d45] border border-[#c4c5d7] dark:border-[#384666] text-[14px] font-semibold text-[#131b2e] dark:text-[#eef0ff] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="bernama-body"
                className="block text-[12px] font-semibold text-[#434655] dark:text-[#b9c2d8]"
              >
                Teks Berita Gaya BERNAMA (pisahkan perenggan dengan baris kosong)
              </label>
              <textarea
                id="bernama-body"
                rows={7}
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#f2f3ff] dark:bg-[#232d45] border border-[#c4c5d7] dark:border-[#384666] text-[15px] leading-[24px] text-[#131b2e] dark:text-[#eef0ff] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-[12px] text-[#434655] dark:text-[#b9c2d8] tabular-nums">
                Anggaran bacaan penyampai: ~{estSeconds} saat ({wordCount} patah perkataan)
              </span>
              <div className="flex items-center gap-2">
                {editedDraft && (
                  <button
                    type="button"
                    onClick={() => {
                      onResetEditedDraft();
                      setIsEditingBernama(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#c4c5d7] dark:border-[#384666] text-[13px] font-medium text-[#434655] dark:text-[#b9c2d8] hover:bg-[#f2f3ff] dark:hover:bg-[#232d45] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Pulihkan Asal</span>
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1d4ed8] hover:bg-[#0037b0] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Draf Suntingan</span>
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="space-y-4 text-[16px] leading-[24px] text-[#131b2e] dark:text-[#eef0ff]">
            {activeParagraphs.map((paragraph, idx) => (
              <p key={idx}>
                {idx === 0 && (
                  <strong className="font-bold">{activeDateline} </strong>
                )}
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </section>

      {/* Perbandingan Sumber Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-[20px] leading-[28px] tracking-[-0.01em] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
              Perbandingan Sumber
            </h2>
            <p className="text-[14px] leading-[20px] text-[#434655] dark:text-[#b9c2d8]">
              Semakan silang liputan terkini daripada {story.sources.length} agensi berita utama.
            </p>
          </div>

          <button
            type="button"
            id="btn-open-all"
            onClick={onOpenAllSources}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-[#1b2438] border border-[#c4c5d7] dark:border-[#384666] text-[#131b2e] dark:text-[#eef0ff] hover:bg-[#f2f3ff] dark:hover:bg-[#232d45] text-[14px] leading-[20px] font-medium active:scale-95 transition-all duration-150 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Buka Semua Sumber</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {story.sources.map((src) => (
            <article
              key={src.id}
              className="bg-white dark:bg-[#1b2438] border border-[#c4c5d7] dark:border-[#2e3a54] rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#747686] dark:hover:border-[#4b5b82] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[16px] leading-[22px] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
                    {src.agency}
                  </span>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] leading-[16px] tracking-[0.02em] font-semibold text-[#0037b0] dark:text-[#b7c4ff] hover:underline"
                  >
                    {src.domain}
                  </a>
                </div>

                <h3 className="text-[18px] leading-[24px] font-semibold text-[#131b2e] dark:text-[#eef0ff]">
                  {src.headline}
                </h3>

                <p className="text-[14px] leading-[20px] text-[#434655] dark:text-[#b9c2d8]">
                  {src.summary}
                </p>
              </div>

              <div className="pt-2 border-t border-[#c4c5d7] dark:border-[#2e3a54] flex justify-end">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f2f3ff] dark:bg-[#232d45] hover:bg-[#eaedff] dark:hover:bg-[#2e3a54] text-[#131b2e] dark:text-[#eef0ff] text-[12px] leading-[16px] tracking-[0.02em] font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Buka Pautan Asal</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
