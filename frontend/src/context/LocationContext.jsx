import React, { createContext, useContext, useState, useEffect } from 'react';
import { locationService } from '../services/api/location.service';
import { COUNTRY_CURRENCY_MAP, formatListingPrice } from '../utils/formatters';
import {
  INDIA_STATES_DISTRICTS,
  getDistrictsForState,
  getDistrictForCity,
  normalizeIndianState,
  slugify
} from '../constants/indiaDistricts';
import { getCitiesForState } from '../constants/indiaCities';
import { LOCATION_CATALOGUES } from '../constants/locationCatalogues';

export const DEFAULT_WORLDWIDE_LOCATIONS = [
  {
    countryName: 'India',
    countryCode: 'IN',
    currency: 'INR',
    currencySymbol: '₹',
    popular: true,
    regions: [
      {
        name: 'Karnataka',
        slug: 'karnataka',
        cities: [
          {
            name: 'Bengaluru',
            slug: 'bengaluru',
            popular: true,
            localAreas: [
              { name: 'Koramangala', slug: 'koramangala' },
              { name: 'Indiranagar', slug: 'indiranagar' },
              { name: 'Whitefield', slug: 'whitefield' },
              { name: 'HSR Layout', slug: 'hsr-layout' }
            ]
          },
          {
            name: 'Mysuru',
            slug: 'mysuru',
            popular: false,
            localAreas: [{ name: 'Gokulam', slug: 'gokulam' }]
          }
        ]
      },
      {
        name: 'Tamil Nadu',
        slug: 'tamil-nadu',
        cities: [
          {
            name: 'Chennai',
            slug: 'chennai',
            popular: true,
            localAreas: [
              { name: 'Anna Nagar', slug: 'anna-nagar' },
              { name: 'T Nagar', slug: 't-nagar' },
              { name: 'OMR', slug: 'omr' },
              { name: 'Adyar', slug: 'adyar' }
            ]
          },
          {
            name: 'Coimbatore',
            slug: 'coimbatore',
            popular: true,
            localAreas: [{ name: 'RS Puram', slug: 'rs-puram' }]
          }
        ]
      },
      {
        name: 'Maharashtra',
        slug: 'maharashtra',
        cities: [
          {
            name: 'Mumbai',
            slug: 'mumbai',
            popular: true,
            localAreas: [
              { name: 'Bandra West', slug: 'bandra-west' },
              { name: 'Andheri East', slug: 'andheri-east' },
              { name: 'Juhu', slug: 'juhu' }
            ]
          },
          {
            name: 'Pune',
            slug: 'pune',
            popular: true,
            localAreas: [
              { name: 'Koregaon Park', slug: 'koregaon-park' },
              { name: 'Kothrud', slug: 'kothrud' }
            ]
          }
        ]
      },
      {
        name: 'Telangana',
        slug: 'telangana',
        cities: [
          {
            name: 'Hyderabad',
            slug: 'hyderabad',
            popular: true,
            localAreas: [
              { name: 'Gachibowli', slug: 'gachibowli' },
              { name: 'Hitec City', slug: 'hitec-city' },
              { name: 'Jubilee Hills', slug: 'jubilee-hills' }
            ]
          }
        ]
      },
      {
        name: 'Delhi NCR',
        slug: 'delhi-ncr',
        cities: [
          {
            name: 'New Delhi',
            slug: 'new-delhi',
            popular: true,
            localAreas: [
              { name: 'Connaught Place', slug: 'connaught-place' },
              { name: 'Hauz Khas', slug: 'hauz-khas' }
            ]
          },
          {
            name: 'Gurugram',
            slug: 'gurugram',
            popular: true,
            localAreas: [{ name: 'Cyber City', slug: 'cyber-city' }]
          }
        ]
      }
    ]
  },
  {
    countryName: 'United States',
    countryCode: 'US',
    currency: 'USD',
    currencySymbol: '$',
    popular: true,
    regions: [
      {
        name: 'California',
        slug: 'california',
        cities: [
          {
            name: 'San Francisco',
            slug: 'san-francisco',
            popular: true,
            localAreas: [{ name: 'SOMA', slug: 'soma' }, { name: 'Mission', slug: 'mission' }]
          },
          {
            name: 'Los Angeles',
            slug: 'los-angeles',
            popular: true,
            localAreas: [{ name: 'Downtown', slug: 'downtown' }, { name: 'Santa Monica', slug: 'santa-monica' }]
          }
        ]
      },
      {
        name: 'New York',
        slug: 'new-york',
        cities: [
          {
            name: 'New York City',
            slug: 'new-york-city',
            popular: true,
            localAreas: [{ name: 'Manhattan', slug: 'manhattan' }, { name: 'Brooklyn', slug: 'brooklyn' }]
          }
        ]
      },
      {
        name: 'Texas',
        slug: 'texas',
        cities: [
          {
            name: 'Austin',
            slug: 'austin',
            popular: true,
            localAreas: [{ name: 'Downtown Austin', slug: 'downtown-austin' }]
          },
          {
            name: 'Houston',
            slug: 'houston',
            popular: true,
            localAreas: [{ name: 'Galleria', slug: 'galleria' }]
          }
        ]
      }
    ]
  },
  {
    countryName: 'United Arab Emirates',
    countryCode: 'AE',
    currency: 'AED',
    currencySymbol: 'AED',
    popular: true,
    regions: [
      {
        name: 'Dubai',
        slug: 'dubai',
        cities: [
          {
            name: 'Dubai',
            slug: 'dubai-city',
            popular: true,
            localAreas: [
              { name: 'Downtown Dubai', slug: 'downtown-dubai' },
              { name: 'Dubai Marina', slug: 'dubai-marina' },
              { name: 'Business Bay', slug: 'business-bay' },
              { name: 'JLT', slug: 'jlt' }
            ]
          }
        ]
      },
      {
        name: 'Abu Dhabi',
        slug: 'abu-dhabi',
        cities: [
          {
            name: 'Abu Dhabi',
            slug: 'abu-dhabi-city',
            popular: true,
            localAreas: [{ name: 'Corniche', slug: 'corniche' }]
          }
        ]
      }
    ]
  },
  {
    countryName: 'United Kingdom',
    countryCode: 'GB',
    currency: 'GBP',
    currencySymbol: '£',
    popular: true,
    regions: [
      {
        name: 'England',
        slug: 'england',
        cities: [
          {
            name: 'London',
            slug: 'london',
            popular: true,
            localAreas: [
              { name: 'Westminster', slug: 'westminster' },
              { name: 'Canary Wharf', slug: 'canary-wharf' },
              { name: 'Camden', slug: 'camden' }
            ]
          },
          {
            name: 'Manchester',
            slug: 'manchester',
            popular: true,
            localAreas: [{ name: 'City Centre', slug: 'manchester-city-centre' }]
          }
        ]
      },
      {
        name: 'Scotland',
        slug: 'scotland',
        cities: [
          {
            name: 'Edinburgh',
            slug: 'edinburgh',
            popular: true,
            localAreas: [{ name: 'Old Town', slug: 'old-town' }]
          }
        ]
      }
    ]
  },
  {
    countryName: 'Canada',
    countryCode: 'CA',
    currency: 'CAD',
    currencySymbol: 'CA$',
    popular: true,
    regions: [
      {
        name: 'Ontario',
        slug: 'ontario',
        cities: [
          {
            name: 'Toronto',
            slug: 'toronto',
            popular: true,
            localAreas: [{ name: 'Downtown Toronto', slug: 'downtown-toronto' }]
          }
        ]
      },
      {
        name: 'British Columbia',
        slug: 'british-columbia',
        cities: [
          {
            name: 'Vancouver',
            slug: 'vancouver',
            popular: true,
            localAreas: [{ name: 'Yaletown', slug: 'yaletown' }]
          }
        ]
      }
    ]
  },
  {
    countryName: 'Australia',
    countryCode: 'AU',
    currency: 'AUD',
    currencySymbol: 'A$',
    popular: true,
    regions: [
      {
        name: 'New South Wales',
        slug: 'new-south-wales',
        cities: [
          {
            name: 'Sydney',
            slug: 'sydney',
            popular: true,
            localAreas: [{ name: 'CBD', slug: 'sydney-cbd' }]
          }
        ]
      },
      {
        name: 'Victoria',
        slug: 'victoria',
        cities: [
          {
            name: 'Melbourne',
            slug: 'melbourne',
            popular: true,
            localAreas: [{ name: 'Southbank', slug: 'southbank' }]
          }
        ]
      }
    ]
  },
  {
    countryName: 'Singapore',
    countryCode: 'SG',
    currency: 'SGD',
    currencySymbol: 'S$',
    popular: true,
    regions: [
      {
        name: 'Central Region',
        slug: 'central-region',
        cities: [
          {
            name: 'Singapore',
            slug: 'singapore-city',
            popular: true,
            localAreas: [{ name: 'Marina Bay', slug: 'marina-bay' }, { name: 'Orchard', slug: 'orchard' }]
          }
        ]
      }
    ]
  },
  {
    countryName: 'Germany',
    countryCode: 'DE',
    currency: 'EUR',
    currencySymbol: '€',
    popular: true,
    regions: [
      {
        name: 'Bavaria',
        slug: 'bavaria',
        cities: [
          {
            name: 'Munich',
            slug: 'munich',
            popular: true,
            localAreas: [{ name: 'Altstadt', slug: 'altstadt' }]
          }
        ]
      },
      {
        name: 'Berlin',
        slug: 'berlin',
        cities: [
          {
            name: 'Berlin',
            slug: 'berlin-city',
            popular: true,
            localAreas: [{ name: 'Mitte', slug: 'mitte' }]
          }
        ]
      }
    ]
  }
];

