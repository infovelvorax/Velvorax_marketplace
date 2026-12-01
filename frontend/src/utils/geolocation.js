import { INDIA_STATES_DISTRICTS, normalizeIndianState, getDistrictsForState } from '../constants/indiaDistricts';
import { INDIA_CITIES } from '../constants/indiaCities';

// ---------------------------------------------------------------------------
// "Use my current location"
//   1. Ask the browser for GPS coordinates (needs the user's permission, and
//      HTTPS or localhost). We keep listening for a few seconds and use the
//      MOST ACCURATE reading, instead of the first rough guess.
//   2. Reverse-geocode the coordinates with OpenStreetMap Nominatim (free, no key).
//   3. Match the result to OUR state / district / city names so the dropdowns
//      receive values they actually contain.
//   4. If the reading is rough (typical for a PC without GPS) we do NOT guess
//      the neighbourhood / city, and we tell the user the result is approximate.
// ---------------------------------------------------------------------------

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/reverse';

// Accuracy thresholds (metres)
const GOOD_ENOUGH_M = 150;      // stop waiting once we get this good
const AREA_MAX_M = 1500;        // worse than this: do not trust the neighbourhood
const CITY_MAX_M = 5000;        // worse than this: do not trust the city / town / mandal
const DISTRICT_MAX_M = 25000;   // worse than this: do not trust the district either

// Lower-case, strip accents and punctuation: "Düsseldorf" -> "dusseldorf", "Köln" -> "koln"
export const normalizePlace = (s = '') =>
  String(s)
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');

// Local-language names that OpenStreetMap sometimes returns -> the English names used in our lists
const STATE_ALIASES = {
  bayern: 'Bavaria',
  hessen: 'Hesse',
  niedersachsen: 'Lower Saxony',
  nordrheinwestfalen: 'North Rhine-Westphalia',
  rheinlandpfalz: 'Rhineland-Palatinate',
  sachsen: 'Saxony',
  sachsenanhalt: 'Saxony-Anhalt',
  thuringen: 'Thuringia',
  schleswigholstein: 'Schleswig-Holstein',
  mecklenburgvorpommern: 'Mecklenburg-Vorpommern',
  badenwurttemberg: 'Baden-Württemberg',
  saarland: 'Saarland',
  freiehansestadtbremen: 'Bremen',
  freieundhansestadthamburg: 'Hamburg',
  hamburg: 'Hamburg',
  bremen: 'Bremen',
  berlin: 'Berlin',
  brandenburg: 'Brandenburg'
};

const CITY_ALIASES = {
  munchen: 'Munich',
  koln: 'Cologne',
  nurnberg: 'Nuremberg',
  hannover: 'Hanover',
  frankfurtammain: 'Frankfurt',
  fruhlingen: 'Frankfurt',
  wien: 'Vienna',
  zurich: 'Zurich'
};

// Old / alternative spellings OpenStreetMap may return -> our district names
const DISTRICT_ALIASES = {
  'bangalore urban': 'Bengaluru Urban',
  'bangalore rural': 'Bengaluru Rural',
  'bangalore': 'Bengaluru Urban',
  'bengaluru': 'Bengaluru Urban',
  'hanamkonda': 'Hanumakonda',
  'rangareddy': 'Ranga Reddy',
  'jagtial': 'Jagitial',
  'cuttack': 'Kataka',
  'balasore': 'Baleshwar',
  'angul': 'Anugola',
  'aurangabad': 'Chhatrapati Sambhajinagar',
  'osmanabad': 'Dharashiv',
  'anantapur': 'Ananthapuramu',
  'ntr': 'Ntr',
  'sas nagar': 'S.A.S Nagar',
  'mohali': 'S.A.S Nagar',
  'kamrup metropolitan': 'Kamrup Metro',
  'east singhbhum': 'East Singhbum',
  'medchal malkajgiri': 'Medchal Malkajgiri',
  'gurgaon': 'Gurugram',
  'mysore': 'Mysuru',
  'belgaum': 'Belagavi',
  'bellary': 'Ballari',
  'gulbarga': 'Kalaburagi',
  'tumkur': 'Tumakuru',
  'shimoga': 'Shivamogga',
  'allahabad': 'Prayagraj',
  'faizabad': 'Ayodhya',
  'cuddapah': 'YSR Kadapa',
  'kadapa': 'YSR Kadapa',
  'mumbai': 'Mumbai',
  'bombay': 'Mumbai',
  'trivandrum': 'Thiruvananthapuram',
  'calicut': 'Kozhikode',
  'cochin': 'Ernakulam',
  'kochi': 'Ernakulam',
  'gautam buddh nagar': 'Gautam Buddha Nagar',
  'ahmadabad': 'Ahmedabad',
  'north twenty four parganas': 'North 24 Parganas',
  'south twenty four parganas': 'South 24 Parganas'
};

