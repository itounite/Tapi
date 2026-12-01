import { Language } from '../types';

export interface LocalizedText {
  fi?: string;
  en?: string;
  sv?: string;
}

export interface HelsinkiLibraryEvent {
  id: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  startTime: string;
  endTime: string | null;
  locationId: string;
  locationName: LocalizedText;
  streetAddress: LocalizedText;
  imageUrl: string | null;
  imageAlt: string | null;
  photographerName: string | null;
  eventUrlFi: string;
  eventUrlEn: string;
  infoUrl: LocalizedText;
  isFree: boolean;
  isOngoingExhibition: boolean;
}

export interface HelsinkiEventsPayload {
  dateKey: string;
  fetchedAt: string;
  totalCount: number;
  sourceUrl: string;
  events: HelsinkiLibraryEvent[];
}

export const HELSINKI_TAPAHTUMAT_FALLBACK_URL =
  'https://tapahtumat.hel.fi/en/search?places=tprek%3A8184%2Ctprek%3A8215%2Ctprek%3A51342%2Ctprek%3A8192%2Ctprek%3A8177%2Ctprek%3A8269%2Ctprek%3A8149%2Ctprek%3A8310%2Ctprek%3A8178%2Ctprek%3A8324%2Ctprek%3A8254%2Ctprek%3A8150%2Ctprek%3A8325%2Ctprek%3A45317%2Ctprek%3A71884%2Ctprek%3A8141%2Ctprek%3A8302%2Ctprek%3A8143%2Ctprek%3A8344%2Ctprek%3A8350%2Ctprek%3A8158%2Ctprek%3A8348%2Ctprek%3A8362%2Ctprek%3A8292%2Ctprek%3A8205%2Ctprek%3A8289%2Ctprek%3A8232';

export function getClientHelsinkiDateKey(date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Helsinki',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function getLocalizedEventField(text: LocalizedText | undefined, lang: Language): string {
  if (!text) return '';
  if (lang === 'fi') {
    return text.fi || text.en || text.sv || '';
  }
  return text.en || text.fi || text.sv || '';
}

export function getEventUrl(event: HelsinkiLibraryEvent, lang: Language): string {
  if (lang === 'fi') {
    return event.infoUrl?.fi || event.eventUrlFi;
  }
  return event.infoUrl?.en || event.eventUrlEn;
}

export function formatEventTime(isoString: string, lang: Language): string {
  const locale = lang === 'fi' ? 'fi-FI' : lang === 'ja' ? 'ja-JP' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'Europe/Helsinki',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(isoString));
}

export function formatEventDateShort(isoString: string, lang: Language): string {
  const locale = lang === 'fi' ? 'fi-FI' : lang === 'ja' ? 'ja-JP' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'Europe/Helsinki',
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date(isoString));
}

export function isEventHappeningToday(
  event: HelsinkiLibraryEvent,
  todayKey = getClientHelsinkiDateKey()
): boolean {
  const startKey = getClientHelsinkiDateKey(new Date(event.startTime));
  const endKey = event.endTime ? getClientHelsinkiDateKey(new Date(event.endTime)) : startKey;
  return startKey <= todayKey && endKey >= todayKey;
}

export function formatEventScheduleSummary(
  event: HelsinkiLibraryEvent,
  lang: Language,
  todayKey = getClientHelsinkiDateKey()
): string {
  const startKey = getClientHelsinkiDateKey(new Date(event.startTime));
  const endKey = event.endTime ? getClientHelsinkiDateKey(new Date(event.endTime)) : startKey;

  if (event.isOngoingExhibition && event.endTime) {
    const untilLabel =
      lang === 'fi'
        ? `Käynnissä · ${formatEventDateShort(event.endTime, lang)} asti`
        : lang === 'ja'
        ? `開催中 · 〜${formatEventDateShort(event.endTime, lang)}`
        : `Ongoing · Until ${formatEventDateShort(event.endTime, lang)}`;
    return untilLabel;
  }

  const isToday = startKey === todayKey;
  const dateLabel = isToday
    ? lang === 'fi'
      ? 'Tänään'
      : lang === 'ja'
      ? '今日'
      : 'Today'
    : formatEventDateShort(event.startTime, lang);

  const startClock = formatEventTime(event.startTime, lang);
  const endClock =
    event.endTime && endKey === startKey ? `–${formatEventTime(event.endTime, lang)}` : '';

  return `${dateLabel} · ${startClock}${endClock}`;
}

let clientCache: { dateKey: string; payload: HelsinkiEventsPayload } | null = null;

export async function fetchHelsinkiLibraryEvents(
  forceRefresh = false
): Promise<HelsinkiEventsPayload> {
  const todayKey = getClientHelsinkiDateKey();
  if (!forceRefresh && clientCache && clientCache.dateKey === todayKey) {
    return clientCache.payload;
  }

  const endpoint = forceRefresh ? '/api/helsinki-events?refresh=1' : '/api/helsinki-events';
  const res = await fetch(endpoint);
  if (!res.ok) {
    throw new Error(`Failed to fetch Helsinki events (${res.status})`);
  }
  const payload: HelsinkiEventsPayload = await res.json();
  clientCache = {
    dateKey: payload.dateKey || todayKey,
    payload,
  };
  return payload;
}
