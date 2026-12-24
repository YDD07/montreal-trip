// Shared trip data for index.html (itinerary) and plan.html (plan & bookings)
const CAP = 850;
const HOTEL_TOTAL = 725.63;              // booked room total, 3 nights
const PARK_TOTAL = 60;                   // ProPark lot, 2055 Rue Peel, $60 for the whole stay
const HOTEL_PP = (HOTEL_TOTAL + PARK_TOTAL)/2;
const RENTAL_TOTAL = 247.42;             // rental car, Pearson Dec 26 8:30 AM to Dec 29 9:00 PM (booked)
const GAS_TOTAL = 200;                   // gas budget for the round trip
const MISC_PP = 13;                      // metro and misc per person
const FIXED = GAS_TOTAL/2 + RENTAL_TOTAL/2 + MISC_PP + HOTEL_PP; // per person

// cost = per person, CAD
const plan = [
  { id:"hotel", title:"Hotel (booked)", sub:"Sat Dec 26 to Tue Dec 29 · 3 nights", fixed:"", html:true, slots:[] },
  { id:"d1", title:"Sat Dec 26", sub:"Drive day · Quartier des spectacles", fixed:"8:30 AM rental pickup at Pearson · lunch in Kingston · gas in Cornwall · ~3:30 PM arrive at the hotel.",
    slots:[
      { id:"d1pm", label:"Afternoon · 4:00 PM", locked:true, opts:[
        {id:"market", t:"Great Christmas Market + LUMINO light festival", d:"Both are on Place des Festivals and the Quartier des spectacles, side by side. Walk the 40 artisan chalets with mulled wine, then stay for LUMINO's free outdoor light installations once it gets dark (around 4:30 PM). Free skating rink at Esplanade Tranquille right there.", cost:0, tags:["Free","Market open to 10 PM Sat"]}
      ]},
      { id:"d1treat", label:"Before dinner · 7:00 PM", opts:[
        {id:"icono1", t:"Iconoglace (Clark St)", d:"Montreal's most hyped soft-serve shop, right across from Esplanade Tranquille, 2 min from the market. Open until 10 PM.", cost:9, tags:["2 min from the market"]},
        {id:"brasseurs1", t:"3 Brasseurs: seasonal beer", d:"Brewpub with house beers and a seasonal pint. Several downtown locations near the Quartier des spectacles.", cost:20, tags:["Drinks"]},
        {id:"skip1", t:"Head back to the hotel and get ready", d:"Rest up before the 8:45 dinner.", cost:0, tags:[]}
      ]},
      { id:"d1din", label:"Dinner · 8:45 PM", locked:true, opts:[
        {id:"figata", t:"Figata (Saint-Henri)", d:"Booked. Lively Italian restaurant and bar: fresh pasta, polpette and cocktails, known for big portions at fair prices.", cost:60, tags:["Booked 8:45 PM","Estimate incl. tax and tip"]}
      ]},
      { id:"d1night", label:"Late night · 10:45 PM", opts:[
        {id:"none", t:"Early night", d:"Long drive today. Save energy for Sunday.", cost:0, tags:[]},
        {id:"julep", t:"Late-night Orange Julep run", d:"The giant orange on Décarie, a Montreal icon. Creamy orange drink, poutine, hot dogs. Open late, takeout only.", cost:12, tags:["Open late","Drive"]},
        {id:"palazo", t:"Nightclub: Palazo", d:"High-energy club on Saint-Laurent with themed parties and tables. Guestlist or tables: 514-458-8088.", cost:45, tags:["Cover + drinks, estimate","Confirm it's open"]},
        {id:"muzique", t:"Nightclub: Muzique", d:"Posh downtown club with 2 dance floors and DJs.", cost:50, tags:["Cover + drinks, estimate","Dress code"]},
        {id:"voute", t:"Nightclub: La Voûte (Old Montreal)", d:"Club inside the old bank vault of Montreal's first skyscraper.", cost:45, tags:["Cover + drinks, estimate","Dress code"]},
        {id:"crescent", t:"Bar hop on Crescent Street", d:"Downtown's main strip of bars, 6 min walk from the hotel.", cost:35, tags:["Drinks, estimate"]}
      ]}
    ]},
  { id:"d2", title:"Sun Dec 27", sub:"Mile End · Mount Royal · Oratory", fixed:"Everything today runs north to south across the mountain, so you drive one short loop: Mile End, then Mount Royal, then the Oratory, then dinner.",
    slots:[
      { id:"d2bfast", label:"Breakfast · 9:00 AM", opts:[
        {id:"fairmount", t:"Fairmount Bagel", d:"Open 24/7. Grab a warm bag of sesame bagels and eat them straight out of the bag.", cost:8, tags:["Cheap","Iconic"]},
        {id:"stviateur", t:"St-Viateur Bagel", d:"The other legendary bagel shop, 3 min walk from Café Olimpico.", cost:8, tags:["Cheap","Iconic"]},
        {id:"arthurs2", t:"Arthur's Nosh Bar (brunch, Saint-Henri)", d:"Famous brunch: cottage cheese pancakes and latkes. Lines can be long and it's pricier, so go early. Opens 9 AM.", cost:40, tags:["Brunch","Get there at opening"]}
      ]},
      { id:"d2coffee", label:"Coffee · 10:00 AM", opts:[
        {id:"olimpico", t:"Café Olimpico: get the Remix", d:"Mile End institution. Order the signature Remix (people call it liquid tiramisu) and an almond croissant.", cost:12, tags:["Must try"]},
        {id:"skip2", t:"Skip coffee", d:"", cost:0, tags:[]}
      ]},
      { id:"d2am", label:"Morning · 10:30 AM", locked:true, opts:[
        {id:"mileend", t:"Mile End stroll + vintage shopping at RUSE", d:"Walk St-Viateur and Saint-Laurent. RUSE (5141 Saint-Laurent) is a sleek designer consignment and vintage shop; Seconde is a few doors up. Everything here is within a 10 min walk.", cost:0, tags:["Free to browse","All walkable"]}
      ]},
      { id:"d2lunch", label:"Lunch · 1:00 PM", opts:[
        {id:"schwartz", t:"Schwartz's Deli", d:"Legendary smoked meat sandwich. 5 min drive down Saint-Laurent from Mile End.", cost:28, tags:["Iconic"]},
        {id:"banquise", t:"La Banquise (poutine)", d:"Poutine institution since 1968, open 24h. 8 min drive from Mile End.", cost:23, tags:["Cheap and fun"]},
        {id:"icono2", t:"Iconoglace Mile End (treat instead of lunch)", d:"50 Laurier W, right in Mile End. Pair it with leftover bagels.", cost:9, tags:["Cheap"]}
      ]},
      { id:"d2pm", label:"Afternoon · 2:30 PM", locked:true, opts:[
        {id:"mountoratory", t:"Mount Royal lookout + Saint Joseph's Oratory", d:"Drive up to the Mount Royal parking (about 10 min), walk 10 min to the Kondiaronk Belvedere for the classic skyline photo. Then it's a 7 min drive to Saint Joseph's Oratory: free entry, huge dome, city views from the steps, nativity scene exhibit until 4:30 PM.", cost:5, tags:["Free entry","Parking ~$5"]}
      ]},
      { id:"d2din", label:"Dinner · 7:30 PM", opts:[
        {id:"mano", t:"Mano Cornuto (Griffintown)", d:"Casual Italian with a big following: focaccia sandwiches, pesto pasta, burrata, tiramisu. Takes reservations.", cost:40, tags:["Good value","Reserve"]},
        {id:"thali", t:"Thali Cuisine Indienne", d:"Big Indian thali platters near Guy-Concordia, 15 min walk from the hotel.", cost:20, tags:["Cheap","Near hotel"]},
        {id:"brasseurs2", t:"3 Brasseurs", d:"Brewpub food (flammekueche, burgers) with seasonal beer. Walkable from the hotel.", cost:35, tags:["Mid-range"]},
        {id:"lexpress", t:"L'Express", d:"Classic Parisian bistro, checkerboard floor, mains around the low $30s.", cost:58, tags:["Mid-range","Call to book"]}
      ]}
    ]},
  { id:"d3", title:"Mon Dec 28", sub:"Old Montreal · Old Port · downtown", fixed:"Park once near Old Montreal (or take a 10 min Uber) and do the whole morning on foot. Note: the Fine Arts Museum is closed Mondays, so it's on Tuesday.",
    slots:[
      { id:"d3bfast", label:"Breakfast · 9:00 AM", opts:[
        {id:"cafe3", t:"Coffee and croissants near the hotel", d:"Quick and cheap on Sherbrooke or Peel.", cost:10, tags:["Cheap","Near hotel"]},
        {id:"arthurs3", t:"Arthur's Nosh Bar (brunch)", d:"Saint-Henri, 12 min drive. Go right at opening to skip the line.", cost:40, tags:["Brunch"]},
        {id:"olive", t:"Olive et Gourmando (Old Montreal)", d:"Famous café right where your morning starts. Great breakfast sandwiches.", cost:30, tags:["In Old Montreal"]}
      ]},
      { id:"d3am", label:"Morning · 10:00 AM", locked:true, opts:[
        {id:"oldmtl", t:"Old Montreal + Old Port + Notre-Dame Basilica", d:"Walk Place d'Armes (Notre-Dame Basilica's front), rue Saint-Paul, Place Jacques-Cartier and Bonsecours Market, then down to the Old Port waterfront. All within a 15 min walk of each other.", cost:0, tags:["Free","All walkable"]}
      ]},
      { id:"d3wheel", label:"Late morning · 11:30 AM", opts:[
        {id:"wheel", t:"La Grande Roue de Montréal", d:"Heated observation wheel at the Old Port, 5 min walk from Place Jacques-Cartier. Best views of the river and skyline.", cost:34, tags:["Views"]},
        {id:"notredame", t:"Notre-Dame Basilica (inside)", d:"See the blue and gold interior in daylight. Skip if you're doing AURA tonight.", cost:16, tags:["Ticket"]},
        {id:"skip3", t:"Keep wandering Old Montreal", d:"", cost:0, tags:["Free"]}
      ]},
      { id:"d3lunch", label:"Lunch · 1:00 PM", opts:[
        {id:"manol", t:"Mano Cornuto (Griffintown)", d:"10 min drive or 20 min walk from the Old Port. Focaccia sandwiches and pasta at fair prices.", cost:30, tags:["Good value"]},
        {id:"timeoutl", t:"Time Out Market", d:"Food hall in the Eaton Centre, lots of dishes under $20.", cost:23, tags:[]},
        {id:"ciccio", t:"Ciccio's", d:"Affordable Italian comfort food downtown.", cost:25, tags:["Good value"]}
      ]},
      { id:"d3pm", label:"Afternoon · 2:30 PM", opts:[
        {id:"effigy", t:"Downtown + Effigy Photo Booth", d:"Walk Sainte-Catherine and the Underground City for Boxing Week, and hit the Effigy photo booth for a strip of pics. I couldn't confirm its exact address, so check it on the map first.", cost:10, tags:["Cheap","Check location"]},
        {id:"biodome3", t:"Biodôme", d:"Five ecosystems under one roof at Olympic Park. 18 min drive.", cost:26, tags:["Buy tickets online"]},
        {id:"tubing", t:"Snow tubing at Saint-Sauveur", d:"1 hour north. Only works if you skip the Old Montreal lunch and leave by noon.", cost:55, tags:["Drive ~1 hr"]},
        {id:"bota", t:"Bota Bota floating spa", d:"Nordic spa on a boat at the Old Port. 18+.", cost:105, tags:["Splurge","Book ahead"]},
        {id:"resthotel", t:"Rest at the hotel", d:"", cost:0, tags:["Free"]}
      ]},
      { id:"d3eve", label:"Evening · 6:00 PM", opts:[
        {id:"lumino2", t:"LUMINO at night (round 2)", d:"Free light installations across the Quartier des spectacles, 18 min walk from the hotel.", cost:0, tags:["Free"]},
        {id:"aura", t:"AURA at Notre-Dame Basilica", d:"Light and music show inside the basilica.", cost:39, tags:["Book ahead"]}
      ]},
      { id:"d3din", label:"Dinner · 8:00 PM", opts:[
        {id:"banquise3", t:"La Banquise", d:"Poutine institution, open 24h.", cost:23, tags:["Cheap and fun"]},
        {id:"brasseurs3", t:"3 Brasseurs", d:"Brewpub food and seasonal beer, walkable from the hotel.", cost:35, tags:["Mid-range"]},
        {id:"thali3", t:"Thali Cuisine Indienne", d:"Big thali platters, 15 min walk from the hotel.", cost:20, tags:["Cheap"]},
        {id:"monarque3", t:"Monarque (Old Montreal)", d:"Grand French dining room. The one optional splurge.", cost:110, tags:["Splurge","Reserve"]}
      ]}
    ]},
  { id:"d4", title:"Tue Dec 29", sub:"Museum · Royalmount · drive home", fixed:"Breakfast, check out, then everything today is on the way out of the city. Car back at Pearson by 9:00 PM.",
    slots:[
      { id:"d4am", label:"Morning · 10:00 AM", opts:[
        {id:"mmfa", t:"Montreal Museum of Fine Arts", d:"4 min walk from the hotel (1380 Sherbrooke W). The big Chiharu Shiota exhibition is on until Feb 14. Closed Mondays, open Tuesday.", cost:31, tags:["4 min walk","Free if 25 or under (check)"]},
        {id:"shop4", t:"Downtown shopping on Sainte-Catherine", d:"Boxing Week sales, 5 min walk from the hotel.", cost:0, tags:["Free"]}
      ]},
      { id:"d4out", label:"On the way out · 12:30 PM", opts:[
        {id:"both4", t:"Royalmount latte + Orange Julep", d:"Royalmount mall is right off Décarie and the 40, on your way out of the city: try the latte at Café à La Table (Level 2), then the Orange Julep is 5 min away.", cost:25, tags:["On the way out"]},
        {id:"royal4", t:"Royalmount: Café à La Table latte", d:"Coffee and matcha spot on Level 2 of Royalmount. 15 min drive from the hotel, right on the way out.", cost:10, tags:["On the way out"]},
        {id:"julep4", t:"Orange Julep only", d:"The giant orange on Décarie, on the way out.", cost:15, tags:["Iconic"]}
      ]},
      { id:"d4road", label:"Road dinner · ~5:00 PM", locked:true, opts:[
        {id:"roaddin", t:"Dinner stop in Kingston", d:"About halfway home. Leaves plenty of time to fill the tank and return the car by 9 PM.", cost:20, tags:[]}
      ]}
    ]}
];