// Metros whose name people use for the whole urban area, even where OpenStreetMap
// reports a neighbouring revenue district (e.g. Gachibowli is officially in Ranga Reddy).
const CITY_IS_DISTRICT = new Set(['hyderabad', 'chennai', 'kolkata']);

const clean = (s = '') =>
  String(s).toLowerCase()
    .replace(/\b(district|division|urban|rural|city|municipal corporation|mandal|tehsil|taluk|taluka)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, '')
    .trim();

const cleanKeepSuffix = (s = '') =>
  String(s).toLowerCase().replace(/\bdistrict\b/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

// Find the best match for any of `candidates` in `options`
const matchName = (candidates, options) => {
  const list = candidates.filter(Boolean);
  // 1) alias, 2) exact (ignoring case/punctuation), 3) loose containment
  for (const c of list) {
    const alias = DISTRICT_ALIASES[cleanKeepSuffix(c)] || DISTRICT_ALIASES[cleanKeepSuffix(c).replace(/ /g, '')];
    if (alias) {
      const hit = options.find(o => o === alias || cleanKeepSuffix(o).replace(/ /g, '') === cleanKeepSuffix(alias).replace(/ /g, ''));
      if (hit) return hit;
    }
  }
  for (const c of list) {
    const key = cleanKeepSuffix(c).replace(/ /g, '');
    const hit = options.find(o => cleanKeepSuffix(o).replace(/ /g, '') === key);
    if (hit) return hit;
  }
  for (const c of list) {
    const key = clean(c);
    if (!key) continue;
    const hit = options.find(o => {
      const ok = clean(o);
      return ok && (ok === key || ok.includes(key) || key.includes(ok));
    });
    if (hit) return hit;
  }
  return '';
};

export class GeoError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

// Listens for position updates and returns the most accurate one it sees.
export const getBrowserPosition = (options = {}) =>
  new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      return reject(new GeoError('unsupported', 'Your browser does not support location detection.'));
    }

    const maxWaitMs = options.maxWaitMs || 10000;
    let best = null;
    let finished = false;
    let watchId = null;
    let timer = null;

    const finish = (fn) => {
      if (finished) return;
      finished = true;
      if (watchId !== null) navigator.geolocation.clearWatch(watchId);
      if (timer) clearTimeout(timer);
      fn();
    };

    const toResult = (pos) => ({
      latitude: pos.coords.latitude,
      longitude: pos.coords.longitude,
      accuracy: pos.coords.accuracy
    });

    watchId = navigator.geolocation.watchPosition(
      (pos) => {
        if (!best || pos.coords.accuracy < best.coords.accuracy) best = pos;
        if (best.coords.accuracy <= GOOD_ENOUGH_M) finish(() => resolve(toResult(best)));
      },
      (err) => {
        if (best) return finish(() => resolve(toResult(best)));
        if (err.code === 1) return finish(() => reject(new GeoError('denied', 'Location permission was denied. Allow it in your browser settings and try again.')));
        if (err.code === 3) return finish(() => reject(new GeoError('timeout', 'Finding your location took too long. Please try again.')));
        return finish(() => reject(new GeoError('unavailable', 'Your location could not be determined.')));
      },
      { enableHighAccuracy: true, timeout: maxWaitMs + 5000, maximumAge: 0 }
    );

    timer = setTimeout(() => {
      if (best) finish(() => resolve(toResult(best)));
      else finish(() => reject(new GeoError('timeout', 'Finding your location took too long. Please try again.')));
    }, maxWaitMs);
  });

