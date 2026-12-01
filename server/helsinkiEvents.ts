export const HELSINKI_LIBRARY_PLACE_IDS = [
  'tprek:8184',
  'tprek:8215',
  'tprek:51342',
  'tprek:8192',
  'tprek:8177',
  'tprek:8269',
  'tprek:8149',
  'tprek:8310',
  'tprek:8178',
  'tprek:8324',
  'tprek:8254',
  'tprek:8150',
  'tprek:8325',
  'tprek:45317',
  'tprek:71884',
  'tprek:8141',
  'tprek:8302',
  'tprek:8143',
  'tprek:8344',
  'tprek:8350',
  'tprek:8158',
  'tprek:8348',
  'tprek:8362',
  'tprek:8292',
  'tprek:8205',
  'tprek:8289',
  'tprek:8232',
] as const;

export const HELSINKI_TAPAHTUMAT_SEARCH_URL =
  'https://tapahtumat.hel.fi/en/search?places=tprek%3A8184%2Ctprek%3A8215%2Ctprek%3A51342%2Ctprek%3A8192%2Ctprek%3A8177%2Ctprek%3A8269%2Ctprek%3A8149%2Ctprek%3A8310%2Ctprek%3A8178%2Ctprek%3A8324%2Ctprek%3A8254%2Ctprek%3A8150%2Ctprek%3A8325%2Ctprek%3A45317%2Ctprek%3A71884%2Ctprek%3A8141%2Ctprek%3A8302%2Ctprek%3A8143%2Ctprek%3A8344%2Ctprek%3A8350%2Ctprek%3A8158%2Ctprek%3A8348%2Ctprek%3A8362%2Ctprek%3A8292%2Ctprek%3A8205%2Ctprek%3A8289%2Ctprek%3A8232';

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

interface CacheState {
  dateKey: string;
  fetchedAtMs: number;
  payload: HelsinkiEventsPayload;
}

let cachedEvents: CacheState | null = null;
let inFlightFetch: Promise<HelsinkiEventsPayload> | null = null;

