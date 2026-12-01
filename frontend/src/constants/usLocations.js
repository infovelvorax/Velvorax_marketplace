import { slugify } from './indiaDistricts';
import { US_ALL_CITY_NAMES } from './usAllCities';

// ---------------------------------------------------------------------------
// United States: State | City | local areas / neighborhoods (comma separated)
//
// HOW TO EXTEND: just add a line. Same state + same city name = areas are
// merged into the existing city. A new city name creates a new city.
// Covers all 50 states + District of Columbia.
// ---------------------------------------------------------------------------
const RAW = `
Alabama|Birmingham|Downtown Birmingham,Five Points South,Avondale,Homewood,Mountain Brook
Alabama|Montgomery|Downtown Montgomery,Old Cloverdale,Midtown
Alabama|Huntsville|Downtown Huntsville,Research Park,Five Points
Alabama|Mobile|Downtown Mobile,Midtown Mobile,Spring Hill
Alabama|Tuscaloosa|Downtown Tuscaloosa,The Strip,Northport
Alaska|Anchorage|Downtown Anchorage,Midtown,Spenard,Eagle River,Girdwood
Alaska|Fairbanks|Downtown Fairbanks,College,Ester
Alaska|Juneau|Downtown Juneau,Mendenhall Valley,Douglas
Alaska|Wasilla|Downtown Wasilla,Lake Lucille
Arizona|Phoenix|Downtown Phoenix,Arcadia,Biltmore,Ahwatukee,Camelback East,Deer Valley
Arizona|Tucson|Downtown Tucson,Catalina Foothills,Oro Valley,Marana
Arizona|Scottsdale|Old Town Scottsdale,North Scottsdale,McCormick Ranch,Gainey Ranch
Arizona|Mesa|Downtown Mesa,Eastmark,Dobson Ranch
Arizona|Tempe|Downtown Tempe,Mill Avenue,Arizona State University Area
Arizona|Chandler|Ocotillo,Downtown Chandler,Sun Lakes
Arizona|Gilbert|Heritage District,Agritopia,Val Vista Lakes
Arkansas|Little Rock|Downtown Little Rock,Hillcrest,West Little Rock,SoMa
Arkansas|Fayetteville|Downtown Fayetteville,Dickson Street,Mount Sequoyah
Arkansas|Fort Smith|Downtown Fort Smith,Belle Grove
Arkansas|Bentonville|Downtown Bentonville,Crystal Bridges Area
Arkansas|Rogers|Downtown Rogers,Pinnacle Hills
California|Los Angeles|Downtown LA,Hollywood,Santa Monica,Beverly Hills,Venice,Koreatown,Silver Lake,Echo Park,Westwood,Culver City,Encino,Sherman Oaks,Studio City,North Hollywood,Woodland Hills,San Pedro,Highland Park
California|San Francisco|SOMA,Mission District,Nob Hill,Marina,Castro,Haight-Ashbury,Sunset District,Richmond District,Financial District,Pacific Heights,North Beach,Hayes Valley,Dogpatch,Bayview
California|San Diego|Downtown San Diego,La Jolla,Gaslamp Quarter,Pacific Beach,Ocean Beach,North Park,Hillcrest,Mission Valley,Point Loma,Carmel Valley,Chula Vista
California|San Jose|Downtown San Jose,Willow Glen,Santana Row,Evergreen,Almaden Valley,Rose Garden
California|Sacramento|Downtown Sacramento,Midtown Sacramento,East Sacramento,Land Park,Natomas
California|Oakland|Downtown Oakland,Rockridge,Temescal,Lake Merritt,Jack London Square
California|Fresno|Downtown Fresno,Tower District,Fig Garden
California|Long Beach|Downtown Long Beach,Belmont Shore,Naples
California|Irvine|Irvine Spectrum,Woodbridge,Turtle Rock
California|Anaheim|Downtown Anaheim,Anaheim Hills,Platinum Triangle,Disneyland Resort Area
California|Santa Barbara|Downtown Santa Barbara,State Street,Montecito,Funk Zone
California|Palo Alto|Downtown Palo Alto,University Avenue,Professorville,Midtown Palo Alto
California|Mountain View|Downtown Mountain View,Castro Street,Shoreline,Rengstorff
California|Santa Clara|Downtown Santa Clara,Old Quad,Levi's Stadium Area
California|Sunnyvale|Downtown Sunnyvale,Murphy Avenue,Lakewood
California|Pasadena|Old Pasadena,Playhouse District,South Lake,Caltech Area
California|Bakersfield|Downtown Bakersfield,Westchester,Seven Oaks
California|Riverside|Downtown Riverside,Canyon Crest,Wood Streets
Colorado|Denver|Downtown Denver,LoDo,Capitol Hill,Cherry Creek,Highlands,RiNo,Washington Park,Five Points,Baker,Stapleton
Colorado|Colorado Springs|Downtown Colorado Springs,Old Colorado City,Briargate
Colorado|Boulder|Downtown Boulder,Pearl Street,University Hill
Colorado|Fort Collins|Old Town Fort Collins,Midtown
Colorado|Aurora|Aurora Town Center,Southlands,Tallyn's Reach
Colorado|Lakewood|Belmar,Green Mountain,Downtown Lakewood
Colorado|Littleton|Downtown Littleton,Ken Caryl
Connecticut|Hartford|Downtown Hartford,West End,Asylum Hill
Connecticut|New Haven|Downtown New Haven,East Rock,Wooster Square,Yale Area
Connecticut|Stamford|Downtown Stamford,Shippan,Springdale
Connecticut|Bridgeport|Downtown Bridgeport,Black Rock,Seaside Park
Connecticut|Greenwich|Downtown Greenwich,Old Greenwich,Cos Cob,Riverside
Connecticut|Norwalk|South Norwalk (SoNo),Rowayton,East Norwalk
Delaware|Wilmington|Downtown Wilmington,Trolley Square,Riverfront
Delaware|Dover|Downtown Dover,The Green
Delaware|Newark|Downtown Newark,University of Delaware Area
Delaware|Rehoboth Beach|Boardwalk,Downtown Rehoboth,Rehoboth Avenue
District of Columbia|Washington|Downtown DC,Georgetown,Dupont Circle,Capitol Hill,Adams Morgan,Foggy Bottom,Navy Yard,Logan Circle,U Street,Columbia Heights,Shaw
Florida|Miami|Downtown Miami,Brickell,Wynwood,Miami Beach,Coral Gables,Coconut Grove,Little Havana,Edgewater,Design District,Doral,Kendall,Aventura
Florida|Orlando|Downtown Orlando,Winter Park,Lake Nona,Dr. Phillips,Kissimmee,International Drive
Florida|Tampa|Downtown Tampa,Hyde Park,Ybor City,Channelside,Westshore,Carrollwood,Brandon
Florida|Jacksonville|Downtown Jacksonville,Riverside,San Marco,Jacksonville Beach,Mandarin
Florida|Fort Lauderdale|Las Olas,Downtown Fort Lauderdale,Victoria Park,Wilton Manors
Florida|St. Petersburg|Downtown St. Petersburg,Old Northeast,Snell Isle
Florida|Tallahassee|Downtown Tallahassee,Midtown,Railroad Square,Southwood
Florida|Naples|Old Naples,Fifth Avenue South,Third Street South,Pelican Bay
Florida|West Palm Beach|Downtown West Palm Beach,Clematis Street,Northwood,El Cid,Flamingo Park
Florida|Boca Raton|Downtown Boca Raton,Mizner Park,Boca West
Florida|Sarasota|Downtown Sarasota,Siesta Key,Lido Key,St. Armands Circle,Rosemary District
Florida|Gainesville|Downtown Gainesville,Midtown,University of Florida Area,Haile Plantation
Georgia|Atlanta|Downtown Atlanta,Midtown Atlanta,Buckhead,Virginia-Highland,Decatur,Old Fourth Ward,Inman Park,West End,Sandy Springs,Dunwoody
Georgia|Savannah|Historic District,Midtown Savannah,Ardsley Park,Tybee Island
Georgia|Augusta|Downtown Augusta,Summerville,Hill
Georgia|Athens|Downtown Athens,Five Points,Normaltown,Boulevard
Georgia|Alpharetta|Downtown Alpharetta,Avalon,Windward
Georgia|Marietta|Marietta Square,East Cobb
Georgia|Roswell|Historic Roswell,Canton Street,Crabapple
Hawaii|Honolulu|Waikiki,Downtown Honolulu,Kakaako,Ala Moana,Kailua,Hawaii Kai,Manoa,Kaimuki
Hawaii|Hilo|Downtown Hilo,Banyan Drive,Keaukaha
Hawaii|Kailua-Kona|Ali'i Drive,Downtown Kailua-Kona,Keauhou
Hawaii|Lahaina|Front Street,Kaanapali
Hawaii|Kahului|Downtown Kahului,Maui Lani
Idaho|Boise|Downtown Boise,North End,Eagle,Bench
Idaho|Meridian|Downtown Meridian,Eagle Road,Ten Mile
Idaho|Nampa|Downtown Nampa,Lake Lowell
Idaho|Coeur d'Alene|Downtown Coeur d'Alene,Fort Grounds
Idaho|Idaho Falls|Downtown Idaho Falls,Snake River Landing
Illinois|Chicago|The Loop,Lincoln Park,Wicker Park,Lakeview,River North,Gold Coast,Hyde Park,Logan Square,Bucktown,West Loop,South Loop,Pilsen,Andersonville,Uptown
Illinois|Naperville|Downtown Naperville,Riverwalk
Illinois|Evanston|Downtown Evanston,Northwestern University Area,Main-Dempster
Illinois|Aurora|Downtown Aurora,Fox Valley
Illinois|Springfield|Downtown Springfield,Lincoln Home Area
Illinois|Rockford|Downtown Rockford,Edgebrook
Illinois|Schaumburg|Woodfield,Town Square
Illinois|Joliet|Downtown Joliet,Joliet Historic District
Indiana|Indianapolis|Downtown Indianapolis,Broad Ripple,Fountain Square,Mass Ave,Carmel,Fishers
Indiana|Fort Wayne|Downtown Fort Wayne,Headwaters Park,Aboite
Indiana|Bloomington|Downtown Bloomington,Indiana University Area
Indiana|Evansville|Downtown Evansville,Haynie's Corner
Indiana|South Bend|Downtown South Bend,East Bank,Notre Dame Area
Indiana|West Lafayette|Purdue Area,Wabash Landing,Levee
Iowa|Des Moines|Downtown Des Moines,East Village,West Des Moines
Iowa|Cedar Rapids|Downtown Cedar Rapids,NewBo,Czech Village
Iowa|Iowa City|Downtown Iowa City,Pedestrian Mall,Northside
Iowa|Davenport|Downtown Davenport,Village of East Davenport
Iowa|Ames|Campustown,Downtown Ames,Iowa State University Area
Kansas|Wichita|Old Town Wichita,College Hill
Kansas|Overland Park|Downtown Overland Park,Corporate Woods,Prairiefire
Kansas|Kansas City|Strawberry Hill,Downtown Kansas City,Argentine
Kansas|Topeka|Downtown Topeka,College Hill,Westboro
Kansas|Lawrence|Downtown Lawrence,Massachusetts Street,University of Kansas Area
Kentucky|Louisville|Downtown Louisville,Highlands,NuLu,St. Matthews,Crescent Hill
Kentucky|Lexington|Downtown Lexington,Chevy Chase,Hamburg
Kentucky|Bowling Green|Downtown Bowling Green,Fountain Square,Western Kentucky University Area
Kentucky|Frankfort|Downtown Frankfort,Capital City
Kentucky|Covington|MainStrasse Village,Downtown Covington,Licking Riverside
Louisiana|New Orleans|French Quarter,Garden District,Marigny,Uptown,Mid-City,Bywater,Warehouse District,Lakeview
Louisiana|Baton Rouge|Downtown Baton Rouge,Mid City,Perkins Rowe
Louisiana|Lafayette|Downtown Lafayette,River Ranch,Oil Center
Louisiana|Shreveport|Downtown Shreveport,Highland,South Highlands
Louisiana|Lake Charles|Downtown Lake Charles,Prien Lake
Maine|Portland|Old Port,West End,East End
Maine|Bangor|Downtown Bangor,Bangor Waterfront
Maine|Augusta|Downtown Augusta,Capitol Area
Maine|Lewiston|Downtown Lewiston,Bates College Area
Maryland|Baltimore|Inner Harbor,Fells Point,Canton,Federal Hill,Mount Vernon,Hampden,Harbor East
Maryland|Annapolis|Historic Annapolis,Eastport,Naval Academy Area,Downtown Annapolis
Maryland|Bethesda|Downtown Bethesda,Bethesda Row,Woodmont Triangle
Maryland|Rockville|Rockville Town Center,King Farm,Twinbrook
Maryland|Silver Spring|Downtown Silver Spring,Woodside
Maryland|Columbia|Town Center,Wilde Lake,Harper's Choice
Maryland|Frederick|Downtown Frederick,Historic District
Massachusetts|Boston|Back Bay,Beacon Hill,South End,North End,Seaport,Fenway,Jamaica Plain,Charlestown,Dorchester,Allston-Brighton,Downtown Boston
Massachusetts|Cambridge|Harvard Square,Kendall Square,Central Square,Porter Square
Massachusetts|Worcester|Downtown Worcester,Shrewsbury Street,Canal District
Massachusetts|Springfield|Downtown Springfield,Forest Park,Sixteen Acres
Massachusetts|Somerville|Davis Square,Union Square,Assembly Row
Massachusetts|Quincy|Quincy Center,Wollaston,Marina Bay
Massachusetts|Newton|Newton Centre,Chestnut Hill,Newtonville,Waban
Michigan|Detroit|Downtown Detroit,Midtown Detroit,Corktown,Greektown,Indian Village,New Center
Michigan|Ann Arbor|Downtown Ann Arbor,Kerrytown,Burns Park
Michigan|Grand Rapids|Downtown Grand Rapids,East Hills,Eastown
Michigan|Lansing|Downtown Lansing,REO Town,Old Town Lansing
Michigan|Troy|Downtown Troy,Somerset Collection Area
Michigan|Royal Oak|Downtown Royal Oak,Farmers Market Area
Michigan|Traverse City|Downtown Traverse City,Old Mission Peninsula,Front Street
Minnesota|Minneapolis|Downtown Minneapolis,Uptown,Northeast Minneapolis,North Loop,Linden Hills
Minnesota|Saint Paul|Downtown Saint Paul,Summit Hill,Grand Avenue
Minnesota|Rochester|Downtown Rochester,Mayo Clinic Area,Soldiers Field
Minnesota|Duluth|Canal Park,Downtown Duluth,Lakeside
Minnesota|Bloomington|Mall of America Area,Normandale Lake
Minnesota|Edina|50th and France,Southdale,Grandview
Mississippi|Jackson|Downtown Jackson,Fondren
Mississippi|Gulfport|Downtown Gulfport,Gulfport Harbor
Mississippi|Biloxi|Downtown Biloxi,Back Bay
Mississippi|Hattiesburg|Downtown Hattiesburg,University of Southern Mississippi Area
Mississippi|Oxford|Oxford Square,University of Mississippi Area
Missouri|Kansas City|Downtown Kansas City,Country Club Plaza,Crossroads,Westport,Brookside
Missouri|St. Louis|Downtown St. Louis,Central West End,The Hill,Soulard,Clayton,Delmar Loop
Missouri|Springfield|Downtown Springfield,Walnut Street
Missouri|Columbia|Downtown Columbia,University of Missouri Area
Missouri|Independence|Independence Square,Truman Library Area
Montana|Billings|Downtown Billings,Rimrocks,West End
Montana|Missoula|Downtown Missoula,University District,Hip Strip
Montana|Bozeman|Downtown Bozeman,Main Street,Montana State University Area
Montana|Helena|Downtown Helena,Last Chance Gulch
Montana|Great Falls|Downtown Great Falls,Gibson Park
Nebraska|Omaha|Old Market,Dundee,Midtown Omaha,Benson,Aksarben
Nebraska|Lincoln|Haymarket,Downtown Lincoln
Nebraska|Bellevue|Old Town Bellevue,Offutt Air Force Base Area
Nebraska|Grand Island|Downtown Grand Island,Stuhr Museum Area
Nevada|Las Vegas|The Strip,Downtown Las Vegas,Summerlin,Henderson,Spring Valley,Paradise
Nevada|Reno|Downtown Reno,Midtown Reno,Sparks
Nevada|Henderson|Green Valley,Downtown Henderson,Water Street District,Anthem
Nevada|Carson City|Downtown Carson City,Capitol Complex
Nevada|North Las Vegas|Aliante,Downtown North Las Vegas
New Hampshire|Manchester|Downtown Manchester,Millyard,North End
New Hampshire|Nashua|Downtown Nashua,Main Street
New Hampshire|Concord|Downtown Concord,Penacook
New Hampshire|Portsmouth|Downtown Portsmouth,Market Square,Strawbery Banke
New Hampshire|Dover|Downtown Dover,Cocheco Waterfront
New Jersey|Newark|Downtown Newark,Ironbound
New Jersey|Jersey City|Downtown Jersey City,Journal Square,Hoboken Border,The Heights,Paulus Hook
New Jersey|Hoboken|Washington Street,Downtown Hoboken,Hoboken Waterfront
New Jersey|Princeton|Palmer Square,Nassau Street,Princeton University Area
New Jersey|Atlantic City|Boardwalk,Marina District,Inlet
New Jersey|Trenton|Downtown Trenton,Mill Hill
New Jersey|Paterson|Great Falls,Downtown Paterson
New Jersey|Edison|Menlo Park,Oak Tree Road
New Mexico|Albuquerque|Old Town,Nob Hill,Downtown Albuquerque,Northeast Heights
New Mexico|Santa Fe|Plaza,Canyon Road,Railyard
New Mexico|Las Cruces|Mesilla,Downtown Las Cruces,Mesquite Historic District
New Mexico|Rio Rancho|Enchanted Hills,Cabezon
New Mexico|Taos|Taos Plaza,Taos Pueblo,Ranchos de Taos
New York|New York City|Manhattan,Brooklyn,Queens,The Bronx,Staten Island,Upper East Side,Upper West Side,Harlem,Midtown,Chelsea,Greenwich Village,SoHo,Tribeca,Lower East Side,Williamsburg,Park Slope,Astoria,Long Island City,Flushing,DUMBO,Bushwick,Financial District
New York|Buffalo|Downtown Buffalo,Elmwood Village,Allentown,Hertel
New York|Rochester|Downtown Rochester,Park Avenue,South Wedge,Corn Hill
New York|Albany|Downtown Albany,Lark Street,Center Square
New York|Syracuse|Downtown Syracuse,Armory Square,Westcott
New York|Yonkers|Downtown Yonkers,Getty Square
New York|White Plains|Downtown White Plains,Battle Hill
New York|Ithaca|Downtown Ithaca,Collegetown,Cornell University Area
North Carolina|Charlotte|Uptown Charlotte,South End,NoDa,Plaza Midwood,Dilworth,Ballantyne,University City
North Carolina|Raleigh|Downtown Raleigh,Glenwood South,North Hills,Cameron Village
North Carolina|Durham|Downtown Durham,Ninth Street,Brightleaf
North Carolina|Greensboro|Downtown Greensboro,Fisher Park,Lindley Park,Southside
North Carolina|Asheville|Downtown Asheville,River Arts District,West Asheville
North Carolina|Chapel Hill|Franklin Street,University of North Carolina Area
North Carolina|Wilmington|Downtown Wilmington,Riverfront
North Carolina|Cary|Downtown Cary,Preston,MacGregor
North Dakota|Fargo|Downtown Fargo,North Fargo
North Dakota|Bismarck|Downtown Bismarck,Capitol Area
North Dakota|Grand Forks|Downtown Grand Forks,University of North Dakota Area
North Dakota|Minot|Downtown Minot,Minot Air Force Base Area
Ohio|Columbus|Downtown Columbus,Short North,German Village,Clintonville,Grandview Heights,Easton
Ohio|Cleveland|Downtown Cleveland,Ohio City,Tremont,University Circle,Lakewood
Ohio|Cincinnati|Downtown Cincinnati,Over-the-Rhine,Hyde Park,Mount Adams,Oakley
Ohio|Toledo|Downtown Toledo,Old West End,Uptown
Ohio|Akron|Downtown Akron,Highland Square,Merriman Valley
Ohio|Dayton|Oregon District,Downtown Dayton,University of Dayton Area
Ohio|Dublin|Historic Dublin,Bridge Street District,Muirfield Village
Oklahoma|Oklahoma City|Bricktown,Midtown OKC,Paseo,Nichols Hills,Edmond
Oklahoma|Tulsa|Downtown Tulsa,Brady Arts District,Cherry Street,Brookside
Oklahoma|Norman|Campus Corner,Downtown Norman,University of Oklahoma Area
Oklahoma|Broken Arrow|Rose District,Downtown Broken Arrow
Oklahoma|Stillwater|Downtown Stillwater,Oklahoma State University Area
Oregon|Portland|Downtown Portland,Pearl District,Alberta Arts,Hawthorne,Sellwood,Nob Hill,Lloyd District,Beaverton
Oregon|Eugene|Downtown Eugene,Whiteaker,South Eugene
Oregon|Salem|Downtown Salem,Capitol Area
Oregon|Bend|Downtown Bend,Old Mill District,Northwest Crossing
Oregon|Medford|Downtown Medford,Bear Creek
Oregon|Hillsboro|Downtown Hillsboro,Orenco,Tanasbourne
Pennsylvania|Philadelphia|Center City,Old City,Rittenhouse Square,Fishtown,Manayunk,University City,South Philly,Northern Liberties,Chestnut Hill
Pennsylvania|Pittsburgh|Downtown Pittsburgh,Shadyside,Squirrel Hill,Lawrenceville,Oakland,Strip District,South Side
Pennsylvania|Harrisburg|Downtown Harrisburg,Midtown Harrisburg,Riverfront
Pennsylvania|Allentown|Downtown Allentown,West End
Pennsylvania|Erie|Downtown Erie,Presque Isle Area
Pennsylvania|Lancaster|Downtown Lancaster,Central Market Area
Pennsylvania|State College|Downtown State College,Penn State University Area
Rhode Island|Providence|Downtown Providence,College Hill,Federal Hill,Fox Point
Rhode Island|Newport|Downtown Newport,Bellevue Avenue,Historic Hill
Rhode Island|Warwick|Apponaug,Conimicut,Warwick Mall Area
Rhode Island|Cranston|Garden City,Knightsville,Edgewood
South Carolina|Charleston|Downtown Charleston,Mount Pleasant,West Ashley,James Island,Folly Beach
South Carolina|Columbia|Five Points,Vista,Downtown Columbia
South Carolina|Greenville|Downtown Greenville,West End,Augusta Road
South Carolina|Myrtle Beach|Downtown Myrtle Beach,Broadway at the Beach,Market Common
South Carolina|Hilton Head Island|Sea Pines,Palmetto Dunes,Shipyard Plantation
South Carolina|Spartanburg|Downtown Spartanburg,Converse Heights
South Dakota|Sioux Falls|Downtown Sioux Falls
South Dakota|Rapid City|Downtown Rapid City,Rapid Valley
South Dakota|Pierre|Downtown Pierre,Capitol Area
South Dakota|Aberdeen|Downtown Aberdeen
Tennessee|Nashville|Downtown Nashville,The Gulch,East Nashville,12 South,Germantown,Midtown Nashville,Brentwood,Franklin
Tennessee|Memphis|Downtown Memphis,Midtown Memphis,Cooper-Young,Germantown,Collierville
Tennessee|Knoxville|Downtown Knoxville,Old City,Sequoyah Hills
Tennessee|Chattanooga|Downtown Chattanooga,North Shore,Southside
Tennessee|Clarksville|Downtown Clarksville,Austin Peay State University Area
Tennessee|Murfreesboro|Downtown Murfreesboro,MTSU Area
Texas|Houston|Downtown Houston,Galleria,Montrose,The Heights,River Oaks,Midtown Houston,Memorial,Katy,The Woodlands,Sugar Land,Pearland,Energy Corridor
Texas|Dallas|Downtown Dallas,Uptown Dallas,Deep Ellum,Oak Lawn,Highland Park,Bishop Arts,Lake Highlands,Preston Hollow
Texas|Austin|Downtown Austin,South Congress,East Austin,Zilker,Hyde Park,Domain,Round Rock,Cedar Park,Westlake
Texas|San Antonio|Downtown San Antonio,Pearl District,Alamo Heights,Stone Oak,Southtown,The Rim
Texas|Fort Worth|Downtown Fort Worth,Sundance Square,Cultural District,Stockyards
Texas|El Paso|Downtown El Paso,Kern Place,Sunset Heights,Upper Valley
Texas|Plano|Legacy West,Downtown Plano,Willow Bend
Texas|Arlington|Entertainment District,Downtown Arlington,Lake Arlington Area
Texas|Irving|Las Colinas,Downtown Irving
Texas|Frisco|The Star,Stonebriar,Frisco Square
Texas|McKinney|Historic Downtown McKinney,Craig Ranch
Texas|Corpus Christi|Downtown Corpus Christi,Padre Island,Bayfront
Texas|Lubbock|Downtown Lubbock,Depot District,Texas Tech University Area
Utah|Salt Lake City|Downtown Salt Lake,Sugar House,The Avenues,Capitol Hill,Millcreek
Utah|Provo|Downtown Provo,BYU Area
Utah|Park City|Old Town Park City,Deer Valley,Canyons Village
Utah|Ogden|Historic 25th Street,Downtown Ogden
Utah|St. George|Downtown St. George,Bloomington,Tonaquint
Utah|Lehi|Traverse Mountain,Thanksgiving Point
Utah|Orem|University Place,Downtown Orem
Vermont|Burlington|Church Street,Old North End,South End
Vermont|Montpelier|Downtown Montpelier
Vermont|Rutland|Downtown Rutland
Vermont|Stowe|Stowe Village,Mountain Road
Virginia|Richmond|Downtown Richmond,The Fan,Carytown,Scott's Addition,Church Hill
Virginia|Virginia Beach|Oceanfront,Town Center,Hilltop
Virginia|Arlington|Rosslyn,Clarendon,Crystal City,Ballston
Virginia|Alexandria|Old Town Alexandria,Del Ray
Virginia|Norfolk|Downtown Norfolk,Ghent,Ocean View,Freemason
Virginia|Charlottesville|Downtown Mall,University of Virginia Area,Belmont
Virginia|Fairfax|Old Town Fairfax,Fair Oaks,George Mason University Area
Virginia|Reston|Reston Town Center,Lake Anne
Washington|Seattle|Downtown Seattle,Capitol Hill,Ballard,Fremont,Queen Anne,South Lake Union,University District,Belltown,West Seattle,Bellevue
Washington|Spokane|Downtown Spokane,South Hill,Browne's Addition
Washington|Tacoma|Downtown Tacoma,Proctor,Stadium District
Washington|Bellevue|Downtown Bellevue,Old Bellevue,Bel-Red
Washington|Redmond|Downtown Redmond,Overlake,Education Hill
Washington|Kirkland|Downtown Kirkland,Juanita,Houghton
Washington|Vancouver|Downtown Vancouver,Vancouver Waterfront,Hazel Dell
Washington|Olympia|Downtown Olympia,Capitol Campus,Westside
West Virginia|Charleston|Downtown Charleston,East End,Kanawha City
West Virginia|Morgantown|Downtown Morgantown,WVU Area,Sunnyside
West Virginia|Huntington|Downtown Huntington,Marshall University Area,Ritter Park
West Virginia|Wheeling|Centre Market,Downtown Wheeling,Wheeling Island
Wisconsin|Milwaukee|Downtown Milwaukee,Third Ward,East Side,Bay View,Walker's Point,Wauwatosa
Wisconsin|Madison|Downtown Madison,Capitol Square,Monroe Street,Middleton
Wisconsin|Green Bay|Downtown Green Bay,Lambeau Field Area
Wisconsin|Kenosha|Downtown Kenosha,Harbor Park
Wisconsin|Appleton|Downtown Appleton,College Avenue
Wyoming|Cheyenne|Downtown Cheyenne,Depot District
Wyoming|Casper|Downtown Casper,Old Yellowstone District
Wyoming|Jackson|Jackson Town Square,Teton Village
Wyoming|Laramie|Downtown Laramie,University of Wyoming Area
`;

// Parse once: { state: [{ city, areas: [] }] }
export const US_CITIES = (() => {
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

export const US_STATES = Object.keys(US_CITIES);

// Cities for a state, in the shape the location UI already uses (A-Z).
// Curated cities (with local areas) come first in the merge; every other city
// from usAllCities.js is added after them with no areas (the area box then
// becomes a typing box).
export const getUsCities = (state) => {
  const curated = (US_CITIES[state] || []).map(c => ({
    name: c.city,
    slug: slugify(c.city),
    popular: false,
    localAreas: c.areas.map(a => ({ name: a, slug: slugify(a) }))
  }));
  const have = new Set(curated.map(c => c.name.toLowerCase()));
  const extra = (US_ALL_CITY_NAMES[state] || '')
    .split('|')
    .filter(name => name && !have.has(name.toLowerCase()))
    .map(name => ({ name, slug: slugify(name), popular: false, localAreas: [] }));
  return [...curated, ...extra].sort((a, b) => a.name.localeCompare(b.name));
};
