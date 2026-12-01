import { useEffect, useState } from 'react';
import { loadDistrictPlaces } from '../utils/districtPlaces';

// Returns { subDistricts: [{ name, villages: [] }], towns: [name], loading } for the chosen state + district.
// The list is tagged with the state/district it was loaded for and is only returned while
// that still matches the current selection, so a slow load can never show another
// district's towns.
export const useDistrictPlaces = (state, district) => {
  const key = state && district ? `${state}|${district}` : '';
  const [loaded, setLoaded] = useState({ key: '', data: { subDistricts: [], towns: [] } });

  useEffect(() => {
    let cancelled = false;
    if (!key) return undefined;
    loadDistrictPlaces(state, district).then(data => {
      if (!cancelled) setLoaded({ key, data });
    });
    return () => { cancelled = true; };
  }, [key, state, district]);

  const ready = Boolean(key) && loaded.key === key;
  return {
    subDistricts: ready ? loaded.data.subDistricts : [],
    towns: ready ? loaded.data.towns : [],
    loading: Boolean(key) && !ready
  };
};

export default useDistrictPlaces;