// ---------------------------------------------------------------------------
// Enrich the built-in India entry: every state/UT gets its districts, and the few
// cities we ship are tagged with their district. States that had no cities yet are
// added with an empty city list (the UI falls back to free-text city entry).
// ---------------------------------------------------------------------------
// Merge the district-based city / local-area catalogue into a region's existing cities.
const mergeCatalogueCities = (stateName, existing = []) => {
  const cities = existing.map(c => ({ ...c }));
  getCitiesForState(stateName).forEach(add => {
    const found = cities.find(c => c.name.toLowerCase() === add.name.toLowerCase());
    if (found) {
      if (!found.district) found.district = add.district;
      const have = new Set((found.localAreas || []).map(a => a.name.toLowerCase()));
      found.localAreas = [
        ...(found.localAreas || []),
        ...add.localAreas.filter(a => !have.has(a.name.toLowerCase()))
      ];
    } else {
      cities.push(add);
    }
  });
  return cities;
};

const withIndiaDistricts = (locations) =>
  locations.map((country) => {
    if (country.countryName !== 'India') return country;

    const regions = (country.regions || []).map((region) => ({
      ...region,
      districts: region.districts?.length ? region.districts : getDistrictsForState(region.name, 'India'),
      cities: mergeCatalogueCities(
        region.name,
        (region.cities || []).map((city) => ({
          ...city,
          district: city.district || getDistrictForCity(city.name)
        }))
      )
    }));

    const covered = new Set(regions.map((r) => normalizeIndianState(r.name)));
    Object.keys(INDIA_STATES_DISTRICTS).forEach((stateName) => {
      if (covered.has(stateName)) return;
      regions.push({
        name: stateName,
        slug: slugify(stateName),
        districts: getDistrictsForState(stateName, 'India'),
        cities: mergeCatalogueCities(stateName, [])
      });
    });

    regions.sort((a, b) => a.name.localeCompare(b.name));
    return { ...country, regions };
  });