const ART = (()=>{
  const g=(a,b)=>`<defs><linearGradient id="G" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100" height="100" fill="url(#G)"/>`;
  const win=(x,y,w,h,c="#ffd76a")=>{let s="";for(let i=x;i<x+w;i+=6)for(let j=y;j<y+h;j+=7)s+=`<rect x="${i}" y="${j}" width="3" height="4" fill="${c}" opacity="${(i*j)%3?0.9:0.35}"/>`;return s;};
  const snow=`<rect y="86" width="100" height="14" fill="#f4f7fb"/>`;
  const stars=`<circle cx="15" cy="15" r="1" fill="#fff"/><circle cx="80" cy="12" r="1.2" fill="#fff"/><circle cx="60" cy="25" r=".8" fill="#fff"/><circle cx="30" cy="30" r=".8" fill="#fff"/>`;
  const k={
    icecream:g("#ffd6e7","#fff0f6")+`<polygon points="38,56 62,56 50,92" fill="#d9a066"/><path d="M40 60 L60 60 M42 68 L58 68 M44 76 L56 76" stroke="#b07a43"/><circle cx="50" cy="46" r="15" fill="#fff6e8"/><path d="M36 46 q14 -22 28 0" fill="#ffb3c7"/><path d="M42 30 q8 -14 16 0 q-8 6 -16 0" fill="#fff6e8"/><circle cx="58" cy="40" r="2" fill="#e53935"/>`,
    coffee:g("#f3e4d0","#e2c9a6")+`<rect x="30" y="44" width="34" height="34" rx="6" fill="#fff"/><path d="M64 52 h6 a6 6 0 0 1 0 14 h-6" stroke="#fff" stroke-width="4" fill="none"/><rect x="33" y="47" width="28" height="8" fill="#7a4a24"/><path d="M40 36 q4 -6 0 -12 M50 36 q4 -6 0 -12" stroke="#7a4a24" stroke-width="2" fill="none" opacity=".6"/><ellipse cx="47" cy="82" rx="26" ry="4" fill="#c8a57e"/>`,
    shop:g("#efe6f7","#d9c8ee")+`<rect x="14" y="40" width="72" height="48" fill="#fff"/><rect x="14" y="30" width="72" height="12" fill="#2d2d2d"/><text x="50" y="39" font-size="8" fill="#fff" text-anchor="middle" font-family="Arial" font-weight="700">VINTAGE</text><line x1="24" y1="50" x2="76" y2="50" stroke="#888"/><path d="M30 50 v8 l-6 18 h16 l-6 -18z" fill="#c0392b"/><path d="M50 50 v8 l-7 18 h14 l-7 -18z" fill="#2e86c1"/><path d="M70 50 v8 l-6 18 h12 l-6 -18z" fill="#f1c40f"/>`,
    museum:g("#e9eef5","#cfd9e6")+`<polygon points="12,40 50,18 88,40" fill="#8a96a8"/><rect x="14" y="40" width="72" height="6" fill="#a7b2c2"/>`+[20,34,48,62,76].map(x=>`<rect x="${x}" y="46" width="6" height="34" fill="#fff"/>`).join("")+`<rect x="10" y="80" width="80" height="6" fill="#8a96a8"/><rect y="86" width="100" height="14" fill="#f4f7fb"/>`,
    photo:g("#2b2b3a","#45455c")+`<rect x="30" y="16" width="40" height="72" rx="3" fill="#fff"/>`+[0,1,2,3].map(i=>`<rect x="34" y="${20+i*17}" width="32" height="14" fill="${["#f8b4c0","#a0d8ef","#ffe08a","#b8e0b0"][i]}"/><circle cx="${44+i%2*12}" cy="${27+i*17}" r="3" fill="#333" opacity=".5"/>`).join(""),
    hotel:g("#1e2a4a","#3b4a7a")+stars+`<rect x="28" y="28" width="44" height="62" fill="#2a2f45"/>`+win(32,33,38,50)+`<rect x="44" y="78" width="12" height="12" fill="#c9a24a"/>`+snow,
    market:g("#14213d","#2c3e70")+stars+`<path d="M0 30 Q25 40 50 30 T100 30" stroke="#ffd76a" stroke-width="1" fill="none" stroke-dasharray="1 4"/>`+[8,38,68].map(x=>`<polygon points="${x},62 ${x+12},48 ${x+24},62" fill="#b3261e"/><rect x="${x+2}" y="62" width="20" height="24" fill="#8a5a2b"/><rect x="${x+6}" y="68" width="12" height="8" fill="#ffd76a"/>`).join("")+snow,
    foodhall:g("#f6c177","#e08a4f")+`<ellipse cx="50" cy="68" rx="34" ry="10" fill="#fff"/><path d="M22 60 Q50 96 78 60 Z" fill="#fff"/><circle cx="42" cy="58" r="6" fill="#4a8f3a"/><circle cx="55" cy="56" r="7" fill="#d9534f"/><circle cx="62" cy="61" r="5" fill="#f2c94c"/><rect x="72" y="20" width="3" height="40" fill="#5b4636" transform="rotate(20 73 40)"/><rect x="78" y="20" width="3" height="40" fill="#5b4636" transform="rotate(20 79 40)"/>`,
    skyline:g("#ff9a6b","#3b2a5a")+`<circle cx="75" cy="30" r="9" fill="#ffe2a8" opacity=".8"/>`+[[5,55,14],[20,40,12],[33,22,16],[50,48,12],[63,35,14],[78,52,16]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${100-y}" fill="#1d1b33"/>`+win(x+2,y+4,w-3,96-y)).join("")+`<polygon points="33,22 41,12 49,22" fill="#1d1b33"/>`,
    club:g("#2b0a3d","#120419")+`<polygon points="50,30 10,100 25,100" fill="#ff4fd8" opacity=".35"/><polygon points="50,30 90,100 75,100" fill="#4fd8ff" opacity=".35"/><polygon points="50,30 45,100 58,100" fill="#ffe14f" opacity=".3"/><line x1="50" y1="0" x2="50" y2="16" stroke="#aaa"/><circle cx="50" cy="28" r="12" fill="#c9ccd6"/><path d="M38 28h24M50 16v24M41 21h18M41 35h18" stroke="#8a8fa0" stroke-width=".8"/>`,
    bar:g("#0f172a","#1e293b")+`<rect x="8" y="30" width="38" height="70" fill="#334155"/><rect x="54" y="22" width="40" height="78" fill="#3f4b63"/><rect x="12" y="38" width="30" height="10" rx="3" fill="none" stroke="#ff5ea8" stroke-width="2"/><rect x="58" y="32" width="32" height="10" rx="3" fill="none" stroke="#5ef2ff" stroke-width="2"/>`+win(12,56,30,30)+win(58,50,32,36)+snow,
    orange:g("#9fd3ff","#e8f5ff")+`<rect x="44" y="70" width="12" height="16" fill="#7a5230"/><circle cx="50" cy="46" r="28" fill="#f28c1b"/><circle cx="42" cy="38" r="8" fill="#f9b45c" opacity=".7"/><rect x="34" y="50" width="32" height="8" fill="#fff"/><text x="50" y="56.5" font-size="6" text-anchor="middle" fill="#f28c1b" font-family="Arial" font-weight="700">JULEP</text>`+snow,
    mountain:g("#8ec5ff","#dff0ff")+`<path d="M0 70 Q30 30 55 45 T100 55 V100 H0Z" fill="#5f7d5a"/><path d="M0 80 Q40 55 100 72 V100 H0Z" fill="#7c9a6f"/><rect x="56" y="22" width="2" height="22" fill="#555"/><rect x="51" y="28" width="12" height="2" fill="#555"/>`+[[10,74,6],[18,68,7],[27,72,6],[36,64,8],[46,70,6]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${100-y}" fill="#2f3b52"/>`).join("")+`<rect y="92" width="100" height="8" fill="#f4f7fb"/>`,
    oratory:g("#b9d8f5","#eef6ff")+`<rect x="22" y="58" width="56" height="28" fill="#c8bfae"/><rect x="40" y="40" width="20" height="20" fill="#c8bfae"/><path d="M30 58 Q50 18 70 58Z" fill="#5f9e8f"/><rect x="47" y="20" width="6" height="8" fill="#5f9e8f"/><rect x="49.2" y="12" width="1.6" height="8" fill="#555"/><rect x="47" y="14" width="6" height="1.4" fill="#555"/>`+[30,38,46,54,62].map(x=>`<rect x="${x}" y="66" width="4" height="14" fill="#9c917f"/>`).join("")+`<rect x="14" y="86" width="72" height="3" fill="#ddd"/><rect x="10" y="89" width="80" height="3" fill="#eee"/>`+`<rect y="92" width="100" height="8" fill="#f4f7fb"/>`,
    biodome:g("#0f3d3e","#145c4a")+`<path d="M10 86 Q50 20 90 86Z" fill="#a8e6cf" opacity=".25" stroke="#a8e6cf"/><path d="M30 86 Q50 38 70 86" stroke="#a8e6cf" fill="none" opacity=".6"/><path d="M20 86 C22 70 30 64 34 60" stroke="#3fae6a" stroke-width="4" fill="none"/><circle cx="34" cy="58" r="8" fill="#3fae6a"/><circle cx="26" cy="64" r="6" fill="#2e8b57"/><ellipse cx="66" cy="76" rx="6" ry="9" fill="#111"/><ellipse cx="66" cy="78" rx="4" ry="6" fill="#fff"/><circle cx="66" cy="66" r="4" fill="#111"/><polygon points="66,67 70,68 66,69" fill="#f2a900"/><rect y="86" width="100" height="14" fill="#2a6f97"/>`,
    tubing:g("#a7d3ff","#e9f4ff")+`<path d="M0 40 L100 90 V100 H0Z" fill="#f4f7fb"/><path d="M0 40 L100 90" stroke="#cfdcea" stroke-width="2"/><ellipse cx="38" cy="58" rx="10" ry="5" fill="#e53935" transform="rotate(27 38 58)"/><ellipse cx="38" cy="58" rx="4" ry="2" fill="#f4f7fb" transform="rotate(27 38 58)"/><ellipse cx="66" cy="72" rx="10" ry="5" fill="#1e88e5" transform="rotate(27 66 72)"/><ellipse cx="66" cy="72" rx="4" ry="2" fill="#f4f7fb" transform="rotate(27 66 72)"/><polygon points="10,40 18,20 26,40" fill="#2e7d32"/><polygon points="84,30 90,14 96,30" fill="#2e7d32"/>`,
    spa:g("#2b3a55","#4b6584")+`<rect x="10" y="50" width="80" height="22" rx="4" fill="#e9ecef"/><rect x="18" y="40" width="50" height="12" fill="#cfd8e3"/>`+[24,34,44,54].map(x=>`<rect x="${x}" y="43" width="6" height="5" fill="#ffd76a"/>`).join("")+`<path d="M30 30 q4 -6 0 -12 M44 30 q4 -6 0 -12 M58 30 q4 -6 0 -12" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"/><rect y="72" width="100" height="28" fill="#1f4e79"/><path d="M0 80 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0" stroke="#7fb3e0" fill="none"/>`,
    deli:g("#fde8c8","#f7c98b")+`<ellipse cx="50" cy="72" rx="34" ry="8" fill="#d8a35d"/><rect x="18" y="52" width="64" height="16" rx="5" fill="#b8434a"/><path d="M18 56 q8 -4 16 0 t16 0 t16 0 t16 0" stroke="#e8737a" stroke-width="2" fill="none"/><ellipse cx="50" cy="48" rx="34" ry="10" fill="#c98a45"/><rect x="80" y="30" width="8" height="40" rx="4" fill="#6b8e23"/>`,
    bistro:g("#3a1f1f","#5a2d2d")+[0,1,2,3,4,5,6,7,8,9].map(i=>[0,1,2].map(j=>`<rect x="${i*10}" y="${70+j*10}" width="10" height="10" fill="${(i+j)%2?"#111":"#f2efe8"}"/>`).join("")).join("")+`<rect x="10" y="14" width="80" height="44" fill="#6b7b8c" opacity=".35" stroke="#c9a24a"/><path d="M44 30 h12 l-2 14 a4 4 0 0 1 -8 0z" fill="#8b1e3f" opacity=".85"/><rect x="49.3" y="48" width="1.4" height="12" fill="#ddd"/><rect x="45" y="60" width="10" height="1.5" fill="#ddd"/>`,
    poutine:g("#ffe8b3","#f5c26b")+`<path d="M18 58 h64 l-8 28 h-48z" fill="#fff" stroke="#ddd"/>`+[24,30,36,42,48,54,60,66,72].map((x,i)=>`<rect x="${x}" y="${40+(i%3)*4}" width="5" height="22" rx="1" fill="#f2c14e" transform="rotate(${(i%2?8:-8)} ${x} 50)"/>`).join("")+`<path d="M20 56 q10 -8 20 -2 t20 -2 t20 2 v6 h-60z" fill="#7a4a24"/><circle cx="34" cy="52" r="3" fill="#fff8e7"/><circle cx="58" cy="50" r="3" fill="#fff8e7"/><circle cx="48" cy="56" r="2.5" fill="#fff8e7"/>`,
    oldmtl:g("#c7d9ee","#f2f6fb")+`<rect x="4" y="30" width="28" height="58" fill="#9b7653"/><rect x="34" y="20" width="32" height="68" fill="#b08968"/><rect x="68" y="34" width="28" height="54" fill="#8d6748"/>`+win(8,36,22,44,"#ffe9a8")+win(38,26,26,54,"#ffe9a8")+win(72,40,22,40,"#ffe9a8")+`<polygon points="34,20 50,8 66,20" fill="#6b4f3a"/><rect y="88" width="100" height="12" fill="#8a8a8a"/>`+[6,18,30,42,54,66,78,90].map(x=>`<rect x="${x}" y="91" width="9" height="3" fill="#6f6f6f"/>`).join(""),
    wheel:g("#7fb8e6","#dceefc")+`<circle cx="50" cy="44" r="30" fill="none" stroke="#fff" stroke-width="2"/>`+[0,30,60,90,120,150].map(a=>`<line x1="50" y1="44" x2="${50+30*Math.cos(a*Math.PI/180)}" y2="${44+30*Math.sin(a*Math.PI/180)}" stroke="#fff"/><line x1="50" y1="44" x2="${50-30*Math.cos(a*Math.PI/180)}" y2="${44-30*Math.sin(a*Math.PI/180)}" stroke="#fff"/>`).join("")+[0,45,90,135,180,225,270,315].map(a=>`<rect x="${46+30*Math.cos(a*Math.PI/180)}" y="${41+30*Math.sin(a*Math.PI/180)}" width="8" height="6" rx="1.5" fill="#e53935"/>`).join("")+`<polygon points="50,44 36,88 64,88" fill="none" stroke="#fff" stroke-width="2"/><rect y="88" width="100" height="12" fill="#3d6b8c"/>`,
    basilica:g("#101c3d","#24407a")+stars+`<rect x="22" y="22" width="16" height="66" fill="#b8a98c"/><rect x="62" y="22" width="16" height="66" fill="#b8a98c"/><rect x="38" y="44" width="24" height="44" fill="#c9bb9e"/><polygon points="38,44 50,32 62,44" fill="#c9bb9e"/><rect x="22" y="18" width="16" height="4" fill="#9c8e72"/><rect x="62" y="18" width="16" height="4" fill="#9c8e72"/>`+[[26,30],[66,30],[26,50],[66,50]].map(([x,y])=>`<path d="M${x} ${y+10}v-6a4 4 0 0 1 8 0v6z" fill="#3f6fd8" opacity=".9"/>`).join("")+`<path d="M44 88v-16a6 6 0 0 1 12 0v16z" fill="#2a54c9"/><circle cx="50" cy="56" r="5" fill="#ffd76a" opacity=".85"/>`+snow,
    aura:g("#050a24","#0a1a5c")+`<path d="M20 100 V40 Q50 0 80 40 V100" fill="#14286e"/>`+[0,1,2,3,4].map(i=>`<polygon points="50,20 ${10+i*20},100 ${18+i*20},100" fill="${["#3f8cff","#9b5cff","#ffd76a","#3ff2ff","#ff5ec4"][i]}" opacity=".35"/>`).join("")+`<circle cx="50" cy="22" r="6" fill="#ffd76a"/><path d="M30 100 V60 M40 100 V55 M60 100 V55 M70 100 V60" stroke="#c9b37a" stroke-width="2"/>`,
    jeantalon:g("#e6f4ea","#c9e8d2")+`<rect x="6" y="50" width="88" height="38" fill="#fff"/>`+[0,1,2,3,4,5,6,7].map(i=>`<rect x="${6+i*11}" y="38" width="11" height="14" fill="${i%2?"#e53935":"#fff"}"/>`).join("")+`<rect x="6" y="36" width="88" height="3" fill="#b71c1c"/>`+[[18,64,"#e53935"],[28,66,"#f28c1b"],[40,64,"#f2c94c"],[52,66,"#7cb342"],[64,64,"#8e24aa"],[76,66,"#e53935"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x+4}" cy="${y+8}" r="5" fill="${c}" opacity=".85"/>`).join("")+`<rect x="6" y="80" width="88" height="8" fill="#8d6e63"/>`,
    underground:g("#f3ede4","#e1d6c6")+[0,1,2].map(i=>`<path d="M${6+i*31} 90 V45 a14 14 0 0 1 28 0 V90z" fill="#fff" stroke="#c9b8a0"/><rect x="${11+i*31}" y="58" width="18" height="20" fill="${["#ffcdd2","#c5e1a5","#b3e5fc"][i]}"/>`).join("")+`<rect y="90" width="100" height="10" fill="#bfae95"/><rect x="0" y="12" width="100" height="6" fill="#d6c7b0"/><circle cx="20" cy="26" r="3" fill="#ffd76a"/><circle cx="50" cy="26" r="3" fill="#ffd76a"/><circle cx="80" cy="26" r="3" fill="#ffd76a"/>`,
    rest:g("#1b2440","#2f3d66")+stars+`<circle cx="74" cy="24" r="10" fill="#f6e7b0"/><circle cx="79" cy="20" r="9" fill="#1b2440"/><rect x="14" y="58" width="72" height="18" rx="3" fill="#e8ecf5"/><rect x="14" y="50" width="20" height="12" rx="4" fill="#fff"/><rect x="30" y="54" width="56" height="12" rx="3" fill="#8fa8e0"/><rect x="12" y="44" width="4" height="40" fill="#6b5b4a"/><rect x="84" y="56" width="4" height="28" fill="#6b5b4a"/>`,
    bagel:g("#fbe7c6","#f3cf95")+`<circle cx="50" cy="54" r="28" fill="#c98a45"/><circle cx="50" cy="54" r="9" fill="#f3cf95"/>`+Array.from({length:22},(_,i)=>{const a=i*16.3,r=14+(i%3)*4;return `<ellipse cx="${50+r*Math.cos(a)}" cy="${54+r*Math.sin(a)}" rx="1.6" ry="0.9" fill="#fff6dc" transform="rotate(${i*37} ${50+r*Math.cos(a)} ${54+r*Math.sin(a)})"/>`}).join(""),
    road:g("#9ec9f2","#e3f1fd")+`<path d="M0 70 Q50 60 100 70 V100 H0Z" fill="#f4f7fb"/><polygon points="40,62 60,62 100,100 0,100" fill="#4a4f5a"/><path d="M50 66 L50 72 M50 78 L50 86 M50 92 L50 100" stroke="#ffd76a" stroke-width="2"/><rect x="34" y="74" width="30" height="12" rx="4" fill="#b3261e"/><rect x="40" y="68" width="18" height="8" rx="3" fill="#b3261e"/><rect x="42" y="69.5" width="14" height="5" fill="#cfe6ff"/><circle cx="40" cy="86" r="3.5" fill="#111"/><circle cx="58" cy="86" r="3.5" fill="#111"/>`,
    lodge:g("#a7d3ff","#eef6ff")+`<polygon points="20,56 50,30 80,56" fill="#6d4c41"/><polygon points="18,58 50,28 82,58 78,58 50,33 22,58" fill="#f4f7fb"/><rect x="26" y="56" width="48" height="30" fill="#8d6e63"/><rect x="44" y="68" width="12" height="18" fill="#4e342e"/><rect x="30" y="62" width="10" height="8" fill="#ffd76a"/><rect x="60" y="62" width="10" height="8" fill="#ffd76a"/><polygon points="6,86 12,64 18,86" fill="#2e7d32"/><polygon points="84,86 90,66 96,86" fill="#2e7d32"/>`+snow
  };
  const map={"cantlie": "hotel", "market": "market", "icono1": "icecream", "icono2": "icecream", "brasseurs1": "bar", "brasseurs2": "bar", "brasseurs3": "bar", "skip1": "rest", "figata": "bistro", "none": "rest", "julep": "orange", "palazo": "club", "muzique": "club", "voute": "club", "crescent": "bar", "fairmount": "bagel", "stviateur": "bagel", "arthurs2": "foodhall", "arthurs3": "foodhall", "olimpico": "coffee", "skip2": "rest", "mileend": "shop", "schwartz": "deli", "banquise": "poutine", "banquise3": "poutine", "mountoratory": "oratory", "mano": "bistro", "manol": "bistro", "thali": "foodhall", "thali3": "foodhall", "lexpress": "bistro", "cafe3": "coffee", "olive": "foodhall", "oldmtl": "oldmtl", "wheel": "wheel", "notredame": "basilica", "skip3": "oldmtl", "timeoutl": "foodhall", "ciccio": "bistro", "effigy": "photo", "biodome3": "biodome", "tubing": "tubing", "bota": "spa", "resthotel": "rest", "lumino2": "market", "aura": "aura", "monarque3": "bistro", "mmfa": "museum", "shop4": "underground", "both4": "orange", "royal4": "coffee", "julep4": "orange", "roaddin": "road"};
  let n=0;
  return id=>{let s=k[map[id]];if(!s)return "";const u="g"+(++n);s=s.replace('id="G"','id="'+u+'"').replace('url(#G)','url(#'+u+')');return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;};
})();

const PLACES = {"market": "Place des Festivals Montréal", "icono1": "Iconoglace 1419 Rue Clark Montréal", "icono2": "Iconoglace 50 Avenue Laurier Ouest Montréal", "brasseurs1": "3 Brasseurs Sainte-Catherine Montréal", "brasseurs2": "3 Brasseurs Sainte-Catherine Montréal", "brasseurs3": "3 Brasseurs Sainte-Catherine Montréal", "figata": "Figata restaurant Montréal Saint-Henri", "julep": "Gibeau Orange Julep Montréal", "palazo": "Palazo 3435 Saint-Laurent Montréal", "muzique": "Muzique nightclub Montréal", "voute": "La Voûte Montréal", "crescent": "Crescent Street Montréal", "fairmount": "Fairmount Bagel Montréal", "stviateur": "St-Viateur Bagel Montréal", "arthurs2": "Arthur's Nosh Bar 4621 Notre-Dame O Montréal", "arthurs3": "Arthur's Nosh Bar 4621 Notre-Dame O Montréal", "olimpico": "Café Olimpico 124 St-Viateur O Montréal", "mileend": "RUSE Boutique 5141 Saint-Laurent Montréal", "schwartz": "Schwartz's Deli Montréal", "banquise": "La Banquise Montréal", "banquise3": "La Banquise Montréal", "mountoratory": "Kondiaronk Belvedere Mount Royal", "mano": "Mano Cornuto 988 Rue Ottawa Montréal", "manol": "Mano Cornuto 988 Rue Ottawa Montréal", "thali": "Thali Cuisine Indienne Montréal rue Saint-Marc", "thali3": "Thali Cuisine Indienne Montréal rue Saint-Marc", "lexpress": "L'Express restaurant Montréal", "olive": "Olive et Gourmando Montréal", "oldmtl": "Place Jacques-Cartier Montréal", "wheel": "La Grande Roue de Montréal", "notredame": "Notre-Dame Basilica Montréal", "timeoutl": "Time Out Market Montréal", "ciccio": "Ciccio's Montréal McGill College", "effigy": "Effigy photo booth Montréal", "biodome3": "Biodôme de Montréal", "tubing": "Versant Avila glissades sur tubes Piedmont", "bota": "Bota Bota spa-sur-l'eau Montréal", "lumino2": "LUMINO Quartier des spectacles Montréal", "aura": "Notre-Dame Basilica Montréal", "monarque3": "Monarque Montréal", "mmfa": "Montreal Museum of Fine Arts", "shop4": "Sainte-Catherine Street Montréal", "both4": "Royalmount Montréal", "royal4": "Royalmount Montréal", "julep4": "Gibeau Orange Julep Montréal", "roaddin": "Kingston Ontario downtown"};
const HOTEL_HTML = () => `
  <div class="booked">
    <div class="booked-top">
      <div class="pic">${ART("cantlie")}</div>
      <div>
        <div class="t">Hotel Le Cantlie Suites <span class="tag free">Booked</span></div>
        <div class="d">1110 Sherbrooke St W · 3.5-star all-suites hotel near the Fine Arts Museum, McGill and Mount Royal. Kitchenette in every suite.</div>
        <div class="meta"><a class="tag photo" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Hotel Le Cantlie Suites Montreal")}">Photos &amp; map</a><span class="tag">Check-in Sat Dec 26</span><span class="tag">Check-out Tue Dec 29</span></div>
      </div>
    </div>
    <table class="brk">
      <tr><th></th><th>Total (2 people)</th><th>Per person</th></tr>
      <tr><td>Room, 3 nights (paid)</td><td>${money2(HOTEL_TOTAL)}</td><td>${money2(HOTEL_TOTAL/2)}</td></tr>
      <tr><td>Per night</td><td>${money2(HOTEL_TOTAL/3)}</td><td>${money2(HOTEL_TOTAL/6)}</td></tr>
      <tr><td>Parking: Gestion ProPark, 2055 Rue Peel ($60 for the stay)</td><td>${money2(PARK_TOTAL)}</td><td>${money2(PARK_TOTAL/2)}</td></tr>
      <tr class="tot"><td>Hotel total</td><td>${money2(HOTEL_TOTAL+PARK_TOTAL)}</td><td>${money2(HOTEL_PP)}</td></tr>
    </table>
  </div>`;
const money2 = n => "$" + n.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
const TRAVEL = {"market": "Walk ~18 min · Drive ~6 min", "icono1": "2 min walk from the market", "brasseurs1": "Walk ~8 min from the market", "figata": "Drive ~10 min", "julep": "Drive ~15 min", "palazo": "Walk ~25 min · Drive ~8 min", "muzique": "Drive ~9 min", "voute": "Drive ~8 min", "crescent": "Walk ~6 min", "fairmount": "Drive ~12 min", "stviateur": "Drive ~12 min", "arthurs2": "Drive ~12 min", "olimpico": "In Mile End", "mileend": "In Mile End, all walkable", "schwartz": "5 min drive from Mile End", "banquise": "8 min drive from Mile End", "icono2": "In Mile End", "mountoratory": "Drive ~10 min, then 7 min to the Oratory", "mano": "Drive ~8 min", "thali": "Walk ~15 min", "brasseurs2": "Walk ~8 min", "lexpress": "Drive ~10 min", "cafe3": "Walk ~3 min", "arthurs3": "Drive ~12 min", "olive": "Drive ~9 min", "oldmtl": "Drive ~10 min · Walk ~30 min", "wheel": "5 min walk from Place Jacques-Cartier", "notredame": "In Old Montreal", "manol": "10 min drive from the Old Port", "timeoutl": "Walk ~10 min", "ciccio": "Walk ~8 min", "effigy": "Downtown, check location", "biodome3": "Drive ~18 min", "tubing": "Drive ~60 min", "bota": "Drive ~10 min", "lumino2": "Walk ~18 min", "aura": "Drive ~8 min", "banquise3": "Drive ~12 min", "brasseurs3": "Walk ~8 min", "thali3": "Walk ~15 min", "monarque3": "Drive ~8 min", "mmfa": "Walk ~4 min", "shop4": "Walk ~5 min", "both4": "Drive ~15 min, on the way out", "royal4": "Drive ~15 min, on the way out", "julep4": "Drive ~15 min, on the way out", "roaddin": "~2.5 hrs from Montreal"};
const RESERVE = {"hiatus": "https://www.opentable.ca/s?term=Hiatus%20Montreal&dateTime=2026-12-26T19%3A00&covers=2", "monarque": "https://www.opentable.ca/s?term=Monarque%20Montreal&dateTime=2026-12-27T19%3A30&covers=2", "monarque3": "https://www.opentable.ca/s?term=Monarque%20Montreal&dateTime=2026-12-28T19%3A30&covers=2", "soubois": "https://www.opentable.ca/s?term=Soubois%20Montreal&dateTime=2026-12-26T20%3A00&covers=2", "lexpress": "tel:+15148455333", "lexpress3": "tel:+15148455333"};
const defaults = {"d1pm": "market", "d1treat": "icono1", "d1din": "figata", "d1night": "none", "d2bfast": "fairmount", "d2coffee": "olimpico", "d2am": "mileend", "d2lunch": "schwartz", "d2pm": "mountoratory", "d2din": "thali", "d3bfast": "cafe3", "d3am": "oldmtl", "d3wheel": "skip3", "d3lunch": "timeoutl", "d3pm": "effigy", "d3eve": "lumino2", "d3din": "banquise3", "d4am": "mmfa", "d4out": "royal4", "d4road": "roaddin"};
const ALWAYS_BOOKED = ["figata"];
// picks: one option per slot, plus _booked = ids marked as booked/confirmed
function loadPicks(){
  let p = {...defaults, _booked:[]};
  try{
    if(location.hash.length>1){
      p = {...p, ...JSON.parse(decodeURIComponent(atob(location.hash.slice(1))))};
      localStorage.setItem("mtlPicks2", JSON.stringify(p));   // a shared link becomes this device's plan
    } else {
      const s = localStorage.getItem("mtlPicks2"); if(s) p = {...p, ...JSON.parse(s)};
    }
  }catch(e){}
  // drop picks that no longer exist; locked slots always use their locked option
  plan.forEach(day=>day.slots.forEach(s=>{ if(p[s.id]!=="" && !s.opts.some(o=>o.id===p[s.id])) p[s.id]=defaults[s.id]||""; }));
  plan.forEach(day=>day.slots.forEach(s=>{ if(s.locked) p[s.id]=s.opts[0].id; }));
  // the same place can't be picked on two days: keep the first, clear the later one
  const used=new Set(); const G={icono1:"iconoglace",icono2:"iconoglace",brasseurs1:"3b",brasseurs2:"3b",brasseurs3:"3b",arthurs2:"ar",arthurs3:"ar",banquise:"bq",banquise3:"bq",thali:"th",thali3:"th",mano:"mc",manol:"mc",julep:"oj",julep4:"oj",both4:"oj",royal4:"rm"};
  plan.forEach(day=>day.slots.forEach(s=>{ const id=p[s.id]; if(!id||["skip1","skip2","skip3","none","resthotel"].includes(id)) return; const k=G[id]||id;
    if(used.has(k)||(id==="both4"&&used.has("rm"))) p[s.id]=""; else { used.add(k); if(id==="both4") used.add("rm"); } }));
  if(!Array.isArray(p._booked)) p._booked=[];
  ALWAYS_BOOKED.forEach(id=>{ if(!p._booked.includes(id)) p._booked.push(id); });
  return p;
}
let picks = loadPicks();
const isBooked = id => picks._booked.includes(id);

// options that are the same place across days (pick it once, it disappears from the other days)
const PLACE_GROUP = {icono1:"iconoglace",icono2:"iconoglace",brasseurs1:"3brasseurs",brasseurs2:"3brasseurs",brasseurs3:"3brasseurs",
  arthurs2:"arthurs",arthurs3:"arthurs",banquise:"banquise",banquise3:"banquise",thali:"thali",thali3:"thali",mano:"mano",manol:"mano",
  julep:"julep",julep4:"julep",both4:"julep",royal4:"royalmount"};
const placeOf = id => PLACE_GROUP[id] || id;
const SKIPS = ["skip1","skip2","skip3","none","resthotel"];   // "do nothing" options never block other days
// is this option already picked in a different slot?
function takenElsewhere(slotId, optId){
  if(SKIPS.includes(optId)) return false;
  const pl = placeOf(optId);
  for(const d of plan) for(const s of d.slots){
    if(s.id===slotId) continue;
    const p = picks[s.id]; if(!p || SKIPS.includes(p)) continue;
    if(placeOf(p)===pl) return true;
    if(pl==="julep" && p==="both4") return true;
    if((optId==="both4") && (placeOf(p)==="royalmount")) return true;
    if(optId==="royal4" && p==="both4") return true;
  }
  return false;
}
const pickedOpt = s => s.opts.find(o=>o.id===picks[s.id]) || null;
const FOOD_SLOT = /Breakfast|Coffee|Lunch|Dinner|dinner|treat/i;
function allPicked(){ const out=[]; plan.forEach(d=>d.slots.forEach(s=>{ const o=pickedOpt(s); if(o) out.push({day:d,slot:s,o}); })); return out; }
function totalPP(){ return FIXED + allPicked().reduce((a,x)=>a+x.o.cost,0); }


const $ = s => document.querySelector(s);
const money = n => "$" + Math.round(n).toLocaleString();

const shareHash = () => "#" + btoa(encodeURIComponent(JSON.stringify(picks)));
function save(){ try{localStorage.setItem("mtlPicks2",JSON.stringify(picks));}catch(e){} try{history.replaceState(null,"",location.pathname+shareHash());}catch(e){} }

// when each slot happens (itinerary page)
const SLOT_TIME = {};

// how each option gets booked: book = needs booking ahead, walk = just show up
const BOOK = {
  mano:{how:"Reserve a table online", link:"https://www.google.com/search?q=Mano+Cornuto+Montreal+reservation"},
  mmfa:{how:"Book a timed ticket for the Chiharu Shiota exhibition", link:"https://www.mbam.qc.ca/en/tickets/"},
  figata:{how:"Booked: Sat Dec 26, 8:45 PM, table for 2", link:"https://www.google.com/maps/search/?api=1&query=Figata%20restaurant%20Montreal"},
  hiatus:{how:"Reserve a table", link:RESERVE.hiatus},
  soubois:{how:"Reserve a table", link:RESERVE.soubois},
  palazo:{how:"Call for guestlist or a table: 514-458-8088", link:"tel:+15144588088"},
  muzique:{how:"Check guestlist or tables online", link:"https://www.google.com/search?q=Muzique+Montreal+guestlist"},
  voute:{how:"Check guestlist or tables online", link:"https://www.google.com/search?q=La+Voute+Montreal+guestlist"},
  bota:{how:"Book a spa time slot", link:"https://botabota.ca/en/"},
  tubing:{how:"Buy tubing tickets online the night before", link:"https://www.sommets.com/en/"},
  biodome:{how:"Buy timed tickets online", link:"https://espacepourlavie.ca/en/biodome"},
  biodome3:{how:"Buy timed tickets online", link:"https://espacepourlavie.ca/en/biodome"},
  lexpress:{how:"Call to reserve: (514) 845-5333", link:"tel:+15148455333"},
  lexpress3:{how:"Call to reserve: (514) 845-5333", link:"tel:+15148455333"},
  monarque3:{how:"Reserve a table", link:RESERVE.monarque3},
  aura:{how:"Buy AURA tickets (Monday 6 PM show)", link:"https://www.aurabasiliquemontreal.com/"},
  notredame:{how:"Buy a day-visit ticket", link:"https://www.basiliquenotredame.ca/en"},
  wheel:{how:"Tickets at the gate or online", link:"https://lagranderouedemontreal.com/en/"}
};

// backend updates log (newest first)
const UPDATES = [
  ["Dec 24", "Picking a place on one day now hides it from the other days. Every slot has an Unselect button. New Final bill page."],
  ["Dec 24", "Parking moved from hotel valet (~$121) to Gestion ProPark, 2055 Rue Peel, $60 for the whole stay."],
  ["Dec 24", "Itinerary rebuilt around the sightseeing list: Christmas Market + LUMINO Saturday; Mile End, Mount Royal and the Oratory Sunday; Old Montreal, Old Port and downtown Monday; Fine Arts Museum and Royalmount Tuesday. New food picks: bagels, Café Olimpico, Iconoglace, Arthur's, Mano Cornuto, 3 Brasseurs."],
  ["Dec 24", "Budget cap raised to $850 per person."],
  ["Dec 24", "Rental car booked: Pearson pickup Sat Dec 26 8:30 AM, return Tue Dec 29 9:00 PM, $247.42 total. Gas budget set to $200."],
  ["Dec 20", "Figata booked for Sat Dec 26 at 8:45 PM. Restaurants rebalanced: mostly good-value spots, with Monarque kept as the one optional splurge."],
  ["Dec 20", "Christmas market locked in. Bookings can now be marked as done, and the itinerary follows them."],
  ["Dec 20", "Hotel booked: Le Cantlie Suites, Dec 26 to 29, $725.63 total."],
  ["Dec 20", "Cappello removed (no availability)."],
  ["Dec 20", "Christmas market locked in for Saturday afternoon (free)."],
  ["Dec 20", "Walk and drive times from the hotel added."],
  ["Dec 19", "Orange Julep, Palazo and other clubs, Saint Joseph's Oratory added."]
];
