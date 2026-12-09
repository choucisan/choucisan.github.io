import { computed, ref } from 'vue';

const SUPABASE_URL = 'https://owdsphmfgxptpinffufn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im93ZHNwaG1mZ3hwdHBpbmZmdWZuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3MjI5NjYsImV4cCI6MjA5NDI5ODk2Nn0.TXYVtvjdYrMYluKOiWJTbY9j0KhecOGiTfzfed8kx6A';
const endpoint = `${SUPABASE_URL}/rest/v1/rpc`;
const headers = {
  'Content-Type': 'application/json',
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`
};

const PAGE_SIZE = 1000;
const MAX_PAGES = 20;

export const locations = ref([]);
export const summary = ref('Visitor map is loading.');
export const isDetailsOpen = ref(false);
export const activeLocationKey = ref('');

let loadPromise;

export const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value || 0);

const toTitleCase = (value) => String(value ?? '')
  .trim()
  .replace(/\s+/g, ' ')
  .replace(/\b\w/g, (letter) => letter.toUpperCase());

const COUNTRY_NAME_MAP = {
  CN: 'China',
  SG: 'Singapore',
  US: 'United States',
  JP: 'Japan',
  KR: 'South Korea',
  GB: 'United Kingdom',
  HK: 'Hong Kong',
  TW: 'Taiwan',
  MO: 'Macao',
  RU: 'Russia',
  VN: 'Vietnam',
  NL: 'Netherlands',
  CZ: 'Czechia'
};

const KR_METRO_CITIES = new Set(['seoul', 'incheon', 'busan', 'daegu', 'daejeon', 'gwangju', 'ulsan']);

const normalizeCountryName = (countryCode, countryName) => {
  const code = String(countryCode ?? '').trim().toUpperCase();
  const country = String(countryName ?? '').trim();
  return COUNTRY_NAME_MAP[code] || country || '';
};

const normalizeChineseCity = (region, city) => {
  const regionKey = String(region ?? '').trim().toLowerCase();
  const cityKey = String(city ?? '').trim().toLowerCase();
  const combined = `${regionKey} ${cityKey}`;

  const municipalityMap = [
    ['Beijing', ['beijing', 'xicheng', 'chaowai', 'dongcheng', 'chaoyang', 'haidian', 'fengtai', 'shijingshan', 'tongzhou']],
    ['Shanghai', ['shanghai', 'pudong', 'huangpu', 'xuhui', 'changning', 'jingan', 'minhang', 'baoshan']],
    ['Tianjin', ['tianjin', 'heping', 'nankai', 'hexi', 'binhai']],
    ['Chongqing', ['chongqing', 'yuzhong', 'jiangbei', 'yubei', 'shapingba']]
  ];

  for (const [name, aliases] of municipalityMap) {
    if (aliases.some((alias) => combined.includes(alias))) return name;
  }

  const directMap = [
    ['Shenzhen', ['shenzhen', 'shenzhen shi']],
    ['Guangzhou', ['guangzhou', 'guangzhou shi']],
    ['Hangzhou', ['hangzhou', 'hangzhou shi']],
    ['Nanjing', ['nanjing', 'nanjing shi']],
    ['Suzhou', ['suzhou', 'suzhou shi']],
    ['Chengdu', ['chengdu', 'chengdu shi']],
    ['Wuhan', ['wuhan', 'wuhan shi']],
    ['Xi’an', ["xi'an", 'xian', 'xian shi']],
    ['Changsha', ['changsha', 'changsha shi']],
    ['Zhengzhou', ['zhengzhou', 'zhengzhou shi']],
    ['Qingdao', ['qingdao', 'qingdao shi']],
    ['Xiamen', ['xiamen', 'xiamen shi']]
  ];

  for (const [name, aliases] of directMap) {
    if (aliases.some((alias) => combined.includes(alias))) return name;
  }

  return toTitleCase(String(city || region || '').replace(/\s+(shi|sheng|province)$/i, ''));
};

const normalizeLocation = (item) => {
  const countryCode = String(item.country_code ?? '').trim().toUpperCase();
  const countryName = normalizeCountryName(countryCode, item.country_name);
  const rawRegion = String(item.region ?? '').trim();
  const rawCity = String(item.city ?? '').trim();

  let city;
  let region;

  if (countryCode === 'SG' || countryCode === 'HK' || countryCode === 'MO') {
    city = countryName;
    region = countryName;
  } else if (countryCode === 'CN') {
    city = normalizeChineseCity(rawRegion, rawCity);
    region = city || toTitleCase(rawRegion.replace(/\s+(sheng|province|shi|municipality|autonomous region)$/i, ''));
  } else if (countryCode === 'TW' && rawCity.toLowerCase() === 'taipei') {
    city = 'Taipei';
    region = 'Taipei';
  } else if (countryCode === 'KR') {
    const candidate = (rawCity || rawRegion).toLowerCase();
    city = toTitleCase(rawCity || rawRegion);
    region = KR_METRO_CITIES.has(candidate)
      ? toTitleCase(candidate)
      : toTitleCase(rawRegion.replace(/(-do|\s+(province|special self-governing province|metropolitan city))$/i, '') || city);
  } else {
    city = toTitleCase(String(rawCity || rawRegion || '').replace(/\s+shi$/i, ''));
    region = toTitleCase(rawRegion || city);
  }

  return {
    ...item,
    country_code: countryCode,
    country_name: countryName,
    region,
    city
  };
};

const rpc = async (name, body) => {
  if (window.OneThreeSupabase?.callRpc) {
    return window.OneThreeSupabase.callRpc(name, body);
  }

  const response = await fetch(`${endpoint}/${name}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body ?? {})
  });
  if (!response.ok) {
    throw new Error(`${name} failed: ${response.status} ${await response.text()}`);
  }
  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
};