// Merge a full catalogue (all regions, cities, local areas) into one country's entry.
const withCatalogue = (locations, countryCode, regionNames, getCities) =>
  locations.map((country) => {
    if (country.countryCode !== countryCode) return country;

    const mergeCities = (existing = [], additions = []) => {
      const cities = existing.map((c) => ({ ...c }));
      additions.forEach((add) => {
        const found = cities.find((c) => c.name.toLowerCase() === add.name.toLowerCase());
        if (found) {
          const have = new Set((found.localAreas || []).map((a) => a.name.toLowerCase()));
          found.localAreas = [
            ...(found.localAreas || []),
            ...add.localAreas.filter((a) => !have.has(a.name.toLowerCase()))
          ];
        } else {
          cities.push(add);
        }
      });
      return cities;
    };

    const regions = (country.regions || []).map((r) => ({
      ...r,
      cities: mergeCities(r.cities, getCities(r.name))
    }));
    const covered = new Set(regions.map((r) => r.name));
    regionNames.forEach((name) => {
      if (covered.has(name)) return;
      regions.push({ name, slug: slugify(name), cities: getCities(name) });
    });
    regions.sort((a, b) => a.name.localeCompare(b.name));
    return { ...country, regions };
  });

// Applies every country listed in constants/locationCatalogues.js
const withAllCatalogues = (locations) =>
  LOCATION_CATALOGUES.reduce(
    (acc, c) => withCatalogue(acc, c.countryCode, c.regionNames, c.getCities),
    locations
  );

