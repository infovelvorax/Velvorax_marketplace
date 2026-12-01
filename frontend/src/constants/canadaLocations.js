import { slugify } from './indiaDistricts';

// ---------------------------------------------------------------------------
// Canada: Province / Territory | City / Town | local areas (comma separated)
//
// HOW TO EXTEND: just add a line. Same province + same city name = areas are
// merged into the existing city. A new city name creates a new city.
// 10 provinces + 3 territories. Very small towns list only a few areas.
// ---------------------------------------------------------------------------
const RAW = `
Alberta|Calgary|Downtown,Beltline,Kensington,Inglewood,Bridgeland,Mission,Marda Loop,Signal Hill,Mahogany,Panorama Hills,Tuscany,Bowness
Alberta|Edmonton|Downtown,Old Strathcona,Oliver,Garneau,Westmount,Windermere,Mill Woods,Riverbend,Castle Downs,Sherwood,Ritchie
Alberta|Red Deer|Downtown Red Deer,Deer Park,Johnstone Park,Anders,Clearview Ridge
Alberta|Lethbridge|Downtown Lethbridge,Westside,Southgate,Indian Battle Heights,Copperwood
Alberta|St. Albert|Downtown St. Albert,Grandin,Erin Ridge,Akinsdale,Lacombe Park
Alberta|Medicine Hat|Downtown Medicine Hat,Southlands,Crescent Heights,River Heights,Ross Glen
Alberta|Grande Prairie|Downtown Grande Prairie,Crystal Lake,Wedgewood,Mountview
Alberta|Airdrie|Downtown Airdrie,Ravenswood,Bayside,Sagewood,Windsong
Alberta|Spruce Grove|Downtown Spruce Grove,Jesperdale,Copperhaven,Fenwyck,Heritage Grove
Alberta|Okotoks|Downtown Okotoks,Drake Landing,Westmount,Cimarron,Sheep River
Alberta|Fort McMurray|Downtown Fort McMurray,Timberlea,Thickwood,Abasand,Beacon Hill
Alberta|Cochrane|Downtown Cochrane,Heartland,Fireside,Sunset Ridge,Riversong
Alberta|Banff|Downtown Banff,Tunnel Mountain
Alberta|Canmore|Downtown Canmore,Three Sisters,Cougar Creek,Bow Valley Trail,Elk Run
Alberta|Lloydminster|Downtown Lloydminster,Southridge,Aurora,Fairview,Heritage Heights
Alberta|Leduc|Downtown Leduc,Southfork,Suntree,Windrose,Robinson
Alberta|Camrose|Downtown Camrose,Mount Pleasant,Century Meadows,Jubilee Park,Duggan Park
Alberta|Sherwood Park|Centennial,Broadmoor,Ordze,Summerwood,Emerald Hills
Alberta|Fort Saskatchewan|Downtown Fort Saskatchewan,Southfort,Westpark,Pineview,Sherridon
Alberta|Brooks|Downtown Brooks,Cassils,Sunrise
Alberta|Cold Lake|Downtown Cold Lake,Cold Lake South,Grand Centre,Lakeland
British Columbia|Vancouver|Downtown,Gastown,Yaletown,Kitsilano,West End,Mount Pleasant,Fairview,Kerrisdale,Dunbar,Coal Harbour,Chinatown,Hastings-Sunrise,Marpole,Point Grey
British Columbia|Surrey|City Centre,Newton,Fleetwood,Guildford,Cloverdale,South Surrey,Whalley,Panorama Ridge,Clayton
British Columbia|Burnaby|Metrotown,Brentwood,Lougheed,Edmonds,Burnaby Heights,Capitol Hill,Deer Lake,Burnaby Lake
British Columbia|Richmond|City Centre,Steveston,Brighouse,Hamilton,Ironwood,Broadmoor,Terra Nova
British Columbia|Victoria|Downtown Victoria,James Bay,Fairfield,Oak Bay,Fernwood,Vic West,Rockland,Harris Green
British Columbia|Kelowna|Downtown Kelowna,Rutland,Glenmore,Lower Mission,Upper Mission,Okanagan Mission,Glenmore Valley
British Columbia|Abbotsford|Clearbrook,Historic Downtown Abbotsford,Mill Lake,Sumas Mountain,Bakerview
British Columbia|Coquitlam|Burquitlam,Maillardville,Westwood Plateau,Coquitlam Centre,Burke Mountain,Austin Heights
British Columbia|Langley|Willowbrook,Walnut Grove,Fort Langley,Murrayville,Brookswood,Aldergrove
British Columbia|Nanaimo|Old City Quarter,Departure Bay,Hammond Bay,Downtown Nanaimo,Brechin Hill,Harewood
British Columbia|Kamloops|Sahali,North Shore,Aberdeen,Downtown Kamloops,Brocklehurst,Valleyview
British Columbia|North Vancouver|Lonsdale,Lynn Valley,Deep Cove,Edgemont Village,Capilano,Seymour
British Columbia|West Vancouver|Ambleside,Dundarave,Caulfeild,British Properties,Horseshoe Bay
British Columbia|Delta|Ladner,Tsawwassen,North Delta,Annieville,Sunshine Hills
British Columbia|New Westminster|Downtown New Westminster,Queensborough,Sapperton,Uptown,Queens Park
British Columbia|Maple Ridge|Haney,Albion,Websters Corners,Port Haney,Cottonwood
British Columbia|Port Coquitlam|Citadel,Oxford Heights,Riverside,Downtown Port Coquitlam,Lincoln Park
British Columbia|White Rock|Uptown White Rock,Semiahmoo,East Beach,West Beach,White Rock Promenade
British Columbia|Chilliwack|Downtown Chilliwack,Sardis,Vedder,Promontory,Rosedale
British Columbia|Vernon|Downtown Vernon,Okanagan Landing,Coldstream,Mission Hill
British Columbia|Prince George|Downtown Prince George,College Heights,Hart,Westgate,Pine Centre
British Columbia|Penticton|Downtown Penticton,Naramata,Skaha Lake,Columbia Heights
British Columbia|Whistler|Whistler Village,Creekside,Function Junction,Alpine Meadows,Emerald Estates
British Columbia|Courtenay|Downtown Courtenay,Comox Valley,Cumberland,Royston,Arden
British Columbia|Campbell River|Downtown Campbell River,Willow Point,Discovery Harbour,Quinsam,Merecroft
British Columbia|Squamish|Downtown Squamish,Garibaldi Highlands,Brackendale,Valleycliffe,Dentville
British Columbia|Fort St. John|Downtown Fort St. John,Charlie Lake,Taylor,Baldonnel,Cherry Hill
British Columbia|Cranbrook|Downtown Cranbrook,Kimberley,Mission Hill,Slaterville,Gold Creek
British Columbia|Nelson|Downtown Nelson,Uphill,Fairview,Rosemont
British Columbia|Salmon Arm|Downtown Salmon Arm,Shuswap,Raven,Canoe,Silver Creek
Manitoba|Winnipeg|Downtown,Exchange District,St. Boniface,Osborne Village,Transcona,St. Vital,Fort Garry,Charleswood,River Heights,The Forks,Wolseley,Tuxedo
Manitoba|Brandon|Downtown Brandon,Rosser,Maryland
Manitoba|Steinbach|Downtown Steinbach,Hanover,Southeast Steinbach,Clearspring,Woodlawn
Manitoba|Thompson|Downtown Thompson,Westwood,Burntwood,Juniper,Eastwood
Manitoba|Portage la Prairie|Downtown Portage,Southport,Highland,Island Park,Crescent Lake
Manitoba|Winkler|Downtown Winkler,Southwood,North Winkler
Manitoba|Selkirk|Downtown Selkirk,Gordon,Evergreen
Manitoba|Dauphin|Downtown Dauphin,Parkland,Elm Park
Manitoba|Morden|Downtown Morden,Southgate,Park West
Manitoba|Flin Flon|Downtown Flin Flon,Creighton,Ross Lake,Channing,Hapnot
New Brunswick|Moncton|Downtown Moncton,Magnetic Hill,Lutz Corner,West End
New Brunswick|Saint John|Uptown Saint John,Millidgeville,East Side,West Side,Fairville,Lakewood
New Brunswick|Fredericton|Downtown Fredericton,North Side,Southside,Marysville,Skyline Acres,Silverwood
New Brunswick|Dieppe|Downtown Dieppe,Royal Oaks,Berry Mills,Gunningsville
New Brunswick|Riverview|Downtown Riverview,Coverdale,Gunningsville,Riverview Heights,Pine Glen
New Brunswick|Miramichi|Chatham,Newcastle,Douglastown,Loggieville,Strathadam
New Brunswick|Edmundston|Downtown Edmundston,Saint-Jacques,Madawaska,Saint-Basile
New Brunswick|Bathurst|Downtown Bathurst,Youghall,Big River,Nepisiguit,Beresford
New Brunswick|Campbellton|Downtown Campbellton,Atholville,Tide Head,Restigouche
New Brunswick|Rothesay|Rothesay Common,Renforth,Fairvale,Wells
Newfoundland and Labrador|St. John's|Downtown St. John's,Churchill Square,Rabbittown,The Battery,Georgestown,Kenmount Road,Quidi Vidi
Newfoundland and Labrador|Mount Pearl|Downtown Mount Pearl,Blackmarsh
Newfoundland and Labrador|Corner Brook|Downtown Corner Brook,Curling,Humber Heights,West Valley,Townsite
Newfoundland and Labrador|Paradise|Karwood,Neil's Pond,Gallows Cove,Paradise Centre
Newfoundland and Labrador|Conception Bay South|Manuels,Long Pond,Foxtrap,Topsail,Kelligrews
Newfoundland and Labrador|Grand Falls-Windsor|Grand Falls,Windsor,Downtown Grand Falls,Cobb's Pond
Newfoundland and Labrador|Gander|Downtown Gander
Newfoundland and Labrador|Happy Valley-Goose Bay|Happy Valley,Goose Bay,Mud Lake
Newfoundland and Labrador|Labrador City|Downtown Labrador City,Wabush,Menihek,Hillcrest,Lab City Centre
Newfoundland and Labrador|Stephenville|Downtown Stephenville,Kippens,Bay St. George,Harmon Field
Newfoundland and Labrador|Clarenville|Downtown Clarenville,Shoal Harbour,Random Island
Northwest Territories|Yellowknife|Old Town,Downtown Yellowknife,Frame Lake,Niven Lake,Range Lake,Kam Lake
Northwest Territories|Hay River|Old Town Hay River,Vale Island,Riverview,Delta Heights
Northwest Territories|Inuvik|Town Centre,Boot Lake
Northwest Territories|Fort Smith|Town Centre,Wood Buffalo Area,Slave River
Northwest Territories|Behchoko|Town Centre,Edzo,Rae
Northwest Territories|Norman Wells|Town Centre,Mackenzie Valley
Northwest Territories|Fort Simpson|Town Centre,Mackenzie River
Nova Scotia|Halifax|Downtown Halifax,North End,South End,Clayton Park,Spryfield,Fairview,Bedford,Hydrostone,Armdale
Nova Scotia|Dartmouth|Downtown Dartmouth,Woodside,Portland Hills,Cole Harbour,Burnside,Eastern Passage
Nova Scotia|Sydney|Downtown Sydney,Whitney Pier,Westmount,Sydney River,Ashby
Nova Scotia|Truro|Downtown Truro,Bible Hill,Lower Truro
Nova Scotia|New Glasgow|Downtown New Glasgow,Trenton,Stellarton,Westville,Abercrombie
Nova Scotia|Kentville|Downtown Kentville,Cambridge,Coldbrook,New Minas
Nova Scotia|Yarmouth|Downtown Yarmouth,Milton,Arcadia,Chebogue
Nova Scotia|Antigonish|Downtown Antigonish,Town Centre,Beech Hill
Nova Scotia|Lunenburg|Old Town Lunenburg,Blockhouse Hill,Garden Lots,Lunenburg Harbour
Nova Scotia|Amherst|Downtown Amherst,Amherst Point,Fort Lawrence
Nova Scotia|Wolfville|Downtown Wolfville,Gaspereau,Greenwich
Nunavut|Iqaluit|Apex,Lower Base,Plateau,Happy Valley,Tundra Valley
Nunavut|Rankin Inlet|Town Centre,Sandy Point
Nunavut|Cambridge Bay|Town Centre
Nunavut|Arviat|Town Centre
Nunavut|Pond Inlet|Town Centre,Eclipse Sound
Nunavut|Baker Lake|Town Centre
Nunavut|Kinngait|Town Centre
Nunavut|Igloolik|Town Centre
Nunavut|Kugluktuk|Town Centre
Nunavut|Pangnirtung|Town Centre,Cumberland Sound
Ontario|Toronto|Downtown Toronto,Yorkville,Scarborough,North York,Etobicoke,The Annex,Liberty Village,Leslieville,Kensington Market,Distillery District,Rosedale,The Beaches,Danforth,High Park
Ontario|Ottawa|Downtown Ottawa,ByWard Market,Kanata,Orleans,Nepean,Barrhaven,Glebe,Vanier,Westboro,Rockcliffe Park
Ontario|Mississauga|City Centre,Port Credit,Erin Mills,Meadowvale,Clarkson,Malton,Cooksville
Ontario|Brampton|Downtown Brampton,Bramalea,Heart Lake,Springdale,Mount Pleasant,Castlemore
Ontario|Hamilton|Downtown Hamilton,Westdale,Stoney Creek,Dundas,Ancaster,Waterdown,Hamilton Mountain
Ontario|London|Downtown London,Old North,Byron,Masonville,Wortley Village,Oakridge,Lambeth
Ontario|Markham|Unionville,Thornhill,Milliken,Cornell,Markham Village,Angus Glen
Ontario|Vaughan|Woodbridge,Maple,Kleinburg,Concord,Thornhill,Vellore
Ontario|Kitchener|Downtown Kitchener,Doon,Stanley Park,Victoria Park,Forest Heights
Ontario|Waterloo|Uptown Waterloo,Beechwood,Laurelwood,Westmount,Eastbridge
Ontario|Windsor|Downtown Windsor,Walkerville,Riverside,South Windsor,Ford City,Sandwich Town
Ontario|Richmond Hill|Oak Ridges,Bayview Hill,Mill Pond,Langstaff,Elgin Mills
Ontario|Oakville|Bronte,Kerr Village,Glen Abbey,Old Oakville,Joshua Creek,Clearview
Ontario|Burlington|Downtown Burlington,Aldershot,Appleby,Tyandaga,Orchard
Ontario|Oshawa|Downtown Oshawa,Taunton,Samac,Windfields,Eastdale
Ontario|Barrie|Downtown Barrie,Allandale,Holly,Painswick,Innishore
Ontario|St. Catharines|Downtown St. Catharines,Port Dalhousie,Merritton,Grapeview,Glenridge
Ontario|Guelph|Downtown Guelph,Old University,Kortright Hills,Exhibition Park,Westminster Woods
Ontario|Cambridge|Galt,Preston,Hespeler,Blair,Sheffield
Ontario|Kingston|Downtown Kingston,Williamsville,Portsmouth Village,Kingscourt,Westbrook
Ontario|Thunder Bay|Fort William,Port Arthur,Intercity,Current River,Westfort
Ontario|Sudbury|Downtown Sudbury,New Sudbury,Lively,Copper Cliff,Val Caron,Garson
Ontario|Niagara Falls|Clifton Hill,Lundy's Lane,Chippawa,Stamford,Fallsview
Ontario|Peterborough|Downtown Peterborough,Ashburnham,Otonabee,Lakefield,Monaghan
Ontario|Brantford|Downtown Brantford,Holmedale,Eagle Place,Echo Place,Mount Pleasant
Ontario|Sarnia|Downtown Sarnia,Bright's Grove,Point Edward,Corunna,Mooretown
Ontario|Sault Ste. Marie|Downtown Sault Ste. Marie,Steelton,Greenfield,Bellevue Park,Korah
Ontario|Belleville|Downtown Belleville,Bayside,Foxboro,Thurlow,Trenton
Ontario|Pickering|Downtown Pickering,Bay Ridges,Liverpool,Brock Ridge,Rouge Park
Ontario|Ajax|Downtown Ajax,Pickering Village,Northeast Ajax,South Ajax,Salem
Ontario|Whitby|Downtown Whitby,Brooklin,Port Whitby,Williamsburg,Taunton North
Ontario|Milton|Downtown Milton,Timberlea,Beaty,Harrison,Scott
Ontario|Newmarket|Downtown Newmarket,Armitage,Stonehaven,Bristol
Ontario|Aurora|Downtown Aurora,Bayview Wellington,Aurora Highlands,Aurora Grove,St. Andrew's
Ontario|North Bay|Downtown North Bay,Trout Lake,Lakeshore,West End
Ontario|Welland|Downtown Welland,Fonthill,Rose City,Dain City,Merritt
Ontario|Cornwall|Downtown Cornwall,Riverdale,Port Cornwall,Glen Walter,Cotton Mill
Ontario|Timmins|Downtown Timmins,South Porcupine,Schumacher,Porcupine,Mountjoy
Ontario|Orillia|Downtown Orillia,Westridge,Couchiching,Brechin,Washago
Ontario|Stratford|Downtown Stratford,Festival District,Avon,Romeo,Cooper Site
Ontario|Woodstock|Downtown Woodstock,Oxford County,Sally Creek,Southgate,Foldens
Prince Edward Island|Charlottetown|Downtown Charlottetown,Parkdale,Sherwood,West Royalty,Brighton,Spring Park
Prince Edward Island|Summerside|Downtown Summerside,Wilmot,Slemon Park,Granville,Spinnaker's Landing
Prince Edward Island|Stratford|Downtown Stratford,Keppoch,Bunbury,Kinlock
Prince Edward Island|Cornwall|Downtown Cornwall,Meadowbank,Cornwall Centre
Prince Edward Island|Montague|Downtown Montague,Brudenell,Panmure Island
Prince Edward Island|Souris|Downtown Souris,Basin Head,East Point
Prince Edward Island|Alberton|Downtown Alberton,West Prince
Prince Edward Island|Kensington|Downtown Kensington
Quebec|Montreal|Downtown Montreal,Old Montreal,Plateau-Mont-Royal,Mile End,Outremont,Griffintown,Verdun,Westmount,Villeray,Rosemont,Hochelaga,Saint-Henri,Notre-Dame-de-Grâce
Quebec|Quebec City|Old Quebec,Saint-Roch,Limoilou,Sainte-Foy,Sillery,Beauport,Charlesbourg,Montcalm
Quebec|Laval|Chomedey,Vimont,Sainte-Rose,Duvernay,Laval-des-Rapides,Fabreville
Quebec|Gatineau|Hull,Aylmer,Buckingham,Masson-Angers,Gatineau Centre
Quebec|Longueuil|Vieux-Longueuil,Greenfield Park,Saint-Hubert,Lemoyne
Quebec|Sherbrooke|Downtown Sherbrooke,Fleurimont,Lennoxville,Rock Forest,Mont-Bellevue
Quebec|Saguenay|Chicoutimi,Jonquière,La Baie,Arvida,Kénogami
Quebec|Trois-Rivières|Downtown Trois-Rivières,Cap-de-la-Madeleine,Pointe-du-Lac,Trois-Rivières-Ouest,Sainte-Marthe-du-Cap
Quebec|Lévis|Lévis Centre,Saint-Romuald,Charny,Saint-Nicolas,Pintendre
Quebec|Terrebonne|Vieux-Terrebonne,La Plaine,Lachenaie,Terrebonne Centre
Quebec|Saint-Jean-sur-Richelieu|Saint-Jean Centre,Iberville,Saint-Luc,L'Acadie
Quebec|Drummondville|Downtown Drummondville,Saint-Nicéphore,Saint-Charles,Parc Woodyatt
Quebec|Granby|Downtown Granby,Granby Est,Granby Ouest,Parc Miner
Quebec|Saint-Jérôme|Downtown Saint-Jérôme,Bellefeuille,Lafontaine,Saint-Antoine
Quebec|Repentigny|Le Gardeur,Repentigny Centre,Saint-Paul-l'Ermite
Quebec|Brossard|Quartier DIX30,Quartier A,Quartier B,Quartier C,Quartier Panama
Quebec|Mirabel|Saint-Augustin,Sainte-Scholastique,Saint-Janvier,Saint-Benoît,Domaine-Vert
Quebec|Rimouski|Downtown Rimouski,Sainte-Blandine,Pointe-au-Père,Rimouski-Est,Saint-Pie-X
Quebec|Shawinigan|Shawinigan-Sud,Grand-Mère,Shawinigan Centre,Saint-Georges,Lac-à-la-Tortue
Quebec|Saint-Hyacinthe|Downtown Saint-Hyacinthe,Sainte-Rosalie,Saint-Joseph,Saint-Sacrement
Quebec|Blainville|Fontainebleau,Chante-Bois,Blainville Centre
Quebec|Dollard-des-Ormeaux|Town Centre
Quebec|Mont-Tremblant|Village de Mont-Tremblant,Station Mont-Tremblant,Lac-Mercier
Quebec|Val-d'Or|Downtown Val-d'Or,Vassan,Sullivan,Dubuisson,Louvicourt
Quebec|Rouyn-Noranda|Rouyn,Noranda,Cadillac,Evain,Granada
Quebec|Victoriaville|Downtown Victoriaville,Arthabaska,Saint-Christophe,Notre-Dame-de-Lourdes
Quebec|Joliette|Downtown Joliette,Saint-Charles-Borromée,Notre-Dame-des-Prairies
Saskatchewan|Saskatoon|Downtown Saskatoon,Nutana,Stonebridge,Evergreen,Sutherland,Lakewood,Willowgrove
Saskatchewan|Regina|Downtown Regina,Cathedral,Harbour Landing,Albert Park,Lakeview,Whitmore Park,Wascana
Saskatchewan|Prince Albert|Downtown Prince Albert,East Hill,West Hill,Crescent Acres
Saskatchewan|Moose Jaw|Downtown Moose Jaw,Westheights,Hillcrest,Palliser Heights,Sunningdale
Saskatchewan|Swift Current|Downtown Swift Current,Highland,Sask Landing,Southwest
Saskatchewan|Yorkton|Downtown Yorkton,Lakeview,Dracup
Saskatchewan|North Battleford|Downtown North Battleford,Battleford,Fairview,Riverview
Saskatchewan|Estevan|Downtown Estevan,Westview,Pleasantdale
Saskatchewan|Weyburn|Downtown Weyburn,Beaver Park,North Hill
Saskatchewan|Warman|Downtown Warman,Central Warman,Colonial Heights,Warman Heights
Yukon|Whitehorse|Downtown Whitehorse,Riverdale,Porter Creek,Takhini,Copper Ridge,Hillcrest
Yukon|Dawson City|Town Centre,Bonanza Creek,Sunnydale
Yukon|Watson Lake|Town Centre
Yukon|Haines Junction|Town Centre,Dezadeash,Pine Lake
Yukon|Carmacks|Town Centre,Yukon River,Little Salmon
Yukon|Faro|Town Centre,Fox Lake,Rose Creek
Yukon|Mayo|Town Centre,Silver Trail,Stewart River
`;

// Parse once: { province: [{ city, areas: [] }] }
export const CANADA_CITIES = (() => {
  const out = {};
  RAW.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
    const [province, city, areas = ''] = line.split('|');
    (out[province] = out[province] || []).push({
      city,
      areas: areas.split(',').map(a => a.trim()).filter(Boolean)
    });
  });
  return out;
})();

export const CANADA_PROVINCES = Object.keys(CANADA_CITIES);

// Cities for a province, in the shape the location UI already uses (A-Z).
export const getCanadaCities = (province) =>
  (CANADA_CITIES[province] || [])
    .map(c => ({
      name: c.city,
      slug: slugify(c.city),
      popular: false,
      localAreas: c.areas.map(a => ({ name: a, slug: slugify(a) }))
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