export function getHelsinkiDateKey(date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Helsinki',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function stripHtml(value?: string | null): string {
  if (!value) return '';
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanLocalized(obj?: Record<string, string> | null, strip = false): LocalizedText {
  if (!obj || typeof obj !== 'object') return {};
  const result: LocalizedText = {};
  for (const key of ['fi', 'en', 'sv'] as const) {
    const raw = obj[key];
    if (typeof raw === 'string' && raw.trim()) {
      result[key] = strip ? stripHtml(raw) : raw.trim();
    }
  }
  return result;
}

function normalizeEvent(raw: any, todayDateKey: string): HelsinkiLibraryEvent | null {
  if (!raw || !raw.id) return null;

  const title = cleanLocalized(raw.name, true);
  if (!title.fi && !title.en && !title.sv) return null;

  const startTime: string = raw.start_time || '';
  const endTime: string | null = raw.end_time || null;
  if (!startTime) return null;

  const startDateKey = getHelsinkiDateKey(new Date(startTime));
  const endDateKey = endTime ? getHelsinkiDateKey(new Date(endTime)) : startDateKey;
  const isOngoingExhibition = startDateKey < todayDateKey && endDateKey >= todayDateKey;

  const locationObj = raw.location && typeof raw.location === 'object' ? raw.location : {};
  const locationId = typeof locationObj.id === 'string' ? locationObj.id : '';
  const locationName = cleanLocalized(locationObj.name, true);
  const streetAddress = cleanLocalized(locationObj.street_address, true);

  const firstImage = Array.isArray(raw.images) && raw.images.length > 0 ? raw.images[0] : null;
  const imageUrl =
    firstImage && typeof firstImage.url === 'string' && firstImage.url.startsWith('http')
      ? firstImage.url
      : null;

  const offers = Array.isArray(raw.offers) ? raw.offers : [];
  const isFree = offers.length === 0 ? true : offers.some((o: any) => Boolean(o?.is_free));

  return {
    id: String(raw.id),
    title,
    shortDescription: cleanLocalized(raw.short_description, true),
    description: cleanLocalized(raw.description, true),
    startTime,
    endTime,
    locationId,
    locationName,
    streetAddress,
    imageUrl,
    imageAlt:
      firstImage && typeof firstImage.alt_text === 'string' && firstImage.alt_text.trim()
        ? firstImage.alt_text.trim()
        : null,
    photographerName:
      firstImage &&
      typeof firstImage.photographer_name === 'string' &&
      firstImage.photographer_name.trim()
        ? firstImage.photographer_name.trim()
        : null,
    eventUrlFi: `https://tapahtumat.hel.fi/fi/events/${encodeURIComponent(String(raw.id))}`,
    eventUrlEn: `https://tapahtumat.hel.fi/en/events/${encodeURIComponent(String(raw.id))}`,
    infoUrl: cleanLocalized(raw.info_url, false),
    isFree,
    isOngoingExhibition,
  };
}

async function fetchFromLinkedEvents(dateKey: string): Promise<HelsinkiEventsPayload> {
  const endKey = addDaysToDateKey(dateKey, 21);
  const params = new URLSearchParams({
    location: HELSINKI_LIBRARY_PLACE_IDS.join(','),
    start: dateKey,
    end: endKey,
    sort: 'start_time',
    super_event_type: 'none',
    include: 'location',
    page_size: '80',
  });

  const apiUrl = `https://api.hel.fi/linkedevents/v1/event/?${params.toString()}`;
  const response = await fetch(apiUrl, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'TapiLife/1.0 (+https://tapahtumat.hel.fi)',
    },
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) {
    throw new Error(`LinkedEvents HTTP ${response.status}`);
  }

  const json: any = await response.json();
  const rawList: any[] = Array.isArray(json?.data) ? json.data : [];
  const nowMs = Date.now();

  const normalized = rawList
    .map((item) => normalizeEvent(item, dateKey))
    .filter((item): item is HelsinkiLibraryEvent => Boolean(item))
    .filter((item) => {
      // Drop events that already ended before now unless they have no endTime and started today
      if (item.endTime) {
        return new Date(item.endTime).getTime() >= nowMs - 15 * 60 * 1000;
      }
      return getHelsinkiDateKey(new Date(item.startTime)) >= dateKey;
    });

  // Sort: upcoming single-day / timed events starting today onward first (chronological),
  // followed by multi-day ongoing exhibitions
  normalized.sort((a, b) => {
    if (a.isOngoingExhibition !== b.isOngoingExhibition) {
      return a.isOngoingExhibition ? 1 : -1;
    }
    return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
  });

  return {
    dateKey,
    fetchedAt: new Date().toISOString(),
    totalCount: typeof json?.meta?.count === 'number' ? json.meta.count : normalized.length,
    sourceUrl: HELSINKI_TAPAHTUMAT_SEARCH_URL,
    events: normalized,
  };
}

export async function getDailyHelsinkiLibraryEvents(
  forceRefresh = false
): Promise<HelsinkiEventsPayload> {
  const todayKey = getHelsinkiDateKey();
  const nowMs = Date.now();

  // Serve cached daily payload if date matches today in Europe/Helsinki
  // Allow manual refresh only if last fetch was > 60s ago
  if (
    cachedEvents &&
    cachedEvents.dateKey === todayKey &&
    (!forceRefresh || nowMs - cachedEvents.fetchedAtMs < 60_000)
  ) {
    return cachedEvents.payload;
  }

  if (inFlightFetch) {
    return inFlightFetch;
  }

  inFlightFetch = fetchFromLinkedEvents(todayKey)
    .then((payload) => {
      cachedEvents = {
        dateKey: todayKey,
        fetchedAtMs: Date.now(),
        payload,
      };
      return payload;
    })
    .catch((err) => {
      if (cachedEvents) {
        return cachedEvents.payload;
      }
      throw err;
    })
    .finally(() => {
      inFlightFetch = null;
    });

  return inFlightFetch;
}
