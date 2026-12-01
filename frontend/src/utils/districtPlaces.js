import { normalizeIndianState, slugify } from '../constants/indiaDistricts';

// ---------------------------------------------------------------------------
// Sub-districts (mandals / taluks / tehsils) and villages for one district.
// Source: Local Government Directory (LGD). Data lives in
//   public/locations/<state-slug>/<district-slug>.json   ({ s: [{ n, v: [] }] })
// and is fetched only when a district is chosen, then cached.
// ---------------------------------------------------------------------------

const cache = new Map();

const fileUrl = (state, district) => {
  const canonical = normalizeIndianState(state);
  if (!canonical || !district) return null;
  const base = (import.meta.env && import.meta.env.BASE_URL) || '/';
  return `${base}locations/${slugify(canonical)}/${slugify(district)}.json`;
};

export const loadDistrictPlaces = (state, district) => {
  const url = fileUrl(state, district);
  if (!url) return Promise.resolve({ subDistricts: [], towns: [] });
  if (!cache.has(url)) {
    cache.set(
      url,
      fetch(url)
        .then(res => (res.ok ? res.json() : { s: [] }))
        .catch(() => ({ s: [] })) // missing file / offline: UI falls back to typing
        .then(json => ({
          subDistricts: (Array.isArray(json.s) ? json.s : []).map(x => ({ name: x.n, villages: x.v || [] })),
          // urban local bodies (cities / towns) placed in this district
          towns: Array.isArray(json.u) ? json.u : []
        }))
    );
  }
  return cache.get(url);
};

// Merge the hand-written city catalogue with the official urban bodies and sub-districts.
// Order: catalogue cities, then official cities / towns, then sub-districts. When names
// repeat (e.g. the town Hassan and the sub-district Hassan) they become one entry that
// also carries the villages.
export const mergeCities = (catalogueCities = [], subDistricts = [], towns = []) => {
  const out = catalogueCities.map(c => ({ ...c, localAreas: [...(c.localAreas || [])] }));
  const byName = new Map(out.map(c => [c.name.toLowerCase(), c]));
  towns.forEach(name => {
    if (!byName.has(name.toLowerCase())) {
      const entry = { name, slug: slugify(name), popular: false, localAreas: [], fromDirectory: true };
      out.push(entry);
      byName.set(name.toLowerCase(), entry);
    }
  });
  subDistricts.forEach(sd => {
    const areas = sd.villages.map(v => ({ name: v, slug: slugify(v) }));
    const found = byName.get(sd.name.toLowerCase());
    if (found) {
      const have = new Set(found.localAreas.map(a => a.name.toLowerCase()));
      found.localAreas.push(...areas.filter(a => !have.has(a.name.toLowerCase())));
    } else {
      const entry = { name: sd.name, slug: slugify(sd.name), popular: false, localAreas: areas, fromDirectory: true };
      out.push(entry);
      byName.set(sd.name.toLowerCase(), entry);
    }
  });
  return out;
};