export const reverseGeocode = async (latitude, longitude) => {
  const url = `${NOMINATIM_URL}?format=jsonv2&addressdetails=1&zoom=16&accept-language=en&lat=${latitude}&lon=${longitude}`;
  let res;
  try {
    res = await fetch(url, { headers: { Accept: 'application/json' } });
  } catch {
    throw new GeoError('network', 'Could not reach the location service. Check your internet connection.');
  }
  if (!res.ok) throw new GeoError('network', 'The location service is unavailable right now. Please try again.');
  const data = await res.json();
  if (!data || !data.address) throw new GeoError('unavailable', 'No address was found for your location.');
  return data.address;
};

// Turn an OpenStreetMap address into our { country, state, district, city, localArea }
export const mapAddressToLocation = (addr) => {
  const country = addr.country || '';
  const result = { country, countryCode: (addr.country_code || (country.toLowerCase() === 'india' ? 'IN' : '')).toUpperCase(), state: '', district: '', city: '', localArea: '' };

  const rawCity = addr.city || addr.town || addr.municipality || addr.village || addr.hamlet || '';
  const rawArea = addr.suburb || addr.neighbourhood || addr.city_district || addr.quarter || '';

  if (country.toLowerCase() !== 'india') {
    // Other countries: use English names from our lists where we know the alias
    const rawState = addr.state || addr.region || '';
    result.state = STATE_ALIASES[normalizePlace(rawState)] || rawState;
    result.district = addr.state_district || addr.county || '';
    result.city = CITY_ALIASES[normalizePlace(rawCity)] || rawCity;
    result.localArea = rawArea;
    return result;
  }

  // In India, OpenStreetMap often returns an administrative unit ("Hasanparthy mandal",
  // "... tehsil") where we want a town or village. Use it to find the district, but never
  // show it as the city.
  const isAdminUnit = /\b(mandal|mandalam|tehsil|taluk|taluka|block)\b/i.test(rawCity);
  const townName = isAdminUnit ? (addr.village || addr.hamlet || '') : rawCity;

  // State
  const stateNames = Object.keys(INDIA_STATES_DISTRICTS);
  result.state = normalizeIndianState(addr.state || '') || matchName([addr.state], stateNames);
  // A union territory such as Delhi can come back without a "state"
  if (!result.state && addr.city) result.state = normalizeIndianState(addr.city);

  // District: try the OSM district fields, then fall back to the city name (e.g. Hyderabad)
  const districts = getDistrictsForState(result.state, 'India').map(d => d.name);
  result.district = matchName([addr.state_district, addr.county, rawCity, addr.city_district], districts);

  // City: if it is a city in our catalogue, the catalogue decides the district too
  // (so the City dropdown is guaranteed to contain it).
  const stateCities = INDIA_CITIES[result.state] || [];
  const knownCity = matchName([townName], stateCities.map(c => c.city));
  const cityEntry = stateCities.find(c => c.city === knownCity);
  result.city = cityEntry ? cityEntry.city : townName;
  // Only when the city IS its own district (Hyderabad, Chennai, Kolkata...) does the
  // catalogue override OpenStreetMap; otherwise OSM's district is more accurate
  // (e.g. Andheri is in Mumbai Suburban, not Mumbai City).
  if (cityEntry && (!result.district || CITY_IS_DISTRICT.has(cityEntry.city.toLowerCase()))) {
    result.district = cityEntry.district;
  }

  // Local area: prefer a catalogue neighbourhood when it exists
  const knownArea = cityEntry ? matchName([rawArea, addr.neighbourhood, addr.suburb], cityEntry.areas) : '';
  result.localArea = knownArea || rawArea;

  return result;
};

// One call that does everything: permission -> GPS -> address -> our names.
// A rough reading (PC without GPS) is flagged as `approximate` and we leave out the
// parts we cannot trust, so the user is never silently given a wrong neighbourhood.
export const detectCurrentLocation = async () => {
  const { latitude, longitude, accuracy } = await getBrowserPosition();
  const address = await reverseGeocode(latitude, longitude);
  const mapped = mapAddressToLocation(address);

  const approximate = accuracy > AREA_MAX_M;
  if (accuracy > AREA_MAX_M) mapped.localArea = '';
  if (accuracy > CITY_MAX_M) mapped.city = '';
  if (accuracy > DISTRICT_MAX_M) mapped.district = '';
  return { ...mapped, latitude, longitude, accuracy, approximate };
};
