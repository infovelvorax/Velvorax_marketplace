import { slugify, normalizeIndianState, INDIA_STATES_DISTRICTS } from './indiaDistricts';

// ---------------------------------------------------------------------------
// India: State | District | City | local areas (comma separated, optional)
//
// HOW TO EXTEND: just add a line. The district must exist in indiaDistricts.js.
// Districts with no line here fall back to typing the city / area by hand.
// NOTE: well-known neighbourhoods are grouped under the city people think of
// them in (e.g. Gachibowli under Hyderabad), which can differ from the
// official revenue-district boundary.
// ---------------------------------------------------------------------------
const RAW = `
Telangana|Hyderabad|Hyderabad|Banjara Hills,Jubilee Hills,Gachibowli,Madhapur,Hitech City,Kondapur,Begumpet,Ameerpet,Somajiguda,Mehdipatnam,Tolichowki,Abids,Nampally,Charminar,Secunderabad
Telangana|Hyderabad|Secunderabad|Paradise,Bowenpally,Trimulgherry,Marredpally,Tarnaka,Sainikpuri
Telangana|Ranga Reddy|Shamshabad|
Telangana|Ranga Reddy|Rajendranagar|
Telangana|Ranga Reddy|Ibrahimpatnam|
Telangana|Ranga Reddy|Shadnagar|
Telangana|Medchal Malkajgiri|Kukatpally|KPHB Colony,Miyapur,Nizampet,Bachupally,Pragathi Nagar
Telangana|Medchal Malkajgiri|Uppal|Habsiguda,Nacharam,Boduppal
Telangana|Medchal Malkajgiri|Kompally|
Telangana|Medchal Malkajgiri|Malkajgiri|
Telangana|Hanumakonda|Hanamkonda|Subedari,Nakkalagutta,Balasamudram,Kakaji Colony
Telangana|Hanumakonda|Kazipet|
Telangana|Warangal|Warangal|Fort Warangal,Mulugu Road,Station Road
Telangana|Warangal|Narsampet|
Telangana|Karimnagar|Karimnagar|
Telangana|Karimnagar|Huzurabad|
Telangana|Nizamabad|Nizamabad|
Telangana|Nizamabad|Armoor|
Telangana|Nizamabad|Bodhan|
Telangana|Khammam|Khammam|
Telangana|Khammam|Madhira|
Telangana|Nalgonda|Nalgonda|
Telangana|Nalgonda|Miryalaguda|
Telangana|Mahabubnagar|Mahabubnagar|
Telangana|Mahabubnagar|Jadcherla|
Telangana|Adilabad|Adilabad|
Telangana|Sangareddy|Sangareddy|
Telangana|Sangareddy|Patancheru|
Telangana|Sangareddy|Zaheerabad|
Telangana|Medak|Medak|
Telangana|Siddipet|Siddipet|
Telangana|Siddipet|Gajwel|
Telangana|Suryapet|Suryapet|
Telangana|Suryapet|Kodad|
Telangana|Nirmal|Nirmal|
Telangana|Nirmal|Bhainsa|
Telangana|Jagitial|Jagtial|
Telangana|Peddapalli|Ramagundam|
Telangana|Peddapalli|Peddapalli|
Telangana|Mancherial|Mancherial|
Telangana|Bhadradri Kothagudem|Kothagudem|
Telangana|Bhadradri Kothagudem|Bhadrachalam|
Telangana|Yadadri Bhuvanagiri|Bhongir|
Telangana|Vikarabad|Vikarabad|
Telangana|Vikarabad|Tandur|
Telangana|Kamareddy|Kamareddy|
Karnataka|Bengaluru Urban|Bengaluru|Koramangala,Indiranagar,Whitefield,HSR Layout,Jayanagar,JP Nagar,Malleshwaram,Electronic City,BTM Layout,Marathahalli,Basavanagudi,Rajajinagar
Karnataka|Bengaluru Rural|Devanahalli|
Karnataka|Bengaluru Rural|Hoskote|
Karnataka|Mysuru|Mysuru|Vijayanagar,Kuvempunagar,Hebbal,Saraswathipuram,Jayalakshmipuram,Gokulam
Karnataka|Dharwad|Hubballi|Vidyanagar,Keshwapur,Gokul Road
Karnataka|Dharwad|Dharwad|Saptapur,Jayanagar
Karnataka|Dakshina Kannada|Mangaluru|Hampankatta,Kadri,Bejai,Kankanady,Surathkal
Karnataka|Belagavi|Belagavi|
Karnataka|Kalaburagi|Kalaburagi|
Karnataka|Ballari|Ballari|
Karnataka|Tumakuru|Tumakuru|
Karnataka|Shivamogga|Shivamogga|
Karnataka|Udupi|Udupi|
Tamil Nadu|Chennai|Chennai|T. Nagar,Adyar,Anna Nagar,Velachery,Mylapore,Nungambakkam,Besant Nagar,Guindy,Porur
Tamil Nadu|Coimbatore|Coimbatore|RS Puram,Gandhipuram,Saibaba Colony,Peelamedu,Race Course
Tamil Nadu|Madurai|Madurai|Anna Nagar,KK Nagar,Tallakulam,Goripalayam
Tamil Nadu|Tiruchirappalli|Tiruchirappalli|Srirangam,Thillai Nagar,Woraiyur
Tamil Nadu|Chengalpattu|Tambaram|
Tamil Nadu|Chengalpattu|Chengalpattu|
Tamil Nadu|Salem|Salem|
Tamil Nadu|Tirunelveli|Tirunelveli|
Tamil Nadu|Erode|Erode|
Tamil Nadu|Vellore|Vellore|
Tamil Nadu|Thanjavur|Thanjavur|
Tamil Nadu|Tiruppur|Tiruppur|
Maharashtra|Mumbai|Mumbai|Colaba,Fort,Dadar,Worli,Byculla,Lower Parel,Malabar Hill
Maharashtra|Mumbai Suburban|Andheri|Lokhandwala,Versova,Four Bungalows,Seven Bungalows
Maharashtra|Mumbai Suburban|Bandra|Bandra West,Bandra East,Khar,Santacruz
Maharashtra|Mumbai Suburban|Borivali|
Maharashtra|Mumbai Suburban|Powai|
Maharashtra|Pune|Pune|Kothrud,Baner,Viman Nagar,Hadapsar,Shivajinagar,Koregaon Park,Wakad,Hinjewadi,Aundh
Maharashtra|Pune|Pimpri-Chinchwad|
Maharashtra|Nagpur|Nagpur|Dharampeth,Sitabuldi,Sadar,Manish Nagar
Maharashtra|Nashik|Nashik|
Maharashtra|Thane|Thane|
Maharashtra|Thane|Kalyan|
Maharashtra|Chhatrapati Sambhajinagar|Aurangabad|
Maharashtra|Kolhapur|Kolhapur|
Maharashtra|Solapur|Solapur|
Delhi|New Delhi|New Delhi|Connaught Place,Chanakyapuri,India Gate,Lodhi Colony
Delhi|South|South Delhi|Saket,Hauz Khas,Vasant Kunj,Greater Kailash,Lajpat Nagar,Malviya Nagar
Delhi|West|West Delhi|Janakpuri,Rajouri Garden,Tilak Nagar,Punjabi Bagh
Delhi|East|East Delhi|Preet Vihar,Mayur Vihar,Laxmi Nagar
Delhi|North|North Delhi|Civil Lines,Kashmere Gate,Model Town
Andhra Pradesh|Visakhapatnam|Visakhapatnam|MVP Colony,Gajuwaka,Madhurawada,Dwaraka Nagar,Rushikonda
Andhra Pradesh|Ntr|Vijayawada|Benz Circle,Governorpet,Patamata,Labbipet
Andhra Pradesh|Guntur|Guntur|Brodipet,Arundelpet
Andhra Pradesh|Tirupati|Tirupati|
Andhra Pradesh|Kurnool|Kurnool|
Andhra Pradesh|Sri Potti Sriramulu Nellore|Nellore|
Andhra Pradesh|Kakinada|Kakinada|
Andhra Pradesh|East Godavari|Rajahmundry|
Andhra Pradesh|Ananthapuramu|Anantapur|
Kerala|Ernakulam|Kochi|Edappally,Kakkanad,Fort Kochi,Marine Drive,Panampilly Nagar
Kerala|Thiruvananthapuram|Thiruvananthapuram|Kowdiar,Pattom,Technopark,Vazhuthacaud
Kerala|Kozhikode|Kozhikode|
Kerala|Thrissur|Thrissur|
Gujarat|Ahmedabad|Ahmedabad|Navrangpura,Satellite,Bopal,Maninagar,Prahlad Nagar
Gujarat|Surat|Surat|Adajan,Vesu,Varachha
Gujarat|Vadodara|Vadodara|Alkapuri,Manjalpur
Gujarat|Rajkot|Rajkot|
Gujarat|Gandhinagar|Gandhinagar|
Rajasthan|Jaipur|Jaipur|Vaishali Nagar,Malviya Nagar,C-Scheme,Mansarovar
Rajasthan|Jodhpur|Jodhpur|
Rajasthan|Udaipur|Udaipur|
Rajasthan|Kota|Kota|
Uttar Pradesh|Lucknow|Lucknow|Hazratganj,Gomti Nagar,Aliganj,Indira Nagar
Uttar Pradesh|Gautam Buddha Nagar|Noida|Sector 18,Sector 62,Sector 137
Uttar Pradesh|Gautam Buddha Nagar|Greater Noida|
Uttar Pradesh|Ghaziabad|Ghaziabad|
Uttar Pradesh|Kanpur Nagar|Kanpur|
Uttar Pradesh|Varanasi|Varanasi|
Uttar Pradesh|Agra|Agra|
Uttar Pradesh|Prayagraj|Prayagraj|
West Bengal|Kolkata|Kolkata|Salt Lake,Park Street,Ballygunge,New Town,Behala
West Bengal|Howrah|Howrah|
West Bengal|Darjeeling|Siliguri|
West Bengal|Darjeeling|Darjeeling|
Haryana|Gurugram|Gurugram|DLF Phase 1,Golf Course Road,Sohna Road,Sector 29
Haryana|Faridabad|Faridabad|
Haryana|Panipat|Panipat|
Punjab|Ludhiana|Ludhiana|
Punjab|Amritsar|Amritsar|
Punjab|Jalandhar|Jalandhar|
Punjab|Patiala|Patiala|
Punjab|S.A.S Nagar|Mohali|
Chandigarh|Chandigarh|Chandigarh|Sector 17,Sector 22,Sector 35
Madhya Pradesh|Bhopal|Bhopal|
Madhya Pradesh|Indore|Indore|Vijay Nagar,Palasia
Madhya Pradesh|Gwalior|Gwalior|
Madhya Pradesh|Jabalpur|Jabalpur|
Bihar|Patna|Patna|
Odisha|Khordha|Bhubaneswar|
Odisha|Kataka|Cuttack|
Assam|Kamrup Metro|Guwahati|
Goa|North Goa|Panaji|
Goa|North Goa|Mapusa|
Goa|South Goa|Margao|
Goa|South Goa|Vasco da Gama|
Jharkhand|Ranchi|Ranchi|
Jharkhand|East Singhbum|Jamshedpur|
Chhattisgarh|Raipur|Raipur|
Uttarakhand|Dehradun|Dehradun|
Himachal Pradesh|Shimla|Shimla|
Jammu and Kashmir|Srinagar|Srinagar|
Jammu and Kashmir|Jammu|Jammu|
`;

// Parse once: { state: [{ district, city, areas: [] }] }
export const INDIA_CITIES = (() => {
  const out = {};
  RAW.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
    const [state, district, city, areas = ''] = line.split('|');
    const st = normalizeIndianState(state);
    if (!st || !(INDIA_STATES_DISTRICTS[st] || []).includes(district)) return; // ignore typos safely
    (out[st] = out[st] || []).push({
      district,
      city,
      areas: areas.split(',').map(a => a.trim()).filter(Boolean)
    });
  });
  return out;
})();

// Cities for a state, in the shape the location UI already uses
export const getCitiesForState = (stateName) =>
  (INDIA_CITIES[normalizeIndianState(stateName)] || []).map(c => ({
    name: c.city,
    slug: slugify(c.city),
    district: c.district,
    popular: false,
    localAreas: c.areas.map(a => ({ name: a, slug: slugify(a) }))
  }));
