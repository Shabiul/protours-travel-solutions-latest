/* Destination guides (/destinations/<package id>): hand-written, factual, one per holiday package.
   Prices, itineraries and highlights are NOT stored here: the page reads them from the package itself (and so from the CRM).
   Fields: place (short name), h1, intro, best (one line), seasons [label, months, note], getting, routes (flight-route slugs),
           visa (country name in the visa list), visaText (when no single country fits), domestic, who, tips, faqs, related. */

export const GUIDES = {
  dubai: {
    place: 'Dubai',
    h1: 'Dubai tour package from Bengaluru',
    intro: 'Dubai is the easiest first international holiday from Bengaluru: a four-hour flight, no time-zone fatigue to speak of, hotels at every budget, and a city built for families, shoppers and first-time travellers. A typical trip combines the old creek and souks, a desert safari, Burj Khalifa and the Marina, with a day for Abu Dhabi if you have it.',
    best: 'November to March',
    seasons: [
      ['Cool and pleasant', 'November to March', 'The best weather for the desert, the beach and walking around the city. Hotels cost the most and book out early around Christmas and New Year.'],
      ['Warm', 'April and October', 'Hot by day but fine for indoor sightseeing and evenings outside. A good middle choice on price.'],
      ['Very hot', 'May to September', 'Daytime heat is intense and most activity moves indoors. Hotels are at their cheapest, which suits shopping and mall-and-pool trips.'],
    ],
    getting: 'Dubai (DXB) is about four hours from Bengaluru by air, and the UAE is 1 hour 30 minutes behind India. Flights to Sharjah and Abu Dhabi are also common: Sharjah is next to Dubai, and Abu Dhabi is about an hour and a half away by road.',
    routes: ['bengaluru-to-dubai', 'bengaluru-to-sharjah', 'bengaluru-to-abu-dhabi'],
    visa: 'United Arab Emirates',
    who: ['First-time international travellers who want an easy trip.', 'Families with children, who get shopping, theme parks and the beach in one place.', 'Couples after a short city-and-desert break.', 'Anyone wanting a trip of four to five days with little planning.'],
    tips: ['Book the desert safari and Burj Khalifa slots in advance in winter; they fill up.', 'Carry light layers: malls and the metro are strongly air-conditioned even in summer.', 'Dress modestly at mosques and in older districts such as Deira and Bur Dubai.', 'Dates for Ramadan move every year; daytime restaurant and attraction hours change during it.'],
    faqs: [
      ['How many days are enough for Dubai?', 'Four to five days covers the city, a desert safari and one day trip to Abu Dhabi. Add two more days if you want theme parks or a slower pace.'],
      ['Is Dubai good for families with children?', 'Yes. There are theme parks, beaches, aquariums and malls with indoor play areas, and the city is easy to move around by taxi and metro.'],
      ['Do Indian citizens need a visa for Dubai?', 'Yes, Indian passport holders need a UAE visa for tourism. We apply for it with your package; see the visa line on this page for the typical processing time.'],
      ['What should I budget apart from the package?', 'Plan for airfare, meals not included in your tier, optional attractions such as the Burj Khalifa observation deck, and shopping. Your itinerary lists exactly what is and is not covered.'],
    ],
    related: ['singapore', 'maldives', 'thailand'],
  },

  maldives: {
    place: 'the Maldives',
    h1: 'Maldives tour package from Bengaluru',
    intro: 'The Maldives is the Indian honeymoon classic for good reason: over-water villas, clear lagoons, snorkelling from the beach and almost nothing to organise once you land. From Bengaluru the flight is under two hours, and most resorts are reached by speedboat or seaplane from Malé.',
    best: 'December to April',
    seasons: [
      ['Dry season', 'December to April', 'Sunny, calm seas and the best visibility for snorkelling and diving. Highest prices; book early for December and January.'],
      ['Shoulder', 'May and November', 'Weather is mixed, with some showers. Often a good balance of price and sun.'],
      ['Wet season', 'June to October', 'More rain and wind, and rougher seas on some days. Resort rates are lower, and the surf season runs in these months.'],
    ],
    getting: 'Malé (MLE) is about two hours from Bengaluru, and the Maldives is 30 minutes behind India. From the airport, resorts are reached by speedboat or seaplane. Seaplanes fly in daylight only, so a late arrival can mean a night in Malé or a Hulhumalé hotel before you transfer.',
    routes: ['bengaluru-to-male'],
    visa: 'Maldives',
    who: ['Honeymooners and couples marking an anniversary.', 'Travellers who want a beach and lagoon holiday with minimal planning.', 'Snorkellers and divers.', 'Anyone who prefers one place to unpack in for three or four nights.'],
    tips: ['Ask which transfer your resort uses and what it costs: speedboat, seaplane or domestic flight plus boat. It can be a large part of the bill.', 'Resort islands serve alcohol and allow swimwear; local islands follow stricter dress rules and have separate beach areas.', 'Meals are often priced separately in resorts; choose half board or all-inclusive if you want a fixed budget.', 'Pack reef-safe sunscreen and a rash guard; the sun is strong all year.'],
    faqs: [
      ['What is the best time to visit the Maldives?', 'December to April is the dry season and the most popular. May to November has more rain but lower prices, and many travellers still get plenty of sun.'],
      ['How many nights should we stay?', 'Three to four nights is typical for a first trip. Add a night if you want to combine a resort with a stay on a local island.'],
      ['Is the Maldives only for couples?', 'No. Families and groups of friends go too, and many resorts have kids’ clubs and family villas.'],
      ['Does the package include transfers?', 'The itinerary on the package page states whether the transfer is included, and which type. We confirm it in writing before you pay.'],
    ],
    related: ['bali', 'thailand', 'dubai'],
  },

  bali: {
    place: 'Bali',
    h1: 'Bali tour package from Bengaluru',
    intro: 'Bali suits travellers who want more than a beach: rice terraces and temples in Ubud, surf and cliff views in Uluwatu, sunset dinners at Jimbaran and island trips from Sanur. Most itineraries split the stay between the south coast and Ubud so you do not spend the whole trip in traffic.',
    best: 'April to October',
    seasons: [
      ['Dry season', 'April to October', 'Sunny days and the best conditions for beaches, treks and boat trips. July and August are busiest and dearest.'],
      ['Wet season', 'November to March', 'Warm weather with heavy showers, usually in the afternoon. Fewer crowds and lower prices; plan indoor options such as spas and cooking classes.'],
    ],
    getting: 'Bali’s Ngurah Rai airport (DPS) is about 6 hours 40 minutes from Bengaluru, usually with one stop, and Bali is 2 hours 30 minutes ahead of India. Plan one extra day for the journey and for rest on arrival.',
    routes: ['bengaluru-to-bali'],
    visa: 'Indonesia (Bali)',
    who: ['Honeymooners who want culture and beaches together.', 'Families with older children who enjoy activities.', 'Groups of friends looking for villas, cafés and water sports.', 'Travellers who like variety: temples, waterfalls, surf and spa days.'],
    tips: ['Fix your base in two places (south coast and Ubud) rather than moving every night.', 'Distances look short on the map but traffic is heavy; allow extra time between Ubud and the airport.', 'Nyepi, the Day of Silence, usually falls in March. The airport and roads close for about a day, so check dates before you pick flights.', 'Dress modestly and carry a sarong for temple visits.'],
    faqs: [
      ['How many days do we need for Bali?', 'Five to six nights lets you see Ubud, the south coast and one island or waterfall day without rushing.'],
      ['Do Indians need a visa for Bali?', 'Indian passport holders can get a visa on arrival or apply online (e-VOA) for tourism, and Bali also charges a small tourist levy. We confirm the current process for your dates.'],
      ['Is Bali safe for families?', 'Yes. Choose hotels with a pool and a calm beach area, and avoid strong surf beaches with young children.'],
      ['Is Bali better than Thailand or Singapore?', 'It depends on what you want. Bali suits nature, culture and villas; Thailand suits beaches, nightlife and food; Singapore suits a city break with kids.'],
    ],
    related: ['thailand', 'singapore', 'maldives'],
  },

  singapore: {
    place: 'Singapore',
    h1: 'Singapore tour package from Bengaluru',
    intro: 'Singapore is compact, clean and easy to cover in four or five days, which makes it a favourite with families. A typical trip fits in Gardens by the Bay, Sentosa, the zoo or Night Safari, a river cruise, Little India and Orchard Road, all by metro or short taxi rides.',
    best: 'February to April',
    seasons: [
      ['Drier months', 'February to April', 'Fewer showers and long hours of sun. A good all-round time for outdoor attractions.'],
      ['Warm and humid', 'May to September', 'Hot and humid, with short thundery showers. Indoor attractions and evening visits help.'],
      ['Wetter months', 'November to January', 'The monsoon brings frequent rain. Prices are fair, and the city is festive around the year end.'],
    ],
    getting: 'Singapore Changi (SIN) is about 4 hours 35 minutes from Bengaluru, with nonstop flights on most days, and Singapore is 2 hours 30 minutes ahead of India. Changi has the metro on site, so the hotel is usually 30 to 45 minutes away.',
    routes: ['bengaluru-to-singapore'],
    visa: 'Singapore',
    who: ['Families with children of any age.', 'First-time international travellers who want an organised, safe city.', 'Couples on a short break.', 'Business travellers adding a few holiday days.'],
    tips: ['You complete an online arrival card before you land; we remind you with your documents.', 'Buy an EZ-Link card or use a contactless bank card on the metro.', 'Book Universal Studios, the Night Safari and Gardens by the Bay attractions ahead on weekends and school holidays.', 'Chewing-gum rules and fines for littering are real; carry a small bag for rubbish.'],
    faqs: [
      ['How many days are enough for Singapore?', 'Four to five days covers the main attractions with a rest day. Add Sentosa and Universal Studios as a full day each.'],
      ['Do Indian passport holders need a visa for Singapore?', 'Yes, a visa is needed for Indian passport holders. We handle the application with your package.'],
      ['Is Singapore expensive?', 'Hotels and dining out cost more than in Bangkok or Bali, but public transport and food-court meals are good value, so planning ahead keeps the budget in check.'],
      ['Can we combine Singapore with Malaysia?', 'Yes. Kuala Lumpur is a short flight away. Tell us your dates and we build a combined itinerary.'],
    ],
    related: ['thailand', 'bali', 'dubai'],
  },

  europe: {
    place: 'Europe',
    h1: 'Europe tour package from Bengaluru',
    intro: 'A Europe trip is mostly about the order of cities and the time of year. Our package covers the classic first-visit route across several countries, with the mountains, the canals and the capitals, so you see a lot without changing hotel every night. Most of the work is the visa, so we start there.',
    best: 'May to September',
    seasons: [
      ['Spring', 'April and May', 'Tulips in the Netherlands, mild weather and fewer crowds. Evenings can be cool.'],
      ['Summer', 'June to September', 'Long days, warm weather and every attraction open. Peak crowds and prices in July and August.'],
      ['Autumn', 'October', 'Cooler, quieter and good value, with colour in the mountains.'],
      ['Winter', 'November to March', 'Christmas markets in December, snow in the Alps and short days. Some mountain and boat attractions close or run less often.'],
    ],
    getting: 'Flights from Bengaluru to Europe usually involve one stop in the Gulf, Istanbul or a European hub, and take about 10 to 14 hours in total. Europe is between 3 hours 30 minutes and 4 hours 30 minutes behind India depending on the country and the season.',
    routes: [],
    visaText: 'Schengen visa (Type C) for most of continental Europe. Plan six to eight weeks from application to passport back, longer in peak season.',
    who: ['Honeymooners and couples celebrating a milestone.', 'Families who want a multi-country trip with a guide’s help.', 'Parents travelling with grown-up children.', 'First-time Europe travellers who would rather not plan trains and hotels alone.'],
    tips: ['Apply for the Schengen visa as early as the embassy allows. Appointment slots fill up, especially before summer.', 'Travel insurance with the minimum medical cover the Schengen rules require is part of the visa file.', 'Book Switzerland’s mountain trains and attractions early in summer.', 'Carry a small amount of euros and a card with no foreign-transaction surprises; many places are card-only.'],
    faqs: [
      ['Which Schengen visa do I need for a multi-country trip?', 'Apply to the country where you spend the most nights, or enter first if the nights are equal. We prepare the file and book appointments for you.'],
      ['How long does the Schengen visa take?', 'Embassies publish 15 to 30 working days, and peak months are slower. Apply as early as you can; our visa page lists the typical time per country.'],
      ['What is the best month for Europe?', 'May, June and September have the best balance of weather, daylight and prices. July and August are the busiest.'],
      ['How many days should I plan?', 'Nine days covers three to four countries comfortably. Fewer days means more time on trains and less in each city.'],
    ],
    related: ['dubai', 'singapore', 'bali'],
  },

  thailand: {
    place: 'Thailand',
    h1: 'Thailand tour package from Bengaluru',
    intro: 'Thailand works for almost every kind of trip: Bangkok for temples, markets and food, and Phuket or Pattaya for beaches and island boat days. It is a short flight from Bengaluru, good value, and easy for first-timers, families and groups of friends.',
    best: 'November to February',
    seasons: [
      ['Cool and dry', 'November to February', 'The best weather across the country and peak season on the Andaman coast and islands. Book flights and hotels early for December and January.'],
      ['Hot', 'March to May', 'Hot and humid in Bangkok. Beaches are good, but plan for the heat; Songkran, the water festival, is in mid-April.'],
      ['Rainy', 'June to October', 'More rain, rougher seas on the Andaman coast and some island boat trips cancelled. Prices fall and the city stays busy.'],
    ],
    getting: 'Bangkok (BKK) is about 3 hours 40 minutes from Bengaluru and Phuket (HKT) about 3 hours 30 minutes, usually with nonstop flights on some days. Thailand is 1 hour 30 minutes ahead of India.',
    routes: ['bengaluru-to-bangkok', 'bengaluru-to-phuket'],
    visa: 'Thailand',
    who: ['Groups of friends and families looking for good value.', 'Couples who want a city plus a beach.', 'First-time international travellers.', 'Food lovers and shoppers.'],
    tips: ['For the Andaman coast (Phuket, Krabi), November to April is the dependable window; the Gulf islands (Samui) follow a different pattern.', 'Dress modestly for temples, with covered shoulders and knees.', 'Use metered taxis or ride apps in Bangkok; agree on the fare before a tuk-tuk ride.', 'Keep a copy of your passport and carry the original in the hotel safe.'],
    faqs: [
      ['How many days do we need for Thailand?', 'Five days covers Bangkok and one beach destination. Seven or more lets you add a second island or Chiang Mai.'],
      ['Which is better, Phuket or Pattaya?', 'Phuket has the better beaches and island boat trips. Pattaya is closer to Bangkok and has more nightlife and family attractions, so it suits a short city-and-beach trip.'],
      ['Do Indian passport holders need a visa for Thailand?', 'Rules for Indian passport holders have changed several times in recent years. We confirm the current requirement for your dates before you book.'],
      ['Is Thailand safe for families?', 'Yes. Stay in tourist areas, use licensed taxis and choose beaches with lifeguards for children.'],
    ],
    related: ['singapore', 'bali', 'maldives'],
  },

  kerala: {
    place: 'Kerala',
    h1: 'Kerala tour package from Bengaluru',
    intro: 'Kerala is a relaxed, green holiday that is easy to reach from Bengaluru. A usual route runs from the tea hills of Munnar to the wildlife and spice country around Thekkady, then the backwaters of Alleppey, ending at the beach or in Kochi. It suits couples, families and parents.',
    best: 'September to March',
    seasons: [
      ['Pleasant and dry', 'October to March', 'Best for hills, backwaters and sightseeing, with cool mornings in Munnar. The busiest and dearest months are December and January.'],
      ['Monsoon', 'June to August', 'Heavy rain, lush hills and waterfalls at full flow. This is Ayurveda season, and rates are lower. Some boat and trekking activities stop in heavy rain.'],
      ['Warm', 'April and May', 'Hot and humid on the coast, but the hills stay comfortable.'],
    ],
    getting: 'Kochi (COK) is about one hour from Bengaluru by air. Munnar is roughly four to five hours by road from Kochi airport, and Alleppey is about two hours. There are also good trains and long road routes from Bengaluru for those who prefer to travel overland.',
    routes: ['bengaluru-to-kochi'],
    domestic: true,
    who: ['Couples who want a quiet honeymoon with hills and a houseboat.', 'Families with children and grandparents.', 'Anyone who wants a holiday without a passport or visa.', 'Slow travellers who like tea estates, spice walks and Ayurveda.'],
    tips: ['Houseboat standards vary; our package states the type of boat and what meals are included.', 'Mountain roads are slow; allow the full travel time between Munnar, Thekkady and Alleppey.', 'Carry a light rain jacket in every season.', 'Dress modestly at temples; some require traditional dress for entry.'],
    faqs: [
      ['How many days do we need for Kerala?', 'Four to five nights is enough for Munnar and the backwaters. Add Thekkady for wildlife and spices if you have six or seven.'],
      ['Is a houseboat stay included?', 'The itinerary on the package page lists whether a houseboat night is included in each tier.'],
      ['Is Kerala good in the rainy season?', 'Yes, for a quiet holiday: the hills are green and Ayurveda treatments are popular. Expect rain and some changed plans.'],
      ['What ID do I carry?', 'A valid government photo ID such as Aadhaar or passport. No visa is needed.'],
    ],
    related: ['goa', 'goldentriangle', 'kashmir'],
  },

  kashmir: {
    place: 'Kashmir',
    h1: 'Kashmir tour package from Bengaluru',
    intro: 'Kashmir gives you houseboats on Dal Lake, the meadows of Sonmarg and Gulmarg, and the Pahalgam valleys, all in one trip. The season you pick changes the whole holiday: tulips in spring, green meadows in summer, golden chinars in autumn, and snow in winter. Our itinerary is built around Srinagar with day trips and a stay in Pahalgam.',
    best: 'March to October',
    seasons: [
      ['Spring', 'late March to April', 'Srinagar’s tulip garden, billed as Asia’s largest, opens for a few weeks, and the valley is cool and green.'],
      ['Summer', 'May to August', 'Pleasant weather and open meadows in Sonmarg, Gulmarg and Pahalgam. The busiest months, so book early.'],
      ['Autumn', 'September to November', 'Clear skies, apples and the chinar trees turning red and gold in October and November.'],
      ['Winter', 'December to February', 'Snow in Gulmarg and the best time for skiing and the gondola. Very cold, and some roads and activities depend on the weather.'],
    ],
    getting: 'Srinagar (SXR) is about 3 hours 30 minutes from Bengaluru by air if nonstop; flights vary by season. You then travel by road: Sonmarg is about 80 km from Srinagar, Gulmarg about 50 km, and Pahalgam about 95 km, each roughly two to three hours depending on traffic and weather.',
    routes: ['bengaluru-to-srinagar'],
    domestic: true,
    who: ['Honeymooners and couples.', 'Families with children old enough to enjoy day trips.', 'Photographers and nature lovers.', 'Travellers who want snow in winter or meadows in summer.'],
    tips: ['Carry a government photo ID; you will show it at checkpoints.', 'Mobile service: prepaid SIM cards bought outside Jammu and Kashmir do not work there, so use a postpaid connection or hotel Wi-Fi.', 'Gondola tickets at Gulmarg are booked through the official J&K Cable Car site and sell out in peak season; our team can help you book.', 'Pony rides and local cabs at Sonmarg, Gulmarg and Pahalgam are paid locally, and rates are fixed by unions.'],
    faqs: [
      ['What is the best time to visit Kashmir?', 'March to October for green valleys and open roads, with tulips in April and autumn colour in October. For snow, December to February.'],
      ['How many days do we need?', 'Six nights and seven days covers Srinagar, Sonmarg, Gulmarg and Pahalgam without rushing. Five days is possible if you skip Pahalgam.'],
      ['Is Kashmir safe for tourists?', 'Tourist areas are open and busy in season. Check current travel advisories before you book, and follow your driver’s and hotel’s advice on the day.'],
      ['Does the package include the Gulmarg gondola?', 'It is optional in most tiers. The itinerary and tier list show what is included and what you pay locally.'],
    ],
    related: ['goldentriangle', 'kerala', 'goa'],
  },

  goldentriangle: {
    place: 'the Golden Triangle',
    h1: 'Golden Triangle tour package from Bengaluru',
    intro: 'The Golden Triangle links Delhi, Agra and Jaipur: the Red Fort and old Delhi, the Taj Mahal, and the forts and palaces of the Pink City. It is the standard first look at north India and works for families, parents and international guests alike. The distances are short, but plan for road travel on most days.',
    best: 'October to March',
    seasons: [
      ['Cool and clear', 'October to March', 'Comfortable for sightseeing all day. December and January bring cold mornings and fog, which can delay flights and slow the roads.'],
      ['Hot', 'April to June', 'Very hot, often above 40°C. Start early and rest in the afternoon.'],
      ['Monsoon', 'July to September', 'Humid and rainy, with fewer tourists and lower prices. Showers are usually short.'],
    ],
    getting: 'Delhi (DEL) is about 2 hours 40 minutes from Bengaluru by air, and Jaipur (JAI) about 2 hours 30 minutes, so you can fly into one city and out of another. By road, Delhi to Agra is roughly 230 km and Agra to Jaipur about 240 km, each around four to five hours.',
    routes: ['bengaluru-to-delhi', 'bengaluru-to-jaipur'],
    domestic: true,
    who: ['Families and parents who want culture without a long flight.', 'First-time visitors to north India.', 'History and architecture lovers.', 'Travellers with only five or six days.'],
    tips: ['The Taj Mahal is closed on Fridays; plan your Agra day around it.', 'Go to the Taj at opening time for softer light and fewer people.', 'In winter, allow buffer time for fog-related flight delays on the way in and out.', 'Carry your ID for monument entry and keep small notes for tips.'],
    faqs: [
      ['How many days do we need for the Golden Triangle?', 'Five to six days covers the three cities and the road between them without rushing.'],
      ['Is the Taj Mahal included?', 'Yes, the Agra day is built around it. Entry tickets are listed in the inclusions of each tier.'],
      ['Which is the best month?', 'November to February has the best weather, and October and March are also comfortable.'],
      ['Can we add Varanasi or Ranthambore?', 'Yes. Tell us your dates and we extend the itinerary; it changes the price.'],
    ],
    related: ['kashmir', 'kerala', 'goa'],
  },

  goa: {
    place: 'Goa',
    h1: 'Goa tour package from Bengaluru',
    intro: 'Goa is the easy long weekend from Bengaluru: a one-hour flight, beaches that suit different moods, old Portuguese churches and good food. North Goa has the energy, the markets and the shacks; South Goa is quieter and better for resorts and long beach walks. Pick one base rather than switching every night.',
    best: 'November to February',
    seasons: [
      ['Peak', 'November to February', 'Dry and sunny with every beach shack open. The busiest and dearest weeks are Christmas and New Year.'],
      ['Warm', 'March to May', 'Hot and humid but good for pool days, and prices fall.'],
      ['Monsoon', 'June to September', 'Heavy rain and rough seas, and many beach shacks and water sports close. Quiet, green and cheap, and swimming is often not allowed.'],
    ],
    getting: 'Goa has two airports: Dabolim (GOI) in the south and Manohar International at Mopa (GOX) in the north. Pick the one closer to your hotel, since the drive between the two is long. Either is about one hour from Bengaluru by air.',
    routes: ['bengaluru-to-goa'],
    domestic: true,
    who: ['Friends planning a long weekend.', 'Couples after beach time and good food.', 'Families wanting a short trip without a passport.', 'Anyone who wants a holiday of three or four days.'],
    tips: ['Choose North or South Goa to suit your plan; transfers between them take one to two hours.', 'Book Christmas and New Year at least two months ahead.', 'Rent a scooter or car only if you are comfortable with local roads; otherwise use app cabs or hire a driver for the day.', 'Check flag colours on the beach before swimming; lifeguards post warnings.'],
    faqs: [
      ['How many days are enough for Goa?', 'Three nights and four days is a good first trip. Five days lets you cover both North and South Goa.'],
      ['Is Goa good in the monsoon?', 'It is quiet and green, but most beach shacks and water sports close and swimming is restricted. Choose it for a rest, not a beach holiday.'],
      ['North Goa or South Goa?', 'North for nightlife, markets and a lively beach scene; South for calm beaches and resorts.'],
      ['What ID do I carry?', 'A valid government photo ID such as Aadhaar or passport. No visa is needed.'],
    ],
    related: ['kerala', 'goldentriangle', 'kashmir'],
  },

  'umrah-pkg': {
    place: 'Umrah',
    h1: 'Umrah package from Bengaluru',
    intro: 'An Umrah journey is easier when the practical parts are settled in advance: the visa, flights, hotels near the Haram in Makkah and Madinah, transfers and a co-ordinator to guide you through the rituals. This guide sets out what to plan, when to travel, and what to carry.',
    best: 'Outside Hajj weeks',
    seasons: [
      ['Quieter', 'After Hajj to before Ramadan', 'Fewer pilgrims, easier access and lower prices. Weather is hot in the summer months.'],
      ['Cooler months', 'November to February', 'Comfortable weather for the walks between the hotel and the Haram. Popular with families and during school holidays.'],
      ['Ramadan', 'dates change every year', 'The most sought-after time, and the busiest and dearest. Book months ahead.'],
    ],
    getting: 'Jeddah (JED) and Madinah (MED) are about 5 hours 50 minutes from Bengaluru, with nonstop and one-stop options depending on the season. Saudi Arabia is 2 hours 30 minutes behind India. From Jeddah to Makkah is roughly an hour and a half by road, and Makkah to Madinah roughly four to five hours.',
    routes: ['bengaluru-to-jeddah', 'bengaluru-to-madinah'],
    visa: 'Saudi Arabia',
    who: ['Individuals and couples performing Umrah for the first time.', 'Families travelling with parents.', 'Groups with a local co-ordinator.', 'Those who want hotels within walking distance of the Haram.'],
    tips: ['Ask for the walking distance from the hotel to the Haram in metres, not in “near” or “close”.', 'Carry a valid meningitis vaccination certificate, which Saudi Arabia asks for from Umrah pilgrims.', 'Islamic calendar dates move about ten or eleven days earlier each year, so Ramadan and Hajj dates change every year.', 'Wear comfortable, broken-in footwear for the long walks in the Haram.'],
    faqs: [
      ['How long does the Umrah visa take?', 'Typically five to ten working days, though peak months are slower. See the visa line on this page for the typical time.'],
      ['How many nights should we plan?', 'Ten to fourteen nights is common: about half in Makkah and half in Madinah, plus time for Ziyarat.'],
      ['Can women travel without a mahram?', 'Saudi rules on this have changed in recent years. We confirm the current rule for your age and group before you book.'],
      ['Are hotels close to the Haram?', 'We quote the walking distance in metres for each hotel so you can choose by distance and budget.'],
    ],
    related: ['dubai', 'maldives', 'singapore'],
  },
}