DEFAULT_WORLDWIDE_LOCATIONS.splice(
  0,
  DEFAULT_WORLDWIDE_LOCATIONS.length,
  ...withAllCatalogues(withIndiaDistricts(DEFAULT_WORLDWIDE_LOCATIONS))
);

// When the server answers, it REPLACES the built-in list. Merge it with the built-in
// catalogue so server countries still get India's districts and every country's full
// catalogue, and built-in countries the server does not have are kept.
const mergeWithBuiltIn = (apiLocations) => {
  const enriched = withAllCatalogues(withIndiaDistricts(apiLocations));
  const have = new Set(enriched.map((c) => c.countryCode));
  const missing = DEFAULT_WORLDWIDE_LOCATIONS.filter((c) => !have.has(c.countryCode));
  return [...enriched, ...missing];
};

export const DEFAULT_POPULAR_CITIES = [
  { cityName: 'Dubai', name: 'Dubai', city: 'Dubai', countryName: 'United Arab Emirates', country: 'United Arab Emirates', countryCode: 'AE', regionName: 'Dubai', region: 'Dubai', currency: 'AED', currencySymbol: 'AED' },
  { cityName: 'London', name: 'London', city: 'London', countryName: 'United Kingdom', country: 'United Kingdom', countryCode: 'GB', regionName: 'England', region: 'England', currency: 'GBP', currencySymbol: '£' },
  { cityName: 'New York City', name: 'New York City', city: 'New York City', countryName: 'United States', country: 'United States', countryCode: 'US', regionName: 'New York', region: 'New York', currency: 'USD', currencySymbol: '$' },
  { cityName: 'San Francisco', name: 'San Francisco', city: 'San Francisco', countryName: 'United States', country: 'United States', countryCode: 'US', regionName: 'California', region: 'California', currency: 'USD', currencySymbol: '$' },
  { cityName: 'Bengaluru', name: 'Bengaluru', city: 'Bengaluru', countryName: 'India', country: 'India', countryCode: 'IN', regionName: 'Karnataka', region: 'Karnataka', currency: 'INR', currencySymbol: '₹' },
  { cityName: 'Chennai', name: 'Chennai', city: 'Chennai', countryName: 'India', country: 'India', countryCode: 'IN', regionName: 'Tamil Nadu', region: 'Tamil Nadu', currency: 'INR', currencySymbol: '₹' },
  { cityName: 'Mumbai', name: 'Mumbai', city: 'Mumbai', countryName: 'India', country: 'India', countryCode: 'IN', regionName: 'Maharashtra', region: 'Maharashtra', currency: 'INR', currencySymbol: '₹' },
  { cityName: 'Hyderabad', name: 'Hyderabad', city: 'Hyderabad', countryName: 'India', country: 'India', countryCode: 'IN', regionName: 'Telangana', region: 'Telangana', currency: 'INR', currencySymbol: '₹' },
  { cityName: 'Toronto', name: 'Toronto', city: 'Toronto', countryName: 'Canada', country: 'Canada', countryCode: 'CA', regionName: 'Ontario', region: 'Ontario', currency: 'CAD', currencySymbol: 'CA$' },
  { cityName: 'Sydney', name: 'Sydney', city: 'Sydney', countryName: 'Australia', country: 'Australia', countryCode: 'AU', regionName: 'New South Wales', region: 'New South Wales', currency: 'AUD', currencySymbol: 'A$' },
  { cityName: 'Singapore', name: 'Singapore', city: 'Singapore', countryName: 'Singapore', country: 'Singapore', countryCode: 'SG', regionName: 'Central Region', region: 'Central Region', currency: 'SGD', currencySymbol: 'S$' },
  { cityName: 'Berlin', name: 'Berlin', city: 'Berlin', countryName: 'Germany', country: 'Germany', countryCode: 'DE', regionName: 'Berlin', region: 'Berlin', currency: 'EUR', currencySymbol: '€' }
];

