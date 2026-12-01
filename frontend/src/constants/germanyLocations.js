// Germany: 16 states (Bundesländer) -> cities -> local areas (Stadtteile).
// English names are used where your picker already does (Bavaria, Munich, Cologne ...).
// Cities with an empty area list fall back to the free-text "Local Area" box.

const slugify = (s) =>
  String(s)
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// state -> { city: [areas] }.  Cities listed first in each state are shown as popular (★).
const DATA = {
  'Baden-Württemberg': {
    Stuttgart: ['Mitte', 'Bad Cannstatt', 'Vaihingen', 'Degerloch', 'Feuerbach', 'Möhringen', 'Zuffenhausen', 'Untertürkheim', 'Stuttgart-West', 'Stuttgart-Nord', 'Stuttgart-Ost', 'Stuttgart-Süd'],
    Karlsruhe: ['Innenstadt-Ost', 'Innenstadt-West', 'Durlach', 'Mühlburg', 'Oststadt', 'Südstadt', 'Weststadt', 'Nordstadt', 'Knielingen', 'Grötzingen'],
    Mannheim: ['Innenstadt', 'Jungbusch', 'Neckarstadt', 'Schwetzingerstadt', 'Lindenhof', 'Oststadt', 'Feudenheim', 'Waldhof', 'Käfertal', 'Sandhofen'],
    Freiburg: ['Altstadt', 'Wiehre', 'Herdern', 'Vauban', 'Stühlinger', 'Haslach', 'Littenweiler', 'Zähringen'],
    Heidelberg: ['Altstadt', 'Bergheim', 'Handschuhsheim', 'Neuenheim', 'Weststadt', 'Kirchheim', 'Rohrbach', 'Südstadt'],
    Ulm: ['Mitte', 'Söflingen', 'Wiblingen', 'Böfingen', 'Eselsberg'],
    Tübingen: ['Altstadt', 'Südstadt', 'Derendingen', 'Lustnau'],
    Heilbronn: [], Pforzheim: [], Reutlingen: [], Konstanz: [], 'Baden-Baden': [], 'Esslingen am Neckar': [],
    Ludwigsburg: [], Friedrichshafen: [], 'Villingen-Schwenningen': [], Göppingen: [], Sindelfingen: [],
    Böblingen: [], Offenburg: [], Aalen: [], 'Schwäbisch Hall': [], Lörrach: [], Rastatt: [], Waiblingen: [], Ravensburg: [],
  },
  Bavaria: {
    Munich: ['Altstadt-Lehel', 'Maxvorstadt', 'Schwabing', 'Haidhausen', 'Sendling', 'Neuhausen', 'Nymphenburg', 'Giesing', 'Bogenhausen', 'Au', 'Laim', 'Pasing', 'Milbertshofen', 'Ludwigsvorstadt', 'Isarvorstadt', 'Schwanthalerhöhe', 'Moosach'],
    Nuremberg: ['Altstadt', 'Gostenhof', 'St. Johannis', 'Südstadt', 'Gibitzenhof', 'Langwasser', 'Eibach'],
    Augsburg: ['Innenstadt', 'Lechhausen', 'Oberhausen', 'Haunstetten', 'Göggingen', 'Pfersee', 'Hochzoll'],
    Regensburg: ['Altstadt', 'Stadtamhof', 'Kumpfmühl', 'Prüfening', 'Königswiesen'],
    Würzburg: ['Altstadt', 'Frauenland', 'Heidingsfeld', 'Zellerau', 'Sanderau'],
    Ingolstadt: [], Fürth: [], Erlangen: [], Bayreuth: [], Bamberg: [], Landshut: [], Passau: [], Rosenheim: [],
    Kempten: [], Aschaffenburg: [], Memmingen: [], Freising: [], 'Garmisch-Partenkirchen': [], Berchtesgaden: [],
    Hof: [], Schweinfurt: [], Straubing: [], 'Neu-Ulm': [], Dachau: [], Lindau: [],
  },
  Berlin: {
    Berlin: ['Mitte', 'Kreuzberg', 'Friedrichshain', 'Prenzlauer Berg', 'Charlottenburg', 'Wilmersdorf', 'Schöneberg', 'Neukölln', 'Tempelhof', 'Steglitz', 'Spandau', 'Pankow', 'Lichtenberg', 'Treptow', 'Köpenick', 'Reinickendorf', 'Wedding', 'Moabit', 'Zehlendorf', 'Marzahn', 'Hellersdorf'],
  },
  Brandenburg: {
    Potsdam: ['Altstadt', 'Babelsberg', 'Nauener Vorstadt', 'Brandenburger Vorstadt', 'Potsdam West', 'Drewitz'],
    Cottbus: [], 'Brandenburg an der Havel': [], 'Frankfurt (Oder)': [], Oranienburg: [], Eberswalde: [], Falkensee: [],
    'Königs Wusterhausen': [], 'Bernau bei Berlin': [], Fürstenwalde: [], Neuruppin: [], Schwedt: [], Strausberg: [],
    Hennigsdorf: [], Eisenhüttenstadt: [], Forst: [], Luckenwalde: [], Senftenberg: [],
  },
  Bremen: {
    Bremen: ['Mitte', 'Schwachhausen', 'Neustadt', 'Vegesack', 'Findorff', 'Walle', 'Horn-Lehe', 'Hemelingen', 'Osterholz', 'Östliche Vorstadt'],
    Bremerhaven: ['Mitte', 'Lehe', 'Geestemünde', 'Leherheide', 'Surheide'],
  },
  Hamburg: {
    Hamburg: ['Altstadt', 'HafenCity', 'St. Pauli', 'Sternschanze', 'Altona', 'Eimsbüttel', 'Winterhude', 'Eppendorf', 'Barmbek', 'Rotherbaum', 'Harvestehude', 'Ottensen', 'Blankenese', 'Wandsbek', 'Bergedorf', 'Harburg', 'St. Georg', 'Uhlenhorst', 'Othmarschen', 'Poppenbüttel'],
  },
  Hesse: {
    Frankfurt: ['Innenstadt', 'Sachsenhausen', 'Bockenheim', 'Nordend', 'Westend', 'Bornheim', 'Höchst', 'Gallus', 'Ostend', 'Bahnhofsviertel', 'Rödelheim', 'Fechenheim'],
    Wiesbaden: ['Innenstadt', 'Biebrich', 'Sonnenberg', 'Dotzheim', 'Bierstadt', 'Erbenheim', 'Nordost'],
    Kassel: ['Mitte', 'Vorderer Westen', 'Wehlheiden', 'Bad Wilhelmshöhe', 'Harleshausen', 'Kirchditmold'],
    Darmstadt: ['Innenstadt', 'Bessungen', 'Martinsviertel', 'Eberstadt', 'Arheilgen', 'Kranichstein'],
    'Offenbach am Main': [], Hanau: [], Gießen: [], Marburg: [], Fulda: [], Rüsselsheim: [], 'Bad Homburg': [],
    Oberursel: [], Wetzlar: [], Bensheim: [], 'Limburg an der Lahn': [], 'Bad Nauheim': [], Dreieich: [], Langen: [], Rodgau: [],
  },
  'Lower Saxony': {
    Hanover: ['Mitte', 'List', 'Linden', 'Nordstadt', 'Südstadt', 'Kirchrode', 'Döhren', 'Herrenhausen', 'Bult', 'Oststadt', 'Calenberger Neustadt'],
    Braunschweig: ['Innenstadt', 'Östliches Ringgebiet', 'Südstadt', 'Riddagshausen', 'Querum'],
    Osnabrück: [], Oldenburg: [], Göttingen: [], Wolfsburg: [], Hildesheim: [], Salzgitter: [], Celle: [], Lüneburg: [],
    Delmenhorst: [], Wilhelmshaven: [], Emden: [], Cuxhaven: [], Goslar: [], Hameln: [], Nordhorn: [], Lingen: [],
    Stade: [], Peine: [], Norderney: [], Verden: [], Papenburg: [],
  },
  'Mecklenburg-Vorpommern': {
    Rostock: ['Altstadt', 'KTV', 'Warnemünde', 'Reutershagen', 'Südstadt', 'Evershagen', 'Lichtenhagen', 'Dierkow'],
    Schwerin: [], Neubrandenburg: [], Stralsund: [], Greifswald: [], Wismar: [], Güstrow: [], 'Waren (Müritz)': [],
    Neustrelitz: [], 'Bergen auf Rügen': [], Binz: [], Sassnitz: [], 'Ribnitz-Damgarten': [], 'Bad Doberan': [], Heringsdorf: [],
  },
  'North Rhine-Westphalia': {
    Cologne: ['Altstadt-Nord', 'Altstadt-Süd', 'Neustadt-Nord', 'Ehrenfeld', 'Nippes', 'Lindenthal', 'Deutz', 'Kalk', 'Mülheim', 'Rodenkirchen', 'Sülz', 'Porz', 'Chorweiler', 'Braunsfeld', 'Belgisches Viertel'],
    Düsseldorf: ['Altstadt', 'Carlstadt', 'Pempelfort', 'Oberkassel', 'Bilk', 'Flingern', 'Derendorf', 'Unterbilk', 'Gerresheim', 'Benrath', 'Kaiserswerth', 'Düsseltal', 'Friedrichstadt'],
    Dortmund: ['Innenstadt-Nord', 'Innenstadt-Ost', 'Innenstadt-West', 'Hörde', 'Brackel', 'Aplerbeck', 'Eving', 'Lütgendortmund', 'Kreuzviertel'],
    Essen: ['Stadtkern', 'Rüttenscheid', 'Kettwig', 'Werden', 'Borbeck', 'Steele', 'Altenessen', 'Kupferdreh'],
    Bonn: ['Altstadt', 'Beuel', 'Bad Godesberg', 'Poppelsdorf', 'Endenich', 'Kessenich', 'Südstadt'],
    Duisburg: [], Bochum: [], Wuppertal: [], Bielefeld: [], Münster: [], Gelsenkirchen: [], Mönchengladbach: [], Aachen: [],
    Krefeld: [], Oberhausen: [], Hagen: [], Hamm: [], 'Mülheim an der Ruhr': [], Leverkusen: [], Solingen: [], Neuss: [],
    Paderborn: [], Recklinghausen: [], Bottrop: [], Remscheid: [], Siegen: [], Moers: [], 'Bergisch Gladbach': [],
    Gütersloh: [], Iserlohn: [], Witten: [], Herne: [], Lünen: [], Marl: [], Minden: [], Dormagen: [], Ratingen: [],
    Lippstadt: [], Detmold: [], Troisdorf: [], Düren: [], Arnsberg: [], 'Castrop-Rauxel': [], Viersen: [], Bocholt: [],
  },
  'Rhineland-Palatinate': {
    Mainz: ['Altstadt', 'Neustadt', 'Oberstadt', 'Gonsenheim', 'Hechtsheim', 'Weisenau', 'Bretzenheim', 'Lerchenberg'],
    'Ludwigshafen am Rhein': [], Koblenz: [], Trier: [], Kaiserslautern: [], Worms: [], 'Neustadt an der Weinstraße': [],
    Speyer: [], 'Bad Kreuznach': [], 'Landau in der Pfalz': [], Pirmasens: [], Zweibrücken: [], Frankenthal: [],
    'Idar-Oberstein': [], Andernach: [], Neuwied: [], 'Bingen am Rhein': [], 'Bad Dürkheim': [], Cochem: [],
    Boppard: [], 'Bernkastel-Kues': [],
  },
  Saarland: {
    Saarbrücken: ['Mitte', 'St. Johann', 'Malstatt', 'Dudweiler', 'Burbach', 'Güdingen', 'Eschberg'],
    Neunkirchen: [], Homburg: [], Völklingen: [], Saarlouis: [], 'St. Ingbert': [], Merzig: [], 'St. Wendel': [],
    Dillingen: [], Blieskastel: [], Püttlingen: [],
  },
  Saxony: {
    Leipzig: ['Zentrum', 'Südvorstadt', 'Plagwitz', 'Connewitz', 'Gohlis', 'Lindenau', 'Schleußig', 'Reudnitz', 'Eutritzsch', 'Grünau', 'Waldstraßenviertel', 'Leutzsch'],
    Dresden: ['Altstadt', 'Neustadt', 'Blasewitz', 'Loschwitz', 'Pieschen', 'Striesen', 'Plauen', 'Cotta', 'Löbtau', 'Johannstadt', 'Klotzsche'],
    Chemnitz: ['Zentrum', 'Kaßberg', 'Sonnenberg', 'Gablenz', 'Hilbersdorf'],
    Zwickau: [], Plauen: [], Görlitz: [], Freiberg: [], Bautzen: [], Pirna: [], Meißen: [], Radebeul: [], Riesa: [],
    Hoyerswerda: [], Freital: [], Zittau: [], 'Annaberg-Buchholz': [], Döbeln: [],
  },
  'Saxony-Anhalt': {
    Magdeburg: ['Altstadt', 'Stadtfeld', 'Sudenburg', 'Buckau', 'Neue Neustadt', 'Cracau', 'Olvenstedt'],
    'Halle (Saale)': ['Altstadt', 'Giebichenstein', 'Neustadt', 'Paulusviertel', 'Südstadt', 'Trotha'],
    'Dessau-Roßlau': [], Wittenberg: [], Halberstadt: [], Stendal: [], 'Bitterfeld-Wolfen': [], Naumburg: [],
    Weißenfels: [], Merseburg: [], Quedlinburg: [], Wernigerode: [], Sangerhausen: [], Bernburg: [], Aschersleben: [],
    Schönebeck: [], Zeitz: [],
  },
  'Schleswig-Holstein': {
    Kiel: ['Altstadt', 'Vorstadt', 'Ravensberg', 'Düsternbrook', 'Gaarden', 'Holtenau', 'Schreventeich'],
    Lübeck: ['Altstadt', 'St. Lorenz', 'St. Gertrud', 'Travemünde', 'Kücknitz'],
    Flensburg: [], Neumünster: [], Norderstedt: [], Elmshorn: [], Pinneberg: [], Itzehoe: [], Wedel: [], Ahrensburg: [],
    Husum: [], Rendsburg: [], 'Henstedt-Ulzburg': [], Reinbek: [], 'Bad Oldesloe': [], Heide: [], Schleswig: [],
    Eckernförde: [], Westerland: [], Geesthacht: [], 'Bad Segeberg': [], Meldorf: [],
  },
  Thuringia: {
    Erfurt: ['Altstadt', 'Andreasvorstadt', 'Brühlervorstadt', 'Johannesvorstadt', 'Löbervorstadt', 'Ilversgehofen', 'Melchendorf', 'Daberstedt'],
    Jena: ['Zentrum', 'Lobeda', 'Winzerla', 'Wenigenjena', 'Burgau'],
    Gera: [], Weimar: [], Gotha: [], Eisenach: [], Nordhausen: [], Suhl: [], Altenburg: [], Mühlhausen: [],
    Arnstadt: [], Ilmenau: [], Saalfeld: [], Sonneberg: [], Meiningen: [], Rudolstadt: [], Greiz: [], Apolda: [],
  },
};

const POPULAR_PER_STATE = 3; // first N cities of every state get the ★

export const germanyLocations = {
  countryName: 'Germany',
  countryCode: 'DE',
  currency: 'EUR',
  currencySymbol: '€',
  regions: Object.keys(DATA)
    .sort((a, b) => a.localeCompare(b, 'en'))
    .map((stateName) => {
      const cities = Object.entries(DATA[stateName]).map(([cityName, areas], idx) => {
        const city = {
          name: cityName,
          slug: slugify(cityName),
          popular: idx < POPULAR_PER_STATE && areas.length > 0,
        };
        if (areas.length) city.localAreas = areas.map((a) => ({ name: a, slug: slugify(a) }));
        return city;
      });
      return { name: stateName, slug: slugify(stateName), cities };
    }),
};


// ---- Same exports as the other country files (used by locationCatalogues.js) ----
export const GERMANY_STATES = germanyLocations.regions.map((r) => r.name);

export const getGermanyCities = (regionName) => {
  const region = germanyLocations.regions.find((r) => r.name === regionName);
  return region ? region.cities : [];
};

export default germanyLocations;
