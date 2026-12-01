import { slugify } from './indiaDistricts';

// ---------------------------------------------------------------------------
// United Kingdom: Nation | City / Town | local areas (comma separated)
//
// HOW TO EXTEND: just add a line. Same nation + same city name = areas are
// merged into the existing city. A new city name creates a new city.
// Nations: England, Scotland, Wales, Northern Ireland.
// ---------------------------------------------------------------------------
const RAW = `
England|London|Westminster,Canary Wharf,Camden,Shoreditch,Kensington,Chelsea,Islington,Hackney,Brixton,Greenwich,Wimbledon,Richmond,Stratford,Notting Hill,Soho,Mayfair,Clapham,Battersea,Croydon,Ealing,Harrow,King's Cross,Southwark,Tower Hamlets,Lewisham,Hammersmith,Fulham,Putney,Wembley,Hampstead,Covent Garden,Paddington,Bermondsey,Peckham,Dalston,Brixton Hill,Finsbury Park,Stoke Newington,Walthamstow,Bromley
England|Manchester|City Centre,Northern Quarter,Deansgate,Spinningfields,Ancoats,Castlefield,Salford Quays,MediaCityUK,Didsbury,Chorlton,Fallowfield,Withington,Levenshulme,Hulme,Whalley Range,Trafford
England|Birmingham|City Centre,Digbeth,Jewellery Quarter,Edgbaston,Moseley,Harborne,Selly Oak,Sutton Coldfield,Kings Heath,Bournville,Aston,Handsworth
England|Liverpool|City Centre,Albert Dock,Baltic Triangle,Anfield,Wavertree,Aigburth,Allerton,Toxteth,Crosby,Kensington
England|Leeds|City Centre,Headingley,Chapel Allerton,Roundhay,Kirkstall,Hyde Park,Horsforth,Armley,Meanwood,Burley
England|Sheffield|City Centre,Ecclesall Road,Kelham Island,Crookes,Broomhill,Hillsborough,Nether Edge,Meadowhall
England|Bristol|City Centre,Clifton,Redland,Bedminster,Southville,Montpelier,Stokes Croft,Harbourside,Cabot Circus,Filton
England|Newcastle upon Tyne|City Centre,Jesmond,Quayside,Gosforth,Heaton,Ouseburn,Byker,Fenham
England|Nottingham|City Centre,Lace Market,The Park,West Bridgford,Beeston,Hockley,Sherwood
England|Leicester|City Centre,Clarendon Park,Oadby,Highfields,Aylestone,Braunstone
England|Southampton|City Centre,Ocean Village,Portswood,Shirley,Woolston,Bitterne
England|Portsmouth|Southsea,Gunwharf Quays,Old Portsmouth,Fratton,Cosham
England|Brighton|North Laine,The Lanes,Kemptown,Hove,Hanover,Preston Park,Seven Dials
England|Oxford|City Centre,Jericho,Headington,Summertown,Cowley,Iffley
England|Cambridge|City Centre,Mill Road,Newnham,Cherry Hinton,Trumpington,Chesterton
England|York|City Centre,The Shambles,Bishopthorpe,Acomb,Fulford,Clifton
England|Bath|City Centre,Widcombe,Lansdown,Oldfield Park,Larkhall
England|Coventry|City Centre,Earlsdon,Cheylesmore,Foleshill,Radford
England|Reading|Town Centre,Caversham,Earley,Tilehurst,Woodley
England|Milton Keynes|Central Milton Keynes,Bletchley,Wolverton,Newport Pagnell,Stony Stratford
England|Norwich|City Centre,Golden Triangle,Thorpe St Andrew,Eaton,Norwich Lanes
England|Exeter|City Centre,St Davids,Heavitree,Topsham,Pennsylvania
England|Plymouth|City Centre,The Barbican,Plymouth Hoe,Stoke,Mutley
England|Derby|City Centre,Darley Abbey,Allestree,Chaddesden,Normanton
England|Wolverhampton|City Centre,Tettenhall,Penn,Bilston,Wednesfield
England|Stoke-on-Trent|Hanley,Burslem,Stoke,Longton,Tunstall,Fenton
England|Kingston upon Hull|City Centre,Old Town,Marina,Beverley Road,Newland Avenue,The Avenues
England|Sunderland|City Centre,Roker,Seaburn,Sunniside,Washington
England|Bradford|City Centre,Little Germany,Saltaire,Manningham,Shipley
England|Ipswich|Town Centre,Waterfront,Chantry,Stoke Park
England|Gloucester|City Centre,Gloucester Docks,Quedgeley,Hucclecote
England|Canterbury|City Centre,Wincheap,Sturry
England|Durham|City Centre,Gilesgate,Neville's Cross
England|Chester|City Centre,Handbridge,Upton,Hoole
England|Winchester|City Centre,St Cross,Highcliffe
England|Salisbury|City Centre,Bemerton
England|Cheltenham|Montpellier,Promenade,Pittville,Leckhampton
England|Harrogate|Town Centre,Starbeck,Bilton,Pannal
England|Bournemouth|Town Centre,Boscombe,Westbourne,Southbourne,Winton
England|Blackpool|Town Centre,South Shore,North Shore,Bispham
England|Lincoln|City Centre,Bailgate,Uphill,Boultham
England|Southend-on-Sea|Town Centre,Leigh-on-Sea,Westcliff,Southchurch
England|Luton|Town Centre,Stopsley,Bury Park,Leagrave
England|Watford|Town Centre,Cassiobury,Oxhey,Bushey
England|Swindon|Town Centre,Old Town,Wroughton,Stratton
England|Peterborough|City Centre,Werrington,Orton,Stanground
England|Preston|City Centre,Fulwood,Ashton-on-Ribble,Penwortham
England|Worcester|City Centre,St John's,Barbourne,Warndon
England|Lancaster|City Centre,Morecambe Road,Skerton,Scotforth
England|Carlisle|City Centre,Botchergate,Stanwix,Harraby
England|Wakefield|City Centre,Sandal,Horbury,Outwood
England|Doncaster|Town Centre,Bessacarr,Balby,Edenthorpe
England|Salford|Salford Quays,Ordsall,Eccles,Pendleton
England|Lichfield|City Centre,Boley Park,Burntwood
England|Ely|City Centre,Cherry Hill,Prickwillow Road
Scotland|Edinburgh|Old Town,New Town,Leith,Stockbridge,Morningside,Bruntsfield,Newington,Portobello,Marchmont,Corstorphine,Haymarket,Dean Village,Grassmarket
Scotland|Glasgow|City Centre,West End,Merchant City,Finnieston,Southside,Partick,Hillhead,Dennistoun,Shawlands,Pollokshields,Govanhill,Byres Road
Scotland|Aberdeen|City Centre,Old Aberdeen,Rosemount,Ferryhill,Torry,Footdee,Cults,Bridge of Don
Scotland|Dundee|City Centre,West End,Broughty Ferry,Lochee,Maryfield,Waterfront
Scotland|Inverness|City Centre,Culloden,Dalneigh,Crown,Merkinch
Scotland|Stirling|City Centre,Bridge of Allan,Cambusbarron,Raploch
Scotland|Perth|City Centre,North Inch,Craigie,Scone
Scotland|St Andrews|Town Centre,West Sands,University Area
Scotland|Paisley|Town Centre,Abbey,Ferguslie,Castlehead
Scotland|East Kilbride|Town Centre,Westwood,Calderwood,St Leonards
Scotland|Livingston|Town Centre,Almondvale,Craigshill,Deans
Scotland|Falkirk|Town Centre,Camelon,Bainsford
Scotland|Dunfermline|City Centre,Pitreavie
Scotland|Ayr|Town Centre,Newton-on-Ayr,Alloway,Wallacetown
Wales|Cardiff|City Centre,Cardiff Bay,Roath,Cathays,Canton,Pontcanna,Llandaff,Whitchurch,Splott,Grangetown,Llanishen
Wales|Swansea|City Centre,Marina,Mumbles,Sketty,Uplands,Brynmill,Morriston
Wales|Newport|City Centre,Caerleon,Maindee,Pillgwenlly,Bettws
Wales|Wrexham|City Centre,Acton,Rhosnesni
Wales|Bangor|City Centre,Hirael,Upper Bangor
Wales|St Davids|Cathedral Area,Whitesands Bay
Wales|Aberystwyth|Town Centre,Promenade,Penparcau,Llanbadarn Fawr
Wales|Llandudno|Town Centre,Craig-y-Don,Llandudno Junction,Great Orme
Wales|Barry|Barry Island,Cadoxton
Wales|Carmarthen|Town Centre,Johnstown
Wales|Llanelli|Town Centre,Seaside,Machynys
Wales|Merthyr Tydfil|Town Centre,Penydarren,Dowlais,Cyfarthfa
Wales|Bridgend|Town Centre,Brackla
Wales|Caerphilly|Town Centre,Caerphilly Castle Area
Northern Ireland|Belfast|City Centre,Cathedral Quarter,Titanic Quarter,Queen's Quarter,Ormeau,Malone,Stranmillis,Cave Hill,Falls Road,Shankill,Sandy Row,Ballyhackamore,Lisburn Road,Botanic
Northern Ireland|Derry / Londonderry|City Centre,Waterside,Bogside,Creggan,Culmore
Northern Ireland|Lisburn|City Centre,Wallace Park
Northern Ireland|Newry|City Centre,Derrybeg
Northern Ireland|Armagh|City Centre,Palace Demesne
Northern Ireland|Bangor|Town Centre,Ballyholme,Marina
Northern Ireland|Ballymena|Town Centre,Harryville
Northern Ireland|Enniskillen|Town Centre,Lough Erne Area
Northern Ireland|Coleraine|Town Centre,Waterside
Northern Ireland|Omagh|Town Centre,Drumragh
Northern Ireland|Carrickfergus|Town Centre,Castle Area
Northern Ireland|Newtownabbey|Town Centre,Glengormley
`;

// Parse once: { nation: [{ city, areas: [] }] }
export const UK_CITIES = (() => {
  const out = {};
  RAW.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
    const [nation, city, areas = ''] = line.split('|');
    (out[nation] = out[nation] || []).push({
      city,
      areas: areas.split(',').map(a => a.trim()).filter(Boolean)
    });
  });
  return out;
})();

export const UK_NATIONS = Object.keys(UK_CITIES);

// Cities for a nation, in the shape the location UI already uses (A-Z).
export const getUkCities = (nation) =>
  (UK_CITIES[nation] || [])
    .map(c => ({
      name: c.city,
      slug: slugify(c.city),
      popular: false,
      localAreas: c.areas.map(a => ({ name: a, slug: slugify(a) }))
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
