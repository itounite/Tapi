import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  ExternalLink,
  ArrowRight,
  BookOpen,
  RefreshCw,
} from 'lucide-react';
import { Language, ThemeMode } from '../types';
import {
  HELSINKI_TAPAHTUMAT_FALLBACK_URL,
  HelsinkiEventsPayload,
  HelsinkiLibraryEvent,
  fetchHelsinkiLibraryEvents,
  formatEventScheduleSummary,
  getClientHelsinkiDateKey,
  getLocalizedEventField,
  isEventHappeningToday,
} from '../utils/helsinkiEventsClient';
import HelsinkiEventDetailModal from './HelsinkiEventDetailModal';

interface HelsinkiEventsSliderProps {
  lang: Language;
  theme?: ThemeMode;
  onNavigate: (path: string) => void;
}

function EventThumb({
  event,
  title,
  libraryName,
  isDark,
}: {
  event: HelsinkiLibraryEvent;
  title: string;
  libraryName: string;
  isDark: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!event.imageUrl || failed) {
    return (
      <div
        className={`w-full h-36 sm:h-40 flex flex-col items-center justify-center gap-2 px-4 text-center ${
          isDark
            ? 'bg-gradient-to-br from-sky-950/90 via-[#1a1a2e] to-slate-900 text-sky-300'
            : 'bg-gradient-to-br from-sky-50 via-blue-50 to-amber-50 text-sky-800'
        }`}
      >
        <BookOpen className="w-7 h-7 opacity-80" />
        <span className="text-[11px] font-mono line-clamp-1 opacity-85">{libraryName}</span>
      </div>
    );
  }

  return (
    <img
      src={event.imageUrl}
      alt={event.imageAlt || title}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full h-36 sm:h-40 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export default function HelsinkiEventsSlider({
  lang,
  theme = 'dark',
  onNavigate,
}: HelsinkiEventsSliderProps) {
  const isDark = theme === 'dark';
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [payload, setPayload] = useState<HelsinkiEventsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'today'>('all');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<HelsinkiLibraryEvent | null>(null);

  const loadEvents = async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError(false);
      const data = await fetchHelsinkiLibraryEvents(forceRefresh);
      setPayload(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents(false);

    // Check every 15 minutes whether Helsinki's local date rolled over to refresh daily automatically
    const interval = window.setInterval(() => {
      const currentKey = getClientHelsinkiDateKey();
      if (payload && payload.dateKey !== currentKey) {
        loadEvents(true);
      }
    }, 15 * 60 * 1000);

    return () => window.clearInterval(interval);
  }, [payload?.dateKey]);

  const todayKey = payload?.dateKey || getClientHelsinkiDateKey();

  const visibleEvents = useMemo(() => {
    const list = payload?.events || [];
    if (filterMode === 'today') {
      return list.filter((e) => isEventHappeningToday(e, todayKey));
    }
    return list.slice(0, 24);
  }, [payload, filterMode, todayKey]);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 8);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [visibleEvents.length, loading]);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollAmount = Math.max(container.clientWidth * 0.75, 300);
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const t = {
    kicker:
      lang === 'fi'
        ? `HELSINGIN KIRJASTOT · PÄIVITTYY PÄIVITTÄIN · ${todayKey}`
        : lang === 'ja'
        ? `ヘルシンキ市立図書館 · 毎日更新 · ${todayKey}`
        : `HELSINKI PUBLIC LIBRARIES · UPDATED DAILY · ${todayKey}`,
    title:
      lang === 'fi'
        ? 'Kirjastotapahtumat Helsingissä'
        : lang === 'ja'
        ? 'ヘルシンキの図書館イベント'
        : 'Library Events in Helsinki',
    subtitle:
      lang === 'fi'
        ? 'Päivittäin päivittyvä valikoima Oodin ja Helsingin kirjastojen tapahtumia.'
        : lang === 'ja'
        ? '中央図書館Oodiをはじめ、ヘルシンキ市内27の図書館で開催されるイベントを毎日自動更新でお届けします。'
        : 'Daily-updated programs across Oodi Central Library and 26 Helsinki neighborhood libraries.',
    allTab: lang === 'fi' ? 'Tulossa' : lang === 'ja' ? '今後の予定' : 'Upcoming',
    todayTab: lang === 'fi' ? 'Tänään' : lang === 'ja' ? '今日' : 'Today',
    allEventsPage:
      lang === 'fi'
        ? 'Kaikki kirjastotapahtumat'
        : lang === 'ja'
        ? '図書館イベント一覧ページへ'
        : 'All Library Events',
    free: lang === 'fi' ? 'Maksuton' : lang === 'ja' ? '無料' : 'Free',
    emptyToday:
      lang === 'fi'
        ? 'Ei tapahtumia valitulle päivälle. Kokeile "Tulossa"-välilehteä.'
        : lang === 'ja'
        ? '本日の残りイベントはありません。「今後の予定」をご覧ください。'
        : 'No remaining events today. Switch to Upcoming to see what is next.',
    errorTitle:
      lang === 'fi'
        ? 'Tapahtumien lataus epäonnistui tilapäisesti.'
        : lang === 'ja'
        ? 'イベント情報の読み込みに失敗しました。'
        : 'Could not load Helsinki library events right now.',
    openSource:
      lang === 'fi'
        ? 'Avaa tapahtumat.hel.fi'
        : lang === 'ja'
        ? 'tapahtumat.hel.fi を開く'
        : 'Open on tapahtumat.hel.fi',
  };

  return (
    <section
      aria-labelledby="helsinki-library-events-heading"
      className={`pt-7 pb-7 px-4 sm:px-6 rounded-3xl border transition-colors ${
        isDark
          ? 'bg-[#11131e] border-sky-900/40 shadow-[0_12px_36px_rgba(0,0,0,0.5)]'
          : 'bg-[#f8fbff] border-sky-200/80 shadow-sm'
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
        <div className="space-y-1.5 min-w-0">
          <div
            className={`text-[11px] font-mono tracking-wider uppercase tabular-nums ${
              isDark ? 'text-sky-300/90' : 'text-sky-800'
            }`}
          >
            {t.kicker}
          </div>

          <h2
            id="helsinki-library-events-heading"
            className={`text-2xl sm:text-3xl font-serif font-bold tracking-tight ${
              isDark ? 'text-neutral-100' : 'text-neutral-900'
            }`}
          >
            {t.title}
          </h2>

          <p
            className={`text-xs sm:text-sm font-serif max-w-2xl ${
              isDark ? 'text-neutral-400' : 'text-neutral-600'
            }`}
          >
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Filter Tabs, Slider Arrows & Page CTA */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div
            className={`inline-flex items-center p-1 rounded-xl border text-xs font-mono ${
              isDark ? 'bg-[#0b0d15] border-neutral-800' : 'bg-white border-neutral-200'
            }`}
          >
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                filterMode === 'all'
                  ? isDark
                    ? 'bg-sky-500/20 text-sky-300 font-bold'
                    : 'bg-sky-700 text-white font-bold'
                  : isDark
                  ? 'text-neutral-400 hover:text-neutral-200'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              {t.allTab}
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('today')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                filterMode === 'today'
                  ? isDark
                    ? 'bg-sky-500/20 text-sky-300 font-bold'
                    : 'bg-sky-700 text-white font-bold'
                  : isDark
                  ? 'text-neutral-400 hover:text-neutral-200'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              {t.todayTab}
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              aria-label="Scroll library events left"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer border ${
                canScrollLeft
                  ? isDark
                    ? 'bg-sky-950/60 hover:bg-sky-900/80 border-sky-500/40 text-sky-300 active:scale-95'
                    : 'bg-white hover:bg-sky-50 border-neutral-300 text-neutral-800 active:scale-95'
                  : 'opacity-30 cursor-not-allowed border-neutral-700 text-neutral-500'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              aria-label="Scroll library events right"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer border ${
                canScrollRight
                  ? isDark
                    ? 'bg-sky-950/60 hover:bg-sky-900/80 border-sky-500/40 text-sky-300 active:scale-95'
                    : 'bg-white hover:bg-sky-50 border-neutral-300 text-neutral-800 active:scale-95'
                  : 'opacity-30 cursor-not-allowed border-neutral-700 text-neutral-500'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/library-events')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer min-h-[40px] whitespace-nowrap ${
              isDark
                ? 'bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200'
                : 'bg-sky-700 hover:bg-sky-800 text-white'
            }`}
          >
            <span>{t.allEventsPage}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>

      {/* Horizontal Slider Content */}
      {loading ? (
        <div className="flex gap-4 overflow-hidden pb-2">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className={`w-[265px] sm:w-[295px] h-[290px] shrink-0 rounded-2xl border animate-pulse ${
                isDark ? 'bg-[#171928] border-neutral-800' : 'bg-white border-neutral-200'
              }`}
            />
          ))}
        </div>
      ) : error ? (
        <div
          className={`p-6 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
            isDark ? 'bg-[#161826] border-neutral-800' : 'bg-white border-neutral-200'
          }`}
        >
          <p className="text-xs sm:text-sm font-serif">{t.errorTitle}</p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => loadEvents(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border cursor-pointer ${
                isDark
                  ? 'border-neutral-700 hover:bg-neutral-800 text-neutral-200'
                  : 'border-neutral-300 hover:bg-neutral-100 text-neutral-800'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{lang === 'fi' ? 'Yritä uudelleen' : lang === 'ja' ? '再読み込み' : 'Retry'}</span>
            </button>
            <a
              href={HELSINKI_TAPAHTUMAT_FALLBACK_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-bold bg-sky-600 hover:bg-sky-700 text-white"
            >
              <span>{t.openSource}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ) : visibleEvents.length === 0 ? (
        <div
          className={`p-6 rounded-2xl border text-center space-y-2 ${
            isDark ? 'bg-[#161826] border-neutral-800 text-neutral-300' : 'bg-white border-neutral-200 text-neutral-700'
          }`}
        >
          <p className="text-xs sm:text-sm font-serif">{t.emptyToday}</p>
        </div>
      ) : (
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-2 px-0.5 no-scrollbar snap-x snap-mandatory touch-pan-x touch-momentum"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
        >
          {visibleEvents.map((event) => {
            const title = getLocalizedEventField(event.title, lang);
            const desc = getLocalizedEventField(event.shortDescription, lang);
            const libraryName =
              getLocalizedEventField(event.locationName, lang) || 'Helsinki Library';
            const schedule = formatEventScheduleSummary(event, lang, todayKey);

            return (
              <article
                key={event.id}
                onClick={() => setSelectedEvent(event)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedEvent(event);
                  }
                }}
                className={`w-[265px] sm:w-[295px] shrink-0 snap-start rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-200 cursor-pointer group hover:-translate-y-1 ${
                  isDark
                    ? 'bg-[#171928] border-neutral-800/90 hover:border-sky-400/50'
                    : 'bg-white border-neutral-200/90 hover:border-sky-400 shadow-xs'
                }`}
              >
                <div>
                  <EventThumb
                    event={event}
                    title={title}
                    libraryName={libraryName}
                    isDark={isDark}
                  />

                  <div className="p-4 space-y-2">
                    {/* Clean Unboxed Metadata */}
                    <div
                      className={`flex items-center gap-1.5 text-[11px] font-mono tabular-nums truncate ${
                        isDark ? 'text-sky-300' : 'text-sky-800'
                      }`}
                    >
                      <Calendar className="w-3 h-3 shrink-0" />
                      <span className="truncate">{schedule}</span>
                      {event.isFree && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="shrink-0">{t.free}</span>
                        </>
                      )}
                    </div>

                    <h3
                      className={`font-serif text-sm sm:text-base font-bold leading-snug line-clamp-2 transition-colors ${
                        isDark
                          ? 'text-neutral-100 group-hover:text-sky-300'
                          : 'text-neutral-900 group-hover:text-sky-700'
                      }`}
                    >
                      {title}
                    </h3>

                    {desc && (
                      <p
                        className={`font-serif text-xs leading-relaxed line-clamp-2 ${
                          isDark ? 'text-neutral-400' : 'text-neutral-600'
                        }`}
                      >
                        {desc}
                      </p>
                    )}
                  </div>
                </div>

                {/* Hairline Footer */}
                <div
                  className={`px-4 py-3 border-t flex items-center justify-between gap-2 text-[11px] font-mono ${
                    isDark
                      ? 'border-neutral-800 text-neutral-400'
                      : 'border-neutral-100 text-neutral-600'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <MapPin className="w-3 h-3 shrink-0 text-amber-500" />
                    <span className="truncate">{libraryName}</span>
                  </span>
                  <span className={isDark ? 'text-sky-300 shrink-0' : 'text-sky-700 shrink-0'}>
                    {lang === 'fi' ? 'Lisätiedot →' : lang === 'ja' ? '詳細 →' : 'Details →'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Event Detail Modal */}
      <HelsinkiEventDetailModal
        event={selectedEvent}
        lang={lang}
        theme={theme}
        todayKey={todayKey}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