/* Date the guide text was last checked; shown on the page and published as dateModified. Update it when you review the text. */
export const GUIDE_UPDATED = '2026-12-16'
export const GUIDE_IDS = Object.keys(GUIDES)
/* URL slug per guide; defaults to the package id. The Umrah package id is internal, so its guide lives at /destinations/umrah. */
const GUIDE_SLUGS = { 'umrah-pkg': 'umrah' }
export const guidePath = (id) => `/destinations/${GUIDE_SLUGS[id] || id}`
export const guideIdFor = (slug) => GUIDE_IDS.find((id) => (GUIDE_SLUGS[id] || id) === slug)
export const guideLabel = (g) => g.place.replace(/^the /, '')

/* Month-by-month suitability, January to December: 2 = best time, 1 = fine, 0 = not ideal (weather, crowds or closures).
   Written to agree with each guide's season cards above. */
export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MONTH_RATINGS = {
  dubai: '222100000122',
  maldives: '222210000012',
  bali: '001222222210',
  singapore: '122211111111',
  europe: '000122222101',
  thailand: '221110000022',
  kerala: '222110001222',
  kashmir: '112222222211',
  goldentriangle: '222100111222',
  goa: '221110000122',
  'umrah-pkg': '221111111122',
}
export const monthRating = (id, m) => Number(MONTH_RATINGS[id]?.[m] ?? 1)
export const RATING_TEXT = {
  2: 'One of the best months to go',
  1: 'A good month, with some trade-offs',
  0: 'Not the ideal month',
}

