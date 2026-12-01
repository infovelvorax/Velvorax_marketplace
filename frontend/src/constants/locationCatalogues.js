import { UAE_EMIRATES, getUaeCities } from './uaeLocations';
import { US_STATES, getUsCities } from './usLocations';
import { UK_NATIONS, getUkCities } from './ukLocations';
import { CANADA_PROVINCES, getCanadaCities } from './canadaLocations';
import { AUSTRALIA_STATES, getAustraliaCities } from './australiaLocations';
import { SINGAPORE_REGIONS, getSingaporeCities } from './singaporeLocations';
import { GERMANY_STATES, getGermanyCities } from './germanyLocations';

// ---------------------------------------------------------------------------
// One place that lists every country with a full location catalogue.
// TO ADD A COUNTRY: create its xxxLocations.js file, import it here and add a
// line below. (India is handled separately in indiaDistricts / indiaCities.)
// ---------------------------------------------------------------------------
export const LOCATION_CATALOGUES = [
  { countryCode: 'AE', regionNames: UAE_EMIRATES, getCities: getUaeCities },
  { countryCode: 'US', regionNames: US_STATES, getCities: getUsCities },
  { countryCode: 'GB', regionNames: UK_NATIONS, getCities: getUkCities },
  { countryCode: 'CA', regionNames: CANADA_PROVINCES, getCities: getCanadaCities },
  { countryCode: 'AU', regionNames: AUSTRALIA_STATES, getCities: getAustraliaCities },
  { countryCode: 'SG', regionNames: SINGAPORE_REGIONS, getCities: getSingaporeCities },
  { countryCode: 'DE', regionNames: GERMANY_STATES, getCities: getGermanyCities },
];
