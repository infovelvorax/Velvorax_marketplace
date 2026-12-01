import { slugify } from './indiaDistricts';

// ---------------------------------------------------------------------------
// Australia: State / Territory | City / Town | local areas (suburbs, comma separated)
//
// HOW TO EXTEND: just add a line. Same state + same city name = areas are
// merged into the existing city. A new city name creates a new city.
// 6 states + 2 territories. Very small towns list only a few areas.
// ---------------------------------------------------------------------------
const RAW = `
Australian Capital Territory|Canberra|City Centre,Braddon,Kingston,Manuka,Barton,Griffith,Dickson,Turner,Reid,Ainslie,Campbell
Australian Capital Territory|Belconnen|Belconnen Town Centre,Bruce,Kaleen,Florey,Charnwood,Hawker,Macgregor,Holt
Australian Capital Territory|Tuggeranong|Greenway,Kambah,Wanniassa,Gordon,Calwell,Conder,Bonython
Australian Capital Territory|Gungahlin|Franklin,Harrison,Ngunnawal,Palmerston,Crace,Casey,Forde
Australian Capital Territory|Woden Valley|Phillip,Hughes,Curtin,Lyons,Garran,Mawson,Farrer
New South Wales|Sydney|CBD,Bondi,Manly,Parramatta,Surry Hills,Newtown,Paddington,Chatswood,Mosman,Cronulla,Randwick,Darling Harbour,The Rocks,Pyrmont,Penrith,Liverpool,Blacktown,Bondi Junction
New South Wales|Newcastle|Newcastle CBD,Hamilton,Merewether,Cooks Hill,Kotara,Charlestown,Islington,Mayfield,Wickham
New South Wales|Wollongong|Wollongong CBD,Fairy Meadow,Corrimal,Thirroul,Warrawong,Figtree,Unanderra
New South Wales|Gosford|Gosford CBD,Erina,Terrigal,Woy Woy,Umina Beach,Avoca Beach,Kincumber
New South Wales|Maitland|Central Maitland,Rutherford,East Maitland,Thornton,Metford,Morpeth
New South Wales|Wagga Wagga|Wagga Wagga CBD,Kooringal,Turvey Park,Lake Albert,Estella,Tolland
New South Wales|Albury|Albury CBD,Lavington,East Albury,North Albury,Thurgoona
New South Wales|Tamworth|Tamworth CBD,Calala,Hillvue,South Tamworth,West Tamworth
New South Wales|Orange|Orange CBD,Glenroi,Bletchington,Kelso,Lucknow,Springhill
New South Wales|Dubbo|Dubbo CBD,South Dubbo,West Dubbo,Delroy Park
New South Wales|Coffs Harbour|Coffs Harbour Jetty,Park Beach,Toormina,Woolgoolga,Sawtell,Korora
New South Wales|Port Macquarie|Port Macquarie CBD,Flynns Beach,Lighthouse Beach,Thrumster,Wauchope,Lake Cathie
New South Wales|Lismore|Lismore CBD,Goonellabah,South Lismore,North Lismore,Girards Hill,Lismore Heights
New South Wales|Bathurst|Bathurst CBD,Kelso,Windradyne,Eglinton,Robin Hill,West Bathurst
New South Wales|Armidale|Armidale CBD,East Armidale,West Armidale,South Hill,Newling
New South Wales|Nowra|Nowra CBD,Bomaderry,North Nowra,South Nowra,Worrigee,Culburra Beach
New South Wales|Byron Bay|Byron Bay Town Centre,Suffolk Park,Broken Head,Clarkes Beach,Sunrise,Belongil
New South Wales|Tweed Heads|Tweed Heads South,Banora Point,Kingscliff,Terranora,Murwillumbah,Tweed Heads West
New South Wales|Katoomba|Katoomba Town Centre,Leura,Wentworth Falls,Blackheath,Medlow Bath,Echo Point
New South Wales|Goulburn|Goulburn CBD,Goulburn North,Kenmore,Marulan
Northern Territory|Darwin|Darwin CBD,Mindil Beach,Parap,Fannie Bay,Nightcliff,Stuart Park,Larrakeyah,The Gardens,Cullen Bay
Northern Territory|Palmerston|Palmerston City,Gray,Driver,Rosebery,Bakewell,Durack,Zuccoli
Northern Territory|Alice Springs|Alice Springs CBD,Todd Mall,Larapinta,Gillen,Braitling,Sadadeen,Desert Springs
Northern Territory|Katherine|Katherine CBD,Katherine South,Katherine East,Venn,Clyde Fenton
Northern Territory|Nhulunbuy|Town Centre,Gove Peninsula,Yirrkala,Rainbow Cliff
Northern Territory|Tennant Creek|Town Centre,Peko
Queensland|Brisbane|CBD,South Bank,Fortitude Valley,West End,New Farm,Paddington,Toowong,Indooroopilly,Chermside,Kangaroo Point,Woolloongabba,Bulimba,Carindale
Queensland|Gold Coast|Surfers Paradise,Broadbeach,Burleigh Heads,Southport,Coolangatta,Robina,Main Beach,Currumbin,Palm Beach,Varsity Lakes
Queensland|Sunshine Coast|Maroochydore,Mooloolaba,Caloundra,Buderim,Coolum Beach,Nambour,Kawana Waters
Queensland|Noosa|Noosa Heads,Noosaville,Sunshine Beach,Tewantin,Peregian Beach,Sunrise Beach
Queensland|Townsville|Townsville City,North Ward,Castle Hill,Kirwan,Aitkenvale,Thuringowa Central,Pallarenda
Queensland|Cairns|Cairns City,Palm Cove,Trinity Beach,Edge Hill,Smithfield,Westcourt,Yorkeys Knob
Queensland|Toowoomba|Toowoomba CBD,Rangeville,Harristown,Kearneys Spring,Newtown,Highfields
Queensland|Mackay|Mackay CBD,North Mackay,Slade Point,Andergrove,Eimeo,Mount Pleasant
Queensland|Rockhampton|Rockhampton CBD,North Rockhampton,Kawana,Park Avenue,Gracemere,Yeppoon
Queensland|Bundaberg|Bundaberg Central,Bargara,Kepnock,Millbank,Avoca,Burnett Heads
Queensland|Hervey Bay|Pialba,Urangan,Torquay,Scarness,Point Vernon,Kawungan
Queensland|Gladstone|Gladstone Central,Tannum Sands,Boyne Island,Calliope,Kin Kora,Clinton
Queensland|Ipswich|Ipswich Central,Springfield Lakes,Redbank Plains,Booval,Goodna,Brassall
Queensland|Logan|Logan Central,Springwood,Beenleigh,Browns Plains,Shailer Park,Meadowbrook
Queensland|Redcliffe|Redcliffe,Scarborough,Margate,Kippa-Ring,Woody Point,Clontarf
Queensland|Mount Isa|Mount Isa City,Pioneer,Soldiers Hill,Healy,Sunset,Kalkadoon
Queensland|Gympie|Gympie Central,Southside,Monkland,Victory Heights,Araluen
Queensland|Maryborough|Maryborough CBD,Granville,Tinana,Mungar,Aldershot
Queensland|Emerald|Emerald CBD,Emerald East,Emerald West
Queensland|Airlie Beach|Airlie Beach Town Centre,Cannonvale,Shute Harbour,Jubilee Pocket,Proserpine
Queensland|Port Douglas|Port Douglas Town Centre,Four Mile Beach,Craiglie,Mossman,Wonga Beach,Newell Beach
South Australia|Adelaide|CBD,North Adelaide,Glenelg,Norwood,Unley,Prospect,Henley Beach,Port Adelaide,Mawson Lakes,Burnside,Marion
South Australia|Mount Gambier|Mount Gambier CBD,Blue Lake,Glenburnie,Moorak,OB Flat,Yahl
South Australia|Whyalla|Whyalla CBD,Whyalla Norrie,Whyalla Playford,Whyalla Stuart,Whyalla Jenkins,Whyalla Barson
South Australia|Murray Bridge|Murray Bridge CBD,Mobilong,Monarto
South Australia|Port Augusta|Port Augusta CBD,Port Augusta West,Stirling North,Davenport,Flinders Park,Willsden
South Australia|Port Pirie|Port Pirie CBD,Solomontown,Risdon Park
South Australia|Victor Harbor|Victor Harbor Town Centre,Encounter Bay,Hayborough,Waitpinga,Port Elliot
South Australia|Gawler|Gawler CBD,Evanston,Willaston,Hillier
South Australia|Port Lincoln|Port Lincoln CBD,Boston,Tulka,Lincoln Cove,Kirton Point
South Australia|Mount Barker|Mount Barker Town Centre,Littlehampton,Nairne,Hahndorf,Totness,Wistow
South Australia|Renmark|Renmark CBD,Paringa,Lyrup,Cooltong
South Australia|Tanunda|Tanunda Town Centre,Nuriootpa,Angaston,Lyndoch,Williamstown
Tasmania|Hobart|Hobart CBD,Sandy Bay,Battery Point,Salamanca,North Hobart,Bellerive,West Hobart,South Hobart,Moonah
Tasmania|Launceston|Launceston CBD,Newstead,Trevallyn,Prospect Vale,Kings Meadows,Riverside,Invermay
Tasmania|Devonport|Devonport CBD,East Devonport,Spreyton,Latrobe,Don,Mersey Bluff
Tasmania|Burnie|Burnie CBD,Wivenhoe,Cooee,Somerset,Shorewell Park,Upper Burnie
Tasmania|Glenorchy|Glenorchy Town Centre,Claremont,Berriedale,Chigwell,Montrose,Lutana
Tasmania|Kingston|Kingston Town Centre,Blackmans Bay,Margate,Taroona,Snug,Howden
Tasmania|Ulverstone|Ulverstone CBD,Penguin,Turners Beach,Forth,Leith,West Ulverstone
Tasmania|Wynyard|Town Centre,Somerset,Table Cape,Boat Harbour,Doctors Rocks,Sisters Beach
Tasmania|George Town|Town Centre,Low Head,Bell Bay,Beauty Point,Beaconsfield,Weymouth
Tasmania|Sorell|Town Centre,Midway Point,Dodges Ferry,Primrose Sands,Lewisham,Forcett
Tasmania|New Norfolk|Town Centre,Lachlan,Macquarie Plains,Molesworth,Magra
Victoria|Melbourne|CBD,Southbank,Docklands,Carlton,Fitzroy,St Kilda,Richmond,South Yarra,Brunswick,Collingwood,Toorak,Footscray,Prahran,Brighton,Hawthorn
Victoria|Geelong|Geelong CBD,Newtown,Belmont,Highton,Corio,Waurn Ponds,Lara,Geelong West
Victoria|Ballarat|Ballarat Central,Wendouree,Sebastopol,Alfredton,Delacombe,Lake Gardens,Buninyong
Victoria|Bendigo|Bendigo Central,Kangaroo Flat,Eaglehawk,Strathdale,Golden Square,White Hills,Epsom
Victoria|Shepparton|Shepparton CBD,Mooroopna,Kialla,Kialla Lakes
Victoria|Mildura|Mildura CBD,Irymple,Red Cliffs,Merbein,Nichols Point,Mildura South
Victoria|Warrnambool|Warrnambool CBD,Allansford,Dennington
Victoria|Wodonga|Wodonga CBD,Baranduda,Leneva
Victoria|Traralgon|Traralgon CBD,Traralgon East,Morwell
Victoria|Wangaratta|Wangaratta CBD,Waldara,Oxley
Victoria|Horsham|Horsham CBD,Haven
Victoria|Sale|Sale CBD,Longford,Wurruk
Victoria|Bairnsdale|Bairnsdale CBD,Eagle Point,Paynesville,Lucknow,Wy Yung
Victoria|Torquay|Torquay Town Centre,Jan Juc,Bells Beach,Torquay North
Victoria|Frankston|Frankston CBD,Seaford,Karingal,Langwarrin,Carrum Downs,Frankston South,Skye
Victoria|Dandenong|Dandenong CBD,Noble Park,Keysborough,Springvale,Dandenong North,Doveton
Victoria|Werribee|Werribee CBD,Hoppers Crossing,Point Cook,Wyndham Vale,Tarneit,Truganina
Victoria|Melton|Melton Town Centre,Caroline Springs,Kurunjang,Rockbank,Melton South,Harkness
Victoria|Cranbourne|Cranbourne CBD,Cranbourne North,Cranbourne East,Clyde,Botanic Ridge,Lyndhurst
Victoria|Mornington|Mornington Town Centre,Mount Martha,Mount Eliza,Dromana,Rosebud,Safety Beach
Victoria|Echuca|Echuca CBD,Moama
Victoria|Portland|Portland CBD,Heywood,Narrawong,Cape Bridgewater
Victoria|Warragul|Warragul CBD,Drouin,Warragul South,Darnum,Nilma,Yarragon
Victoria|Hamilton|Hamilton CBD,Coleraine,Dunkeld,Cavendish
Western Australia|Perth|CBD,Northbridge,Subiaco,Leederville,Scarborough,Cottesloe,South Perth,Victoria Park,Claremont,Mount Lawley,East Perth
Western Australia|Fremantle|Fremantle CBD,South Fremantle,North Fremantle,Beaconsfield,White Gum Valley,Hilton
Western Australia|Mandurah|Mandurah CBD,Halls Head,Dudley Park,Falcon,Meadow Springs,Erskine,Greenfields
Western Australia|Bunbury|Bunbury CBD,Australind,Eaton,Usher,Withers,Dalyellup,Gelorup
Western Australia|Geraldton|Geraldton CBD,Wonthella,Rangeway,Beresford,Drummond Cove,Spalding,Tarcoola Beach
Western Australia|Kalgoorlie|Kalgoorlie CBD,Boulder,Somerville,Hannans,Williamstown,Piccadilly
Western Australia|Albany|Albany CBD,Middleton Beach,Emu Point,Spencer Park,Lockyer,Mira Mar,Collingwood Park
Western Australia|Busselton|Busselton CBD,Dunsborough,Vasse,Geographe,Broadwater,Abbey
Western Australia|Joondalup|Joondalup City Centre,Currambine,Ocean Reef,Hillarys,Edgewater,Heathridge,Kinross
Western Australia|Rockingham|Rockingham Beach,Warnbro,Baldivis,Secret Harbour,Safety Bay,Port Kennedy
Western Australia|Karratha|Karratha City Centre,Dampier,Bulgarra,Nickol,Baynton,Millars Well
Western Australia|Port Hedland|Port Hedland Town Centre,South Hedland,Cooke Point,Pretty Pool,Finucane Island,Wedgefield
Western Australia|Broome|Broome Town Centre,Cable Beach,Chinatown,Djugun,Bilingurr,Roebuck
Western Australia|Margaret River|Margaret River Town Centre,Prevelly,Cowaramup,Gnarabup,Witchcliffe,Rosa Brook
`;

// Parse once: { state: [{ city, areas: [] }] }
export const AUSTRALIA_CITIES = (() => {
  const out = {};
  RAW.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
    const [state, city, areas = ''] = line.split('|');
    (out[state] = out[state] || []).push({
      city,
      areas: areas.split(',').map(a => a.trim()).filter(Boolean)
    });
  });
  return out;
})();

export const AUSTRALIA_STATES = Object.keys(AUSTRALIA_CITIES);

// Cities for a state, in the shape the location UI already uses (A-Z).
export const getAustraliaCities = (state) =>
  (AUSTRALIA_CITIES[state] || [])
    .map(c => ({
      name: c.city,
      slug: slugify(c.city),
      popular: false,
      localAreas: c.areas.map(a => ({ name: a, slug: slugify(a) }))
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