const DEFAULT_LOCATION = {
  country: '',
  countryCode: '',
  region: '',
  district: '',
  city: '',
  localArea: '',
  currency: 'USD',
  currencySymbol: '$'
};

export const LocationContext = createContext({
  selectedLocation: DEFAULT_LOCATION,
  locations: DEFAULT_WORLDWIDE_LOCATIONS,
  popularCities: DEFAULT_POPULAR_CITIES,
  setLocation: () => {},
  setCountry: () => {},
  setRegion: () => {},
  setDistrict: () => {},
  setCity: () => {},
  setLocalArea: () => {},
  clearLocation: () => {},
  isLoading: false
});

export const LocationProvider = ({ children }) => {
  const [locations, setLocations] = useState(DEFAULT_WORLDWIDE_LOCATIONS);
  const [popularCities, setPopularCities] = useState(DEFAULT_POPULAR_CITIES);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedLocation, setSelectedLocation] = useState(() => {
    try {
      const saved = localStorage.getItem('velvorax_location');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading location from storage', e);
    }
    return DEFAULT_LOCATION;
  });

  useEffect(() => {
    let isMounted = true;
    const fetchLocations = async () => {
      try {
        const [locsRes, popCitiesRes] = await Promise.all([
          locationService.getLocations(),
          locationService.getPopularCities()
        ]);
        const locs = Array.isArray(locsRes) ? locsRes : (Array.isArray(locsRes?.data) ? locsRes.data : []);
        const popCities = Array.isArray(popCitiesRes) ? popCitiesRes : (Array.isArray(popCitiesRes?.data) ? popCitiesRes.data : []);
        if (isMounted) {
          if (locs.length > 0) {
            setLocations(mergeWithBuiltIn(locs));
          }
          if (popCities.length > 0) {
            setPopularCities(popCities);
          }
        }
      } catch (err) {
        // Graceful fallback to built-in worldwide catalogue
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    fetchLocations();

    return () => {
      isMounted = false;
    };
  }, []);


  const setLocation = (newLoc) => {
    setSelectedLocation(prev => {
      const updated = { ...prev, ...newLoc };
      try {
        localStorage.setItem('velvorax_location', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save location', e);
      }
      return updated;
    });
  };

  const setCountry = (countryName) => {
    const targetCountry = locations.find(
      l => l.countryName?.toLowerCase() === countryName?.toLowerCase() ||
           l.countryCode?.toUpperCase() === countryName?.toUpperCase()
    );

    const countryKey = targetCountry?.countryName || countryName || 'India';
    const countryMeta = COUNTRY_CURRENCY_MAP[countryKey] || ((countryKey || '').toLowerCase().includes('india') ? COUNTRY_CURRENCY_MAP['India'] : COUNTRY_CURRENCY_MAP['United States']);
    const currency = targetCountry?.currency || countryMeta?.currency || (countryKey === 'India' ? 'INR' : 'USD');
    const currencySymbol = targetCountry?.currencySymbol || countryMeta?.symbol || (currency === 'INR' ? '₹' : '$');

    const updated = {
      country: targetCountry ? targetCountry.countryName : (countryName || 'India'),
      countryCode: targetCountry ? targetCountry.countryCode : (currency === 'INR' ? 'IN' : 'US'),
      currency,
      currencySymbol,
      region: '',     // Reset state / province
      district: '',   // Reset district
      city: '',       // Reset city
      localArea: ''   // Reset local area
    };
    setLocation(updated);
  };

  const setRegion = (regionName) => {
    setLocation({
      region: regionName || '',
      district: '',   // Reset district (districts belong to a state)
      city: '',       // Reset city
      localArea: ''   // Reset local area
    });
  };

  const setDistrict = (districtName) => {
    setLocation({
      district: districtName || '',
      city: '',       // Reset city (cities are narrowed by district)
      localArea: ''   // Reset local area
    });
  };

  const setCity = (cityName, regionName, countryName) => {
    let targetCountry = countryName 
      ? locations.find(l => l.countryName === countryName)
      : locations.find(l => l.countryName === selectedLocation.country);

    const effectiveCountry = targetCountry?.countryName || countryName || selectedLocation.country || 'India';
    const countryMeta = COUNTRY_CURRENCY_MAP[effectiveCountry] || {};
    const currency = targetCountry?.currency || countryMeta?.currency || selectedLocation.currency || (effectiveCountry === 'India' ? 'INR' : 'USD');
    const currencySymbol = targetCountry?.currencySymbol || countryMeta?.symbol || selectedLocation.currencySymbol || (currency === 'INR' ? '₹' : '$');

    const updated = {
      country: effectiveCountry,
      countryCode: targetCountry ? targetCountry.countryCode : (selectedLocation.countryCode || (currency === 'INR' ? 'IN' : 'US')),
      currency,
      currencySymbol,
      region: regionName !== undefined ? regionName : (selectedLocation.region || ''),
      district: getDistrictForCity(cityName) || (regionName !== undefined && regionName !== selectedLocation.region ? '' : (selectedLocation.district || '')),
      city: cityName || '',
      localArea: ''   // Reset local area
    };
    setLocation(updated);
  };

  const setLocalArea = (localAreaName) => {
    setLocation({ localArea: localAreaName || '' });
  };

  const clearLocation = () => {
    const reset = {
      country: 'India',
      countryCode: 'IN',
      region: '',
      district: '',
      city: '',
      localArea: '',
      currency: 'INR',
      currencySymbol: '₹'
    };
    try {
      localStorage.removeItem('velvorax_location');
    } catch (e) {}
    setLocation(reset);
  };

  const syncWithUserLocation = (userLoc) => {
    if (!userLoc || !userLoc.country) return;
    const countryKey = userLoc.country;
    const countryMeta = COUNTRY_CURRENCY_MAP[countryKey] || ((countryKey || '').toLowerCase().includes('india') ? COUNTRY_CURRENCY_MAP['India'] : COUNTRY_CURRENCY_MAP['United States']);
    const currency = userLoc.currency || countryMeta?.currency || (countryKey === 'India' ? 'INR' : 'USD');
    const currencySymbol = userLoc.currencySymbol || countryMeta?.symbol || (currency === 'INR' ? '₹' : '$');

    const synced = {
      country: userLoc.country,
      countryCode: userLoc.countryCode || (currency === 'INR' ? 'IN' : 'US'),
      region: userLoc.state || userLoc.region || '',
      district: userLoc.district || '',
      city: userLoc.city || '',
      localArea: userLoc.localArea || '',
      currency,
      currencySymbol
    };
    setLocation(synced);
  };

  const resetOnLogout = () => {
    try {
      localStorage.removeItem('velvorax_location');
    } catch (e) {}
    setSelectedLocation(DEFAULT_LOCATION);
  };

  const formatPrice = (price, options = {}) => {
    return formatListingPrice(price, selectedLocation.currency, null, options);
  };

  return (
    <LocationContext.Provider
      value={{
        selectedLocation,
        locations,
        popularCities,
        setLocation,
        setCountry,
        setRegion,
        setDistrict,
        setCity,
        setLocalArea,
        clearLocation,
        syncWithUserLocation,
        resetOnLogout,
        formatPrice,
        currency: selectedLocation.currency || 'INR',
        currencySymbol: selectedLocation.currencySymbol || '₹',
        isLoading
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocationContext = () => useContext(LocationContext);
export const useLocation = useLocationContext;
export default LocationProvider;