const fetchAllVisitorLocations = async () => {
  const rows = [];

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const offset = page * PAGE_SIZE;
    let batch;

    try {
      batch = await rpc('get_visitor_locations', { p_limit: PAGE_SIZE, p_offset: offset });
    } catch (error) {
      if (page === 0) {
        const legacy = await rpc('get_visitor_locations', { p_limit: 500 });
        return Array.isArray(legacy) ? legacy : [];
      }
      throw error;
    }

    if (!Array.isArray(batch) || batch.length === 0) break;
    rows.push(...batch);
    if (batch.length < PAGE_SIZE) break;
  }

  return rows;
};

export const normalizedLocations = computed(() => {
  const valid = locations.value
    .filter((item) => Number.isFinite(Number(item.latitude)) && Number.isFinite(Number(item.longitude)));

  const merged = new Map();

  for (const rawItem of valid) {
    const item = normalizeLocation(rawItem);
    const visitors = Number(item.visitors || 0);
    const visits = Number(item.visits || 0);
    const lat = Number(item.latitude);
    const lng = Number(item.longitude);
    const weight = Math.max(visitors, 1);

    const mergeKey = item.country_code === 'CN' || item.country_code === 'SG' || item.country_code === 'HK' || item.country_code === 'MO' || !item.city
      ? `${item.country_code || 'xx'}||${item.city.toLowerCase()}`
      : `${item.country_code || 'xx'}|${item.region.toLowerCase()}|${item.city.toLowerCase()}`;

    const existing = merged.get(mergeKey);
    if (!existing) {
      merged.set(mergeKey, {
        ...item,
        visitors,
        visits,
        weightedLat: lat * weight,
        weightedLng: lng * weight,
        weight
      });
    } else {
      existing.visitors += visitors;
      existing.visits += visits;
      existing.weightedLat += lat * weight;
      existing.weightedLng += lng * weight;
      existing.weight += weight;
      if (!existing.country_name && item.country_name) existing.country_name = item.country_name;
      if (!existing.region && item.region) existing.region = item.region;
      if (item.last_seen_at && (!existing.last_seen_at || item.last_seen_at > existing.last_seen_at)) {
        existing.last_seen_at = item.last_seen_at;
      }
    }
  }

  const cityNameCounts = new Map();
  for (const item of merged.values()) {
    if (!item.city) continue;
    const key = `${item.country_code || 'xx'}|${item.city.toLowerCase()}`;
    cityNameCounts.set(key, (cityNameCounts.get(key) || 0) + 1);
  }

  return Array.from(merged.values())
    .sort((a, b) => (
      (b.visitors - a.visitors)
      || (b.visits - a.visits)
      || String(b.last_seen_at || '').localeCompare(String(a.last_seen_at || ''))
    ))
    .map((item, index) => {
      const duplicateCityInCountry = item.city
        && (cityNameCounts.get(`${item.country_code || 'xx'}|${item.city.toLowerCase()}`) || 0) > 1
        && item.region
        && item.region.toLowerCase() !== item.city.toLowerCase();

      const placeParts = duplicateCityInCountry
        ? [item.city, item.region, item.country_name]
        : item.city && item.country_name && item.city.toLowerCase() === item.country_name.toLowerCase()
          ? [item.city]
          : [item.city, item.country_name];
      const place = placeParts.filter(Boolean).join(', ') || 'Unknown location';
      const keySlug = [item.country_code || 'xx', item.region || 'none', item.city || index]
        .join('-')
        .toLowerCase();

      return {
        country_code: item.country_code,
        country_name: item.country_name,
        region: item.region,
        city: item.city,
        last_seen_at: item.last_seen_at,
        visits: item.visits,
        key: keySlug,
        label: [item.city, item.region, item.country_name].filter(Boolean).join(', ') || 'Unknown location',
        place,
        visitors: item.visitors,
        lat: item.weightedLat / item.weight,
        lng: item.weightedLng / item.weight,
        radius: 3.2
      };
    });
});

const refreshSummary = () => {
  const items = normalizedLocations.value;
  const totalVisitors = items.reduce((sum, item) => sum + Number(item.visitors || 0), 0);
  summary.value = items.length
    ? `${formatNumber(totalVisitors)} visitors · ${formatNumber(items.length)} cities`
    : 'Collecting city-level visitor signals.';
};

export const setActiveLocation = (key) => {
  activeLocationKey.value = key ?? '';
};

export const ensureVisitorMapLoaded = async () => {
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    try {
      await window.OneThreeSupabase?.recordVisitorLocation?.();
    } catch (error) {
      console.warn('[OneThree] Visitor location recording failed:', error);
    }

    try {
      const data = await fetchAllVisitorLocations();
      locations.value = Array.isArray(data) ? data : [];
      refreshSummary();
    } catch (error) {
      console.warn('[OneThree] Visitor map failed:', error);
      summary.value = 'Visitor map is unavailable.';
    }
  })();

  return loadPromise;
};
