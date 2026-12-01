import { slugify } from './indiaDistricts';

// ---------------------------------------------------------------------------
// United Arab Emirates: Emirate | City / Town | local areas (comma separated)
//
// HOW TO EXTEND: just add a line. Same emirate + same city name = areas are
// merged into the existing city. A new city name creates a new city.
// ---------------------------------------------------------------------------
const RAW = `
Abu Dhabi|Abu Dhabi|Corniche,Al Reem Island,Yas Island,Saadiyat Island,Al Maryah Island,Khalidiyah,Al Bateen,Al Raha,Al Reef,Khalifa City,Masdar City,Mohammed Bin Zayed City,Shakhbout City,Mussafah,Al Zahiyah,Tourist Club Area,Electra Street,Hamdan Street,Al Nahyan,Al Mushrif,Al Karamah,Al Muroor,Baniyas,Al Shamkha,Al Falah,Hydra Village
Abu Dhabi|Al Ain|Al Jimi,Al Khabisi,Al Mutawaa,Zakher,Al Hili,Al Towayya,Al Mutarad,Al Markhaniya,Al Foah,Al Nyadat,Al Sarouj,Al Maqam,Al Dhahir,Ni'mah,Neima
Abu Dhabi|Madinat Zayed|Town Centre,Industrial Area,Souq Area
Abu Dhabi|Ruwais|Ruwais Housing Complex,Ruwais Industrial City,Ruwais Port Area,Town Centre
Abu Dhabi|Liwa Oasis|Liwa Town Centre,Tal Moreeb,Qasr Al Sarab,Mezairaa,Hameem
Abu Dhabi|Ghayathi|Town Centre,Industrial Area
Abu Dhabi|Al Sila|Town Centre,Port Area
Abu Dhabi|Mirfa|Mirfa Town Centre,Mirfa Port,Mirfa Beach
Abu Dhabi|Delma Island|Delma Town,Delma Port
Dubai|Dubai|Downtown Dubai,Dubai Marina,Business Bay,JLT,JBR,Palm Jumeirah,Deira,Bur Dubai,Al Barsha,Jumeirah,Umm Suqeim,Al Satwa,Al Karama,Oud Metha,Al Garhoud,Al Nahda,Al Qusais,Al Quoz,Mirdif,Dubai Silicon Oasis,Dubai Sports City,Motor City,Arabian Ranches,Dubai Hills Estate,Jumeirah Village Circle,Jumeirah Village Triangle,Jebel Ali,International City,Discovery Gardens,Dubai Creek Harbour,Dubai Investments Park,Al Furjan,Town Square,Damac Hills,Dubai Festival City,Dubai Production City,Dubai Internet City,Dubai Media City,Meydan,Dubai South,Dubai Land,Emirates Hills,The Greens,The Springs,Tecom,Al Warqa,Nad Al Sheba,Academic City,Barsha Heights,Healthcare City,DIFC,Port Rashid,Dubai Harbour,Bluewaters Island
Dubai|Hatta|Hatta Dam,Hatta Heritage Village,Hatta Wadi Hub,Hatta Hill Park,Hatta Town Centre
Dubai|Jebel Ali|Jebel Ali Village,Jebel Ali Free Zone,Jebel Ali Port,Jebel Ali Industrial Area,The Gardens
Dubai|Al Awir|Al Awir First,Al Awir Second,Al Awir Fruit and Vegetable Market
Sharjah|Sharjah|Al Majaz,Al Khan,Al Nahda,Al Taawun,Muwaileh,Al Qasimia,Rolla,Al Mamzar,Aljada,University City,Industrial Area,Al Zahia,Maysaloon,Abu Shagara,Al Nouf,Tilal City,Al Qasba,Al Gharb,Al Fisht,Al Yarmook,Al Rahmaniya,Sharjah Waterfront City,Al Suyoh,Halwan,Al Heerah
Sharjah|Khor Fakkan|Khor Fakkan Corniche,Khor Fakkan Port,Shark Island,Al Rafisah Dam
Sharjah|Khor Kalba|Khor Kalba Mangroves,Khor Kalba Beach,Town Centre
Sharjah|Kalba|Kalba Corniche,Kalba Souq,Kalba Port
Sharjah|Dibba Al Hisn|Dibba Corniche,Dibba Port,Dibba Beach
Sharjah|Al Dhaid|Al Dhaid Fort,Town Centre,Industrial Area
Sharjah|Al Hamriyah|Hamriyah Free Zone,Al Hamriyah Port,Hamriyah Beach
Sharjah|Mleiha|Mleiha Archaeological Centre,Fossil Rock,Mleiha Desert
Sharjah|Al Madam|Al Madam Town,Madam Ghost Village,Al Madam Farms
Sharjah|Wasit|Wasit Wetland Centre,Wasit Suburb
Ajman|Ajman|Al Nuaimiya,Al Rashidiya,Al Rawda,Al Jurf,Emirates City,Al Mowaihat,Al Hamidiya,Ajman Downtown,Ajman Corniche,Al Bustan,Al Zahra,Al Helio,Al Tallah,Al Ittihad,Al Yasmeen,Garden City,Sheikh Khalifa Bin Zayed Street,Al Zorah,Al Amerah
Ajman|Masfout|Masfout Fort,Masfout Souq,Town Centre
Ajman|Manama|Manama Town,Manama Fort,Industrial Area
Umm Al Quwain|Umm Al Quwain|Al Salamah,Al Raas,Old Town,Al Humra,Al Ramlah,Al Dar Al Baida,Al Haditha,Al Rawda,Emirates Modern Industrial Area,Marina Umm Al Quwain,Al Maidan
Umm Al Quwain|Falaj Al Mualla|Town Centre,Falaj Al Mualla Fort
Ras Al Khaimah|Ras Al Khaimah|Al Nakheel,Al Hamra Village,Mina Al Arab,Al Marjan Island,Julfar,Al Dhait,Corniche Al Qawasim,Khuzam,Al Mairid,Al Rams,Al Jazeera Al Hamra,Digdaga,Al Ghail,Al Qusaidat,Al Uraibi,Seih Al Uraibi,Al Mamourah,Al Mataf,Al Nadiyah,RAK Economic Zone
Ras Al Khaimah|Al Jazirah Al Hamra|Al Jazirah Al Hamra Old Town,Al Jazirah Al Hamra Fort,Jazirah Al Hamra Beach
Ras Al Khaimah|Khatt|Khatt Springs,Town Centre
Ras Al Khaimah|Al Rams|Al Rams Fort,Al Rams Beach,Al Rams Town
Ras Al Khaimah|Ghalilah|Ghalilah Beach,Ghalilah Village
Fujairah|Fujairah|Al Faseel,Sakamkam,Fujairah Corniche,Mirbah,Al Gurfa,Al Hayl,Fujairah Free Zone,Al Nakheel,Fujairah City Centre,Madhab,Qarayen,Al Owaid
Fujairah|Dibba Al Fujairah|Dibba Beach,Dibba Port,Town Centre
Fujairah|Masafi|Masafi Friday Market,Masafi Springs,Town Centre
Fujairah|Qidfa|Qidfa Beach,Qidfa Fishing Harbour,Town Centre
Fujairah|Bithnah|Bithnah Fort,Wadi Ham,Town Centre
Fujairah|Al Aqah|Al Aqah Beach,Snoopy Island,Town Centre
`;

// Parse once: { emirate: [{ city, areas: [] }] }
export const UAE_CITIES = (() => {
  const out = {};
  RAW.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
    const [emirate, city, areas = ''] = line.split('|');
    (out[emirate] = out[emirate] || []).push({
      city,
      areas: areas.split(',').map(a => a.trim()).filter(Boolean)
    });
  });
  return out;
})();

export const UAE_EMIRATES = Object.keys(UAE_CITIES);

// Cities for an emirate, in the shape the location UI already uses.
// slugOverrides keeps existing slugs stable (e.g. 'dubai-city').
export const getUaeCities = (emirate) =>
  (UAE_CITIES[emirate] || []).map(c => ({
    name: c.city,
    slug: slugify(c.city),
    popular: false,
    localAreas: c.areas.map(a => ({ name: a, slug: slugify(a) }))
  }));