/* Extra items for the packing checklist, on top of the documents and basics every trip needs. */
export const PACK_EXTRAS = {
  dubai: ['Light layers for strongly air-conditioned malls', 'Modest clothing for mosques and older districts', 'Sunglasses and a hat for the desert'],
  maldives: ['Reef-safe sunscreen', 'Rash guard and swimwear', 'Waterproof phone pouch'],
  bali: ['Sarong for temple visits', 'Insect repellent', 'Light rain jacket'],
  singapore: ['Compact umbrella', 'Comfortable walking shoes', 'Contactless bank card for the metro'],
  europe: ['Travel insurance certificate', 'Layers and a light waterproof jacket', 'Plug adapter for European sockets', 'Some euros and a card for card-only places'],
  thailand: ['Covered clothing for temples', 'Sunscreen and a hat', 'Light rain jacket'],
  kerala: ['Light rain jacket', 'Insect repellent', 'Comfortable shoes for hill walks'],
  kashmir: ['Warm layers, even in summer evenings', 'Postpaid SIM or offline maps', 'Comfortable shoes for meadow walks'],
  goldentriangle: ['Sun hat and water bottle', 'Easy-to-remove shoes for monuments', 'Small notes for tips'],
  goa: ['Swimwear and sunscreen', 'Flip-flops', 'Light cover-up for churches'],
  'umrah-pkg': ['Ihram set and a belt bag', 'Meningitis vaccination certificate', 'Broken-in comfortable footwear', 'Small prayer book or dua list'],
}
