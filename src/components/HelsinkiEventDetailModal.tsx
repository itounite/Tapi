import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, ExternalLink, X, BookOpen } from 'lucide-react';
import { Language, ThemeMode } from '../types';
import {
  HelsinkiLibraryEvent,
  formatEventScheduleSummary,
  getEventUrl,
  getLocalizedEventField,
} from '../utils/helsinkiEventsClient';

interface HelsinkiEventDetailModalProps {
  event: HelsinkiLibraryEvent | null;
  lang: Language;
  theme: ThemeMode;
  todayKey: string;
  onClose: () => void;
}

export default function HelsinkiEventDetailModal({
  event,
  lang,
  theme,
  todayKey,
  onClose,
}: HelsinkiEventDetailModalProps) {
  const isDark = theme === 'dark';
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [event?.id]);

  if (!event) return null;

  const title = getLocalizedEventField(event.title, lang);
  const shortDesc = getLocalizedEventField(event.shortDescription, lang);
  const fullDesc = getLocalizedEventField(event.description, lang);
  const libraryName = getLocalizedEventField(event.locationName, lang) || 'Helsinki Library';
  const address = getLocalizedEventField(event.streetAddress, lang);
  const schedule = formatEventScheduleSummary(event, lang, todayKey);
  const eventUrl = getEventUrl(event, lang);
  const freeLabel = event.isFree
    ? lang === 'fi'
      ? 'Maksuton'
      : lang === 'ja'
      ? '参加無料'
      : 'Free entry'
    : lang === 'fi'
    ? 'Katso hinta tapahtumasivulta'
    : lang === 'ja'
    ? '詳細は公式サイトへ'
    : 'See event page for pricing';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`relative max-w-xl w-full max-h-[90dvh] overflow-y-auto rounded-2xl border shadow-2xl transition-colors ${
          isDark
            ? 'bg-[#0D1B2E] border-sky-900/50 text-[#EFF6FF]'
            : 'bg-white border-sky-200 text-[#0F1F33]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Event Banner Image or Styled Fallback */}
        <div className="relative h-44 sm:h-56 w-full overflow-hidden rounded-t-2xl">
          {event.imageUrl && !imgFailed ? (
            <img
              src={event.imageUrl}
              alt={event.imageAlt || title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className={`w-full h-full flex flex-col items-center justify-center gap-2 ${
                isDark
                  ? 'bg-gradient-to-br from-sky-950 via-[#0D1B2E] to-blue-950 text-sky-300'
                  : 'bg-gradient-to-br from-sky-50 via-blue-50 to-sky-100 text-sky-800'
              }`}
            >
              <BookOpen className="w-9 h-9 opacity-80" />
              <span className="text-xs font-mono tracking-wide opacity-80">{libraryName}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'fi' ? 'Sulje' : lang === 'ja' ? '閉じる' : 'Close'}
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          {/* Unboxed Metadata Line */}
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono ${
              isDark ? 'text-sky-300' : 'text-sky-800'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span className="tabular-nums">{schedule}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{freeLabel}</span>
          </div>

          <h3
            className={`font-serif text-xl sm:text-2xl font-bold leading-snug ${
              isDark ? 'text-neutral-100' : 'text-neutral-900'
            }`}
          >
            {title}
          </h3>

          <div
            className={`flex items-start gap-2 text-xs font-mono ${
              isDark ? 'text-neutral-300' : 'text-neutral-600'
            }`}
          >
            <MapPin className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-sky-400' : 'text-sky-600'}`} />
            <span>
              {libraryName}
              {address ? ` — ${address}, Helsinki` : ', Helsinki'}
            </span>
          </div>

          {(fullDesc || shortDesc) && (
            <div
              className={`pt-3 border-t text-xs sm:text-sm font-serif leading-relaxed space-y-2 ${
                isDark
                  ? 'border-neutral-800 text-neutral-300'
                  : 'border-neutral-200 text-neutral-700'
              }`}
            >
              <p>{fullDesc || shortDesc}</p>
            </div>
          )}

          {event.photographerName && (
            <p className="text-[11px] font-mono text-neutral-400">
              {lang === 'fi'
                ? `Kuva: ${event.photographerName}`
                : lang === 'ja'
                ? `写真: ${event.photographerName}`
                : `Photo: ${event.photographerName}`}
            </p>
          )}

          <div
            className={`pt-4 border-t flex items-center justify-between gap-3 ${
              isDark ? 'border-neutral-800' : 'border-neutral-100'
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono transition-colors cursor-pointer border min-h-[44px] ${
                isDark
                  ? 'border-neutral-700 bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
                  : 'border-neutral-300 bg-neutral-100 hover:bg-neutral-200 text-neutral-800'
              }`}
            >
              {lang === 'fi' ? 'Sulje' : lang === 'ja' ? '閉じる' : 'Close'}
            </button>

            <a
              href={eventUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold transition-colors min-h-[44px] ${
                isDark
                  ? 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                  : 'bg-sky-700 hover:bg-sky-800 text-white'
              }`}
            >
              <span>
                {lang === 'fi'
                  ? 'Avaa tapahtumat.hel.fi'
                  : lang === 'ja'
                  ? 'tapahtumat.hel.fi で見る'
                  : 'Open on tapahtumat.hel.fi'}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
