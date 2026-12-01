import { slugify } from './indiaDistricts';

// ---------------------------------------------------------------------------
// Singapore: Region | Planning area / Town | neighbourhoods (comma separated)
//
// Singapore is a city-state, so its 5 official regions are used as the
// "state" level, planning areas / towns as the "city" level, and
// neighbourhoods / estates as the local areas.
//
// HOW TO EXTEND: just add a line. Same region + same town name = areas are
// merged into the existing town. A new name creates a new town.
// ---------------------------------------------------------------------------
const RAW = `
Central Region|Singapore|Marina Bay,Orchard Road,Chinatown,Little India,Bugis,Raffles Place,Tanjong Pagar,Clarke Quay,Boat Quay,Kampong Glam,City Hall,Dhoby Ghaut
Central Region|Bishan|Bishan Central,Sin Ming,Bishan North,Bishan East,Marymount
Central Region|Bukit Merah|Tiong Bahru,Redhill,Alexandra,Telok Blangah,Henderson,Bukit Ho Swee,Havelock
Central Region|Bukit Timah|Beauty World,Hillcrest,Sixth Avenue,Binjai,Dunearn
Central Region|Downtown Core|Raffles Place,Shenton Way,Marina Bay,Suntec City,Esplanade,Collyer Quay
Central Region|Geylang|Geylang Serai,Eunos,Aljunied,MacPherson,Sims Avenue
Central Region|Kallang|Kallang Bahru,Boon Keng,Bendemeer,Lavender,Geylang Bahru,Dakota,Whampoa
Central Region|Marine Parade|Katong,Joo Chiat,Marine Parade Central,Amber Road,East Coast Road
Central Region|Novena|Novena,Thomson,Balestier,Zhongshan Park,Whampoa
Central Region|Orchard|Orchard Road,Somerset,Emerald Hill,Cairnhill,Scotts Road
Central Region|Outram|Outram Park,Chinatown,Kreta Ayer,Tanjong Pagar,Pearl's Hill
Central Region|Queenstown|Queenstown,Commonwealth,Holland Village,Dover,Buona Vista,Tanglin Halt,Mei Chin
Central Region|River Valley|Robertson Quay,Great World,Mohamed Sultan,Clemenceau,Fort Canning
Central Region|Rochor|Bugis,Bencoolen,Little India,Jalan Besar,Kampong Glam,Selegie
Central Region|Southern Islands|Sentosa,Pulau Brani,Kusu Island,St John's Island
Central Region|Tanglin|Holland Road,Dempsey Hill,Singapore Botanic Gardens,Tanglin Road,Leedon
Central Region|Toa Payoh|Toa Payoh Central,Toa Payoh North,Toa Payoh East,Toa Payoh West,Bidadari
East Region|Bedok|Bedok Town Centre,Bedok Reservoir,Bedok North,Bedok South,Chai Chee,Kembangan,Siglap,Tanah Merah,Bayshore
East Region|Tampines|Tampines Central,Tampines East,Tampines North,Tampines West,Simei
East Region|Pasir Ris|Pasir Ris Central,Pasir Ris East,Pasir Ris West,Elias
East Region|Changi|Changi Village,Changi Airport,Loyang,Changi Point
North Region|Woodlands|Woodlands Central,Woodlands North,Woodlands South,Admiralty,Marsiling,Woodgrove
North Region|Yishun|Yishun Central,Yishun North,Yishun South,Khatib,Chong Pang,Nee Soon
North Region|Sembawang|Sembawang Central,Canberra,Sembawang Park,Sembawang Springs
North Region|Mandai|Mandai Wildlife Reserve,Mandai Estate
North-East Region|Ang Mo Kio|Ang Mo Kio Central,Cheng San,Teck Ghee,Kebun Baru,Mayflower,Yio Chu Kang
North-East Region|Hougang|Hougang Central,Hougang North,Hougang South,Kovan,Hougang East
North-East Region|Punggol|Punggol Central,Punggol Waterway,Punggol Field,Punggol East,Matilda,Sumang
North-East Region|Sengkang|Sengkang Central,Fernvale,Compassvale,Rivervale,Anchorvale,Jalan Kayu
North-East Region|Serangoon|Serangoon Central,Serangoon North,Serangoon Gardens,Lorong Chuan
North-East Region|Seletar|Seletar Aerospace Park,Seletar Hills,Seletar Airport
West Region|Jurong East|Jurong East Central,Jurong Gateway,Lakeside,Chinese Garden
West Region|Jurong West|Jurong West Central,Gek Poh,Taman Jurong
West Region|Boon Lay|Boon Lay Interchange,Jurong Point
West Region|Clementi|Clementi Central,Clementi West,Clementi North,Sunset Way,Clementi Woods
West Region|Bukit Batok|Bukit Batok Central,Bukit Batok West,Bukit Batok East,Hillview,Bukit Gombak,Guilin
West Region|Bukit Panjang|Bukit Panjang Central,Senja,Segar,Fajar,Pending,Cashew
West Region|Choa Chu Kang|Choa Chu Kang Central,Yew Tee,Teck Whye,Keat Hong,Brickland
West Region|Tuas|Tuas Link,Tuas South
`;

// Parse once: { region: [{ city, areas: [] }] }
export const SINGAPORE_CITIES = (() => {
  const out = {};
  RAW.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
    const [region, city, areas = ''] = line.split('|');
    (out[region] = out[region] || []).push({
      city,
      areas: areas.split(',').map(a => a.trim()).filter(Boolean)
    });
  });
  return out;
})();

export const SINGAPORE_REGIONS = Object.keys(SINGAPORE_CITIES);

// Towns for a region, in the shape the location UI already uses (A-Z).
export const getSingaporeCities = (region) =>
  (SINGAPORE_CITIES[region] || [])
    .map(c => ({
      name: c.city,
      slug: slugify(c.city),
      popular: false,
      localAreas: c.areas.map(a => ({ name: a, slug: slugify(a) }))
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
