import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Library,
  MapPin,
  RefreshCw,
  Search,
  BookOpen,
} from 'lucide-react';
import { Language, ThemeMode } from '../types';
import {
  HELSINKI_TAPAHTUMAT_FALLBACK_URL,
  HelsinkiEventsPayload,
  HelsinkiLibraryEvent,
  fetchHelsinkiLibraryEvents,
  formatEventScheduleSummary,
  getClientHelsinkiDateKey,
  getEventUrl,
  getLocalizedEventField,
  isEventHappeningToday,
} from '../utils/helsinkiEventsClient';
import HelsinkiEventDetailModal from './HelsinkiEventDetailModal';

interface HelsinkiLibraryEventsPageProps {
  lang: Language;
  theme?: ThemeMode;
  onNavigate: (path: string) => void;
}

function EventCardImage({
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
        className={`w-full h-44 flex flex-col items-center justify-center gap-2 px-4 text-center ${
          isDark
            ? 'bg-gradient-to-br from-sky-950/90 via-[#1a1a2e] to-slate-900 text-sky-300'
            : 'bg-gradient-to-br from-sky-50 via-blue-50 to-amber-50 text-sky-800'
        }`}
      >
        <BookOpen className="w-8 h-8 opacity-80" />
        <span className="text-xs font-mono opacity-85">{libraryName}</span>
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
      className="w-full h-44 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );
}

export default function HelsinkiLibraryEventsPage({
  lang,
  theme = 'dark',
  onNavigate,
}: HelsinkiLibraryEventsPageProps) {
  const isDark = theme === 'dark';
  const [payload, setPayload] = useState<HelsinkiEventsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week'>('all');
  const [selectedBranch, setSelectedBranch] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<HelsinkiLibraryEvent | null>(null);

  const loadData = async (forceRefresh = false) => {
    try {
      if (forceRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(false);
      const data = await fetchHelsinkiLibraryEvents(forceRefresh);
      setPayload(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData(false);
  }, []);

  const todayKey = payload?.dateKey || getClientHelsinkiDateKey();

  const weekLimitMs = useMemo(() => {
    const [y, m, d] = todayKey.split('-').map(Number);
    return Date.UTC(y, m - 1, d + 7, 23, 59, 59);
  }, [todayKey]);

  const branchOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const ev of payload?.events || []) {
      const name = getLocalizedEventField(ev.locationName, lang);
      if (ev.locationId && name && !map.has(ev.locationId)) {
        map.set(ev.locationId, name);
      }
    }
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, [payload, lang]);

  const filteredEvents = useMemo(() => {
    const list = payload?.events || [];
    const q = searchQuery.trim().toLowerCase();

    return list.filter((ev) => {
      if (dateFilter === 'today' && !isEventHappeningToday(ev, todayKey)) {
        return false;
      }
      if (dateFilter === 'week') {
        const startMs = new Date(ev.startTime).getTime();
        if (!isEventHappeningToday(ev, todayKey) && startMs > weekLimitMs) {
          return false;
        }
      }
      if (selectedBranch !== 'all' && ev.locationId !== selectedBranch) {
        return false;
      }
      if (!q) return true;

      const title = getLocalizedEventField(ev.title, lang).toLowerCase();
      const desc = getLocalizedEventField(ev.shortDescription, lang).toLowerCase();
      const loc = getLocalizedEventField(ev.locationName, lang).toLowerCase();
      return title.includes(q) || desc.includes(q) || loc.includes(q);
    });
  }, [payload, dateFilter, selectedBranch, searchQuery, todayKey, weekLimitMs, lang]);

  const t = {
    backLearning:
      lang === 'fi'
        ? 'Takaisin oppimisresursseihin'
        : lang === 'ja'
        ? '厳選学習リソースへ戻る'
        : 'Back to Curated Resources',
    backHome: lang === 'fi' ? 'Etusivu' : lang === 'ja' ? 'ホーム' : 'Home',
    kicker:
      lang === 'fi'
        ? `HELSINGIN KAUPUNGINKIRJASTO · PÄIVITETTY ${todayKey}`
        : lang === 'ja'
        ? `ヘルシンキ市立図書館公式イベント · 毎日自動更新 (${todayKey})`
        : `CITY OF HELSINKI LIBRARIES · DAILY SYNC (${todayKey})`,
    heading:
      lang === 'fi'
        ? 'Helsingin kirjastojen tapahtumat'
        : lang === 'ja'
        ? 'ヘルシンキの図書館イベント'
        : 'Helsinki Library Events',
    subtitle:
      lang === 'fi'
        ? 'Oodin, Kallion, Töölön, Rikhardinkadun ja muiden Helsingin kirjastojen ajankohtaiset tapahtumat yhdellä sivulla.'
        : lang === 'ja'
        ? 'Oodi中央図書館やカッリオ、トーロなどヘルシンキ市内27箇所の図書館で開催される読書会、ワークショップ、音楽会などを毎日更新で掲載しています。'
        : 'Live daily schedule across Oodi Central Library and 26 Helsinki neighborhood library branches from tapahtumat.hel.fi.',
    openOfficial:
      lang === 'fi'
        ? 'Avaa tapahtumat.hel.fi'
        : lang === 'ja'
        ? 'tapahtumat.hel.fi で全件を見る'
        : 'Open on tapahtumat.hel.fi',
    refresh: lang === 'fi' ? 'Päivitä' : lang === 'ja' ? '更新' : 'Refresh',
    allUpcoming: lang === 'fi' ? 'Kaikki tulevat' : lang === 'ja' ? 'すべて' : 'All Upcoming',
    today: lang === 'fi' ? 'Tänään' : lang === 'ja' ? '今日' : 'Today',
    thisWeek: lang === 'fi' ? '7 päivää' : lang === 'ja' ? '今週 (7日間)' : 'Next 7 Days',
    allBranches:
      lang === 'fi'
        ? 'Kaikki kirjastot (27)'
        : lang === 'ja'
        ? 'すべての図書館 (27館)'
        : 'All Library Branches (27)',
    searchPlaceholder:
      lang === 'fi'
        ? 'Hae tapahtumia tai kirjastoa...'
        : lang === 'ja'
        ? 'イベント名・図書館名で検索...'
        : 'Search events or library branch...',
    free: lang === 'fi' ? 'Maksuton' : lang === 'ja' ? '無料' : 'Free',
    showing:
      lang === 'fi'
        ? `${filteredEvents.length} tapahtumaa`
        : lang === 'ja'
        ? `${filteredEvents.length} 件のイベント`
        : `${filteredEvents.length} events shown`,
    empty:
      lang === 'fi'
        ? 'Ei hakuehtoja vastaavia tapahtumia.'
        : lang === 'ja'
        ? '条件に一致するイベントが見つかりませんでした。'
        : 'No matching library events found for this filter.',
  };

  return (
    <div
      className={`min-h-screen py-8 sm:py-12 px-4 sm:px-8 transition-colors ${
        isDark ? 'bg-[#0d0c14] text-[#F5F3EC]' : 'bg-[#FBF9F6] text-[#2E2E2E]'
      }`}
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Breadcrumbs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs font-mono">
            <button
              type="button"
              onClick={() => onNavigate('/learning/curated')}
              className={`inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                isDark ? 'text-sky-300 hover:text-sky-200' : 'text-sky-800 hover:text-sky-950'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.backLearning}</span>
            </button>
            <span className="text-neutral-400" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => onNavigate('/home')}
              className={`cursor-pointer transition-colors ${
                isDark ? 'text-neutral-400 hover:text-neutral-200' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {t.backHome}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => loadData(true)}
              disabled={refreshing}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-mono transition-colors cursor-pointer min-h-[40px] ${
                isDark
                  ? 'bg-[#151421] border-neutral-800 text-neutral-200 hover:bg-neutral-800'
                  : 'bg-white border-neutral-200 text-neutral-800 hover:bg-neutral-50'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{t.refresh}</span>
            </button>

            <a
              href={payload?.sourceUrl || HELSINKI_TAPAHTUMAT_FALLBACK_URL}
              target="_blank"
              rel="noreferrer noopener"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-colors min-h-[40px] ${
                isDark
                  ? 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                  : 'bg-sky-700 hover:bg-sky-800 text-white'
              }`}
            >
              <span>{t.openOfficial}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Hero Section */}
        <header className="space-y-3 max-w-3xl">
          <div
            className={`text-xs font-mono tracking-wider uppercase tabular-nums ${
              isDark ? 'text-sky-300' : 'text-sky-800'
            }`}
          >
            {t.kicker}
          </div>
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight ${
              isDark ? 'text-neutral-100' : 'text-neutral-900'
            }`}
          >
            {t.heading}
          </h1>
          <p
            className={`text-sm sm:text-base font-serif leading-relaxed ${
              isDark ? 'text-neutral-300' : 'text-neutral-600'
            }`}
          >
            {t.subtitle}
          </p>
        </header>

        {/* Filter Toolbar */}
        <div
          className={`p-4 rounded-2xl border flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between ${
            isDark ? 'bg-[#141320] border-neutral-800' : 'bg-white border-neutral-200/90 shadow-xs'
          }`}
        >
          {/* Date Filter Tabs */}
          <div
            className={`inline-flex items-center gap-1 p-1 rounded-xl border text-xs font-mono shrink-0 overflow-x-auto no-scrollbar ${
              isDark ? 'bg-[#0e0d16] border-neutral-800' : 'bg-neutral-100 border-neutral-200'
            }`}
          >
            {(
              [
                ['all', t.allUpcoming],
                ['today', t.today],
                ['week', t.thisWeek],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setDateFilter(key)}
                className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[38px] ${
                  dateFilter === key
                    ? isDark
                      ? 'bg-sky-500/20 text-sky-300 font-bold'
                      : 'bg-white text-neutral-950 font-bold shadow-xs'
                    : isDark
                    ? 'text-neutral-400 hover:text-neutral-200'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Branch Dropdown + Search */}
          <div className="flex flex-col sm:flex-row gap-3 flex-1 lg:justify-end">
            <div className="relative sm:w-64">
              <Library className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                aria-label={t.allBranches}
                className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-xs font-mono border outline-hidden cursor-pointer min-h-[42px] ${
                  isDark
                    ? 'bg-[#0e0d16] border-neutral-800 text-neutral-100 focus:border-sky-500/60'
                    : 'bg-neutral-50 border-neutral-200 text-neutral-900 focus:border-sky-600'
                }`}
              >
                <option value="all">{t.allBranches}</option>
                {branchOptions.map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`w-full pl-9 pr-8 py-2.5 rounded-xl text-xs font-mono border outline-hidden min-h-[42px] ${
                  isDark
                    ? 'bg-[#0e0d16] border-neutral-800 text-neutral-100 placeholder-neutral-500 focus:border-sky-500/60'
                    : 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:border-sky-600'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Count line */}
        {!loading && !error && (
          <div className="text-xs font-mono text-neutral-400 tabular-nums">
            {t.showing}
            {payload?.totalCount && payload.totalCount > (payload?.events.length || 0)
              ? ` · ${payload.totalCount} total in Helsinki LinkedEvents`
              : ''}
          </div>
        )}

        {/* Events Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <div
                key={idx}
                className={`h-[340px] rounded-2xl border animate-pulse ${
                  isDark ? 'bg-[#161523] border-neutral-800' : 'bg-white border-neutral-200'
                }`}
              />
            ))}
          </div>
        ) : error ? (
          <div
            className={`p-8 rounded-2xl border text-center space-y-4 ${
              isDark ? 'bg-[#151421] border-neutral-800' : 'bg-white border-neutral-200'
            }`}
          >
            <p className="font-serif text-sm sm:text-base">
              {lang === 'fi'
                ? 'Helsingin kirjastotapahtumien haku ei onnistunut juuri nyt.'
                : lang === 'ja'
                ? '現在ヘルシンキ図書館イベントを取得できませんでした。'
                : 'Unable to fetch live Helsinki library events right now.'}
            </p>
            <a
              href={HELSINKI_TAPAHTUMAT_FALLBACK_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-mono font-bold"
            >
              <span>{t.openOfficial}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div
            className={`p-10 rounded-2xl border text-center space-y-3 ${
              isDark ? 'bg-[#151421] border-neutral-800' : 'bg-white border-neutral-200'
            }`}
          >
            <p className="font-serif text-sm">{t.empty}</p>
            <button
              type="button"
              onClick={() => {
                setDateFilter('all');
                setSelectedBranch('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
            >
              {lang === 'fi' ? 'Nollaa suodattimet' : lang === 'ja' ? 'フィルターを解除' : 'Reset filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredEvents.map((event) => {
              const title = getLocalizedEventField(event.title, lang);
              const desc = getLocalizedEventField(event.shortDescription, lang);
              const libraryName =
                getLocalizedEventField(event.locationName, lang) || 'Helsinki Library';
              const schedule = formatEventScheduleSummary(event, lang, todayKey);
              const url = getEventUrl(event, lang);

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
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-200 cursor-pointer group hover:-translate-y-1 ${
                    isDark
                      ? 'bg-[#161523] border-neutral-800/90 hover:border-sky-400/50'
                      : 'bg-white border-neutral-200/90 hover:border-sky-400 shadow-xs'
                  }`}
                >
                  <div>
                    <EventCardImage
                      event={event}
                      title={title}
                      libraryName={libraryName}
                      isDark={isDark}
                    />
                    <div className="p-5 space-y-2.5">
                      <div
                        className={`flex flex-wrap items-center gap-1.5 text-xs font-mono tabular-nums ${
                          isDark ? 'text-sky-300' : 'text-sky-800'
                        }`}
                      >
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{schedule}</span>
                        {event.isFree && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{t.free}</span>
                          </>
                        )}
                      </div>

                      <h2
                        className={`font-serif text-lg font-bold leading-snug line-clamp-2 transition-colors ${
                          isDark
                            ? 'text-neutral-100 group-hover:text-sky-300'
                            : 'text-neutral-900 group-hover:text-sky-700'
                        }`}
                      >
                        {title}
                      </h2>

                      {desc && (
                        <p
                          className={`font-serif text-xs sm:text-sm leading-relaxed line-clamp-3 ${
                            isDark ? 'text-neutral-400' : 'text-neutral-600'
                          }`}
                        >
                          {desc}
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    className={`px-5 py-3.5 border-t flex items-center justify-between gap-3 text-xs font-mono ${
                      isDark
                        ? 'border-neutral-800 text-neutral-400'
                        : 'border-neutral-100 text-neutral-600'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                      <span className="truncate">{libraryName}</span>
                    </span>

                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex items-center gap-1 shrink-0 font-bold ${
                        isDark ? 'text-sky-300 hover:text-sky-200' : 'text-sky-700 hover:text-sky-900'
                      }`}
                    >
                      <span>{lang === 'fi' ? 'Sivu' : lang === 'ja' ? '公式' : 'Open'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <HelsinkiEventDetailModal
        event={selectedEvent}
        lang={lang}
        theme={theme}
        todayKey={todayKey}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
