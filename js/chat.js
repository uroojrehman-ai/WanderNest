const TravelData = {
destinations: [
    {
      id: 1,
      name: "Bali, Indonesia",
      description:
        "Tropical paradise with stunning beaches, ancient temples, and vibrant culture. Experience the perfect blend of relaxation and adventure in this Indonesian gem.",
      image: "images/bali-tropical.jpg",
      price: 899,
      rating: 4.8,
      country: "Indonesia",
      continent: "Asia",
      highlights: ["Beautiful beaches", "Ancient temples", "Rice terraces", "Vibrant nightlife"],
      bestTime: "April to October",
      duration: "7-14 days",
      activities: ["Surfing", "Temple visits", "Rice terrace tours", "Spa treatments", "Volcano hiking"],
      accommodations: ["Luxury resorts", "Beach villas", "Boutique hotels", "Traditional homestays"],
      transport: ["International flights", "Local buses", "Motorbike rentals", "Private drivers"],
      gallery: [
        "images/bali-tropical.jpg",
        "images/bali.jpg",
        "images/bali2.jpeg",
      ],
    },
    {
      id: 2,
      name: "Paris, France",
      description:
        "City of lights with iconic landmarks, world-class museums, and romantic atmosphere. Discover art, culture, and cuisine in the heart of Europe.",
      image: "images/paris.jpg",
      price: 1299,
      rating: 4.9,
      country: "France",
      continent: "Europe",
      highlights: ["Eiffel Tower", "Louvre Museum", "Notre-Dame", "Champs-Élysées"],
      bestTime: "April to June, September to October",
      duration: "5-10 days",
      activities: ["Museum visits", "Seine river cruise", "Café culture", "Shopping", "Architecture tours"],
      accommodations: ["Luxury hotels", "Boutique properties", "Historic buildings", "Modern apartments"],
      transport: ["Metro system", "Buses", "Taxis", "Walking tours", "Bike rentals"],
      gallery: [
        "images/paris.jpg",
        "images/paris2.jpeg",
        "images/paris3.jpeg",
      ],
    },
    {
      id: 3,
      name: "Tokyo, Japan",
      description:
        "Modern metropolis blending traditional culture with cutting-edge technology. Experience unique cuisine and fascinating traditions.",
      image: "images/tokyo.jpg",
      price: 1599,
      rating: 4.7,
      country: "Japan",
      continent: "Asia",
      highlights: ["Shibuya Crossing", "Mount Fuji", "Traditional temples", "Modern technology"],
      bestTime: "March to May, September to November",
      duration: "7-12 days",
      activities: [
        "Temple visits",
        "Sushi experiences",
        "Technology tours",
        "Cherry blossom viewing",
        "Traditional ceremonies",
      ],
      accommodations: ["Ryokans", "Modern hotels", "Capsule hotels", "Business hotels"],
      transport: ["JR Pass trains", "Subway system", "Buses", "Taxis", "Walking"],
      gallery: [
        "images/tokyo.jpg",
        "images/tokyo2.jpeg",
        "images/tokyo3.jpeg",
      ],
    },
    {
  id: 4,
  name: "New York City, USA",
  description:
    "The city that never sleeps with iconic skylines, Broadway shows, and diverse neighborhoods.",
  image: "images/ny3.jpg",
  price: 1199,
  rating: 4.6,
  country: "USA",
  continent: "North America",
  highlights: ["Statue of Liberty", "Central Park", "Broadway", "Times Square"],
  bestTime: "April to June, September to November",
  duration: "5-8 days",
  activities: [
    "Broadway shows",
    "City sightseeing tours",
    "Museum visits",
    "Central Park biking",
    "Nightlife experiences",
  ],
  accommodations: [
    "Luxury hotels",
    "Boutique hotels",
    "Airbnb apartments",
    "Hostels",
  ],
  transport: ["Subway", "Yellow cabs", "Buses", "Walking"],
  gallery: [
    "images/york.jpeg",
    "images/ny2.jpeg",
    "images/ny3.jpg",
  ],
},
{
  id: 5,
  name: "Rome, Italy",
  description:
    "Eternal city with ancient history, magnificent architecture, and incredible cuisine.",
  image: "images/rome2.jpg",
  price: 1099,
  rating: 4.8,
  country: "Italy",
  continent: "Europe",
  highlights: ["Colosseum", "Vatican City", "Trevi Fountain", "Roman Forum"],
  bestTime: "April to June, September to October",
  duration: "5-9 days",
  activities: [
    "Historical walking tours",
    "Food and wine tastings",
    "Vatican City exploration",
    "Trevi Fountain visit",
    "Colosseum guided tour",
  ],
  accommodations: [
    "Boutique hotels",
    "Luxury resorts",
    "Budget hostels",
    "Apartments",
  ],
  transport: ["Metro", "Buses", "Trams", "Walking"],
  gallery: [
    "images/rome.jpeg",
    "images/rome2.jpg",
    "images/rome.jpg",
  ],
},
{
  id: 6,
  name: "Sydney, Australia",
  description:
    "Harbor city with stunning beaches, iconic opera house, and laid-back lifestyle.",
  image: "images/Sydney.jpeg",
  price: 1799,
  rating: 4.7,
  country: "Australia",
  continent: "Oceania",
  highlights: ["Opera House", "Harbor Bridge", "Bondi Beach", "Blue Mountains"],
  bestTime: "September to November, March to May",
  duration: "7-14 days",
  activities: [
    "Harbor cruises",
    "Beach surfing",
    "Blue Mountains hiking",
    "Opera House tours",
    "Wildlife encounters",
  ],
  accommodations: [
    "Luxury hotels",
    "Beach resorts",
    "Hostels",
    "Serviced apartments",
  ],
  transport: ["Ferries", "Trains", "Buses", "Walking"],
  gallery: [
    "images/sydney1.jpeg",
    "images/sydney2.jpeg",
    "images/sydney.jpeg",
  ],
},
{
  id: 7,
  name: "Moscow, Russia",
  description:
    "Historic capital with colorful cathedrals, grand palaces, and rich cultural heritage.",
  image: "images/moscow2.jpg",
  price: 1199,
  rating: 4.5,
  country: "Russia",
  continent: "Europe",
  highlights: ["Red Square", "Kremlin", "St. Basil's Cathedral", "Bolshoi Theatre"],
  bestTime: "May to September",
  duration: "5-8 days",
  activities: [
    "Kremlin & Red Square tour",
    "Bolshoi Theatre performance",
    "Museum visits (Pushkin, Lenin)",
    "Walking the Arbat Street",
    "River cruise on Moskva"
  ],
  accommodations: ["Central luxury hotels", "Boutique guesthouses", "Business hotels"],
  transport: ["Metro", "Buses", "Taxis", "Walking"],
  gallery: ["images/moscow1.jpg",
     "images/moscow.jpeg", 
     "images/moscow2.jpg"]
},
{
  id: 8,
  name: "Seoul, South Korea",
  description:
    "Vibrant city blending modern technology with ancient palaces and traditions.",
  image: "images/seoul.jpeg",
  price: 1099,
  rating: 4.7,
  country: "South Korea",
  continent: "Asia",
  highlights: ["Gyeongbokgung Palace", "Bukchon Hanok Village", "N Seoul Tower", "Myeongdong"],
  bestTime: "April to June, September to November",
  duration: "5-9 days",
  activities: [
    "Palace and hanok village tours",
    "K-pop / street culture exploration",
    "Street food & market visits",
    "N Seoul Tower sunset visit",
    "DMZ half-day excursion"
  ],
  accommodations: ["City hotels", "Hanok stays", "Business hotels", "Guesthouses"],
  transport: ["Subway", "Buses", "Taxis", "KTX (for day trips)"],
  gallery: ["images/seoul1.jpeg", "images/seoul.jpeg", "images/seoul3.jpeg"]
},
{
  id: 9,
  name: "Cairo, Egypt",
  description:
    "Gateway to ancient wonders with timeless pyramids, Nile cruises and bustling bazaars.",
  image: "images/cairo.jpeg",
  price: 899,
  rating: 4.6,
  country: "Egypt",
  continent: "Africa",
  highlights: ["Pyramids of Giza", "Sphinx", "Egyptian Museum", "Khan El-Khalili"],
  bestTime: "October to April",
  duration: "4-7 days",
  activities: [
    "Giza pyramid complex tour",
    "Egyptian Museum visit",
    "Nile dinner cruise",
    "Old Cairo & Coptic sites",
    "Shopping at Khan El-Khalili"
  ],
  accommodations: ["Riverside hotels", "Historic boutique hotels", "Budget hotels"],
  transport: ["Taxis", "Metro", "Private transfers", "Walking in old quarters"],
  gallery: ["images/cairo1.jpeg", "images/cairo.jpeg", "images/cairo3.jpeg"]
},
{
  id: 10,
  name: "Toronto, Canada",
  description:
    "Modern Canadian city with diverse culture, iconic skyline and nearby natural wonders.",
  image: "images/toronto.jpeg",
  price: 1299,
  rating: 4.6,
  country: "Canada",
  continent: "North America",
  highlights: ["CN Tower", "Toronto Islands", "Royal Ontario Museum", "Niagara Falls"],
  bestTime: "May to September",
  duration: "4-8 days",
  activities: [
    "CN Tower & EdgeWalk (optional)",
    "Toronto Islands day trip",
    "Museums & art galleries",
    "Food neighbourhood tours",
    "Niagara Falls excursion"
  ],
  accommodations: ["Downtown hotels", "Boutique stays", "Serviced apartments"],
  transport: ["TTC (subway/trams/buses)", "Taxis/Rideshare", "Ferries to islands"],
  gallery: ["images/toronto1.jpeg", "images/toronto.jpeg", "images/toronto3.jpeg"]
},
{
  id: 11,
  name: "Rio de Janeiro, Brazil",
  description:
    "Colorful city with samba rhythms, golden beaches and dramatic landscapes.",
  image: "images/rio.jpeg",
  price: 1399,
  rating: 4.7,
  country: "Brazil",
  continent: "South America",
  highlights: ["Christ the Redeemer", "Sugarloaf Mountain", "Copacabana", "Sambadrome"],
  bestTime: "December to March",
  duration: "5-9 days",
  activities: [
    "Cable car to Sugarloaf Mountain",
    "Christ the Redeemer visit",
    "Beach time at Copacabana/Ipanema",
    "Samba show/nightlife",
    "Hiking in Tijuca Forest"
  ],
  accommodations: ["Beachfront hotels", "Boutique guesthouses", "Budget hostels"],
  transport: ["Taxis/Uber", "Buses", "Metro", "Walking in safe areas"],
  gallery: ["images/rio1.jpeg", "images/rio.jpeg", "images/rio3.jpeg"]
},
{
  id: 12,
  name: "Berlin, Germany",
  description:
    "Dynamic city known for history, art, nightlife and cutting-edge culture.",
  image: "images/berlin.jpeg",
  price: 999,
  rating: 4.5,
  country: "Germany",
  continent: "Europe",
  highlights: ["Brandenburg Gate", "Berlin Wall", "Museum Island", "Alexanderplatz"],
  bestTime: "May to September",
  duration: "4-7 days",
  activities: [
    "Historical walking tours",
    "Museum Island visits",
    "Street art & alternative neighbourhoods",
    "Boat cruise on Spree",
    "Nightlife & clubbing"
  ],
  accommodations: ["Central hotels", "Boutique hostels", "Apartments"],
  transport: ["U-Bahn/S-Bahn", "Trams", "Buses", "Bikes"],
  gallery: ["images/berlin1.jpeg", "images/berlin.jpeg", "images/berlin3.jpeg"]
},
{
  id: 13,
  name: "Singapore",
  description:
    "Futuristic city-state famous for gardens, skyscrapers and cultural diversity.",
  image: "images/singapore.jpeg",
  price: 1299,
  rating: 4.8,
  country: "Singapore",
  continent: "Asia",
  highlights: ["Marina Bay Sands", "Gardens by the Bay", "Sentosa", "Chinatown"],
  bestTime: "February to April, November to December",
  duration: "3-6 days",
  activities: [
    "Gardens by the Bay visit",
    "Marina Bay Sands observation",
    "Universal Studios Sentosa",
    "Hawker centre food tours",
    "Night Safari at the zoo"
  ],
  accommodations: ["Luxury hotels", "Business hotels", "Boutique stays"],
  transport: ["MRT (subway)", "Buses", "Taxis", "Walking"],
  gallery: ["images/singapore1.jpeg", "images/singapore.jpeg", "images/singapore3.jpeg"]
},
{
  id: 14,
  name: "Venice, Italy",
  description:
    "Romantic floating city with canals, gondolas and historic piazzas.",
  image: "images/venice.jpeg",
  price: 1099,
  rating: 4.7,
  country: "Italy",
  continent: "Europe",
  highlights: ["Grand Canal", "St. Mark’s Basilica", "Rialto Bridge", "Doge’s Palace"],
  bestTime: "April to June, September to October",
  duration: "3-5 days",
  activities: [
    "Gondola ride on Grand Canal",
    "St. Mark’s Basilica & Doge’s Palace",
    "Explore Rialto market",
    "Island hop (Murano/Burano)",
    "Walks in narrow alleys & piazzas"
  ],
  accommodations: ["Canal-side hotels", "Historic guesthouses", "Boutique B&Bs"],
  transport: ["Vaporetto (waterbus)", "Water taxi", "Walking"],
  gallery: ["images/venice1.jpeg", "images/venice.jpeg", "images/venice3.jpeg"]
},
{
  id: 15,
  name: "Los Angeles, USA",
  description:
    "Entertainment capital with sunny beaches, Hollywood glamour and vibrant culture.",
  image: "images/losangeles.jpeg",
  price: 1399,
  rating: 4.5,
  country: "USA",
  continent: "North America",
  highlights: ["Hollywood Sign", "Santa Monica Pier", "Universal Studios", "Venice Beach"],
  bestTime: "March to May, September to November",
  duration: "4-8 days",
  activities: [
    "Hollywood & studio tours",
    "Beach days at Santa Monica/Venice",
    "Griffith Observatory visit",
    "Shopping on Rodeo Drive",
    "Theme parks (Universal/Disney - optional)"
  ],
  accommodations: ["Beach hotels", "Downtown hotels", "Vacation rentals"],
  transport: ["Car rental (recommended)", "Metro", "Taxis/Rideshare"],
  gallery: ["images/losangeles1.jpeg", "images/losangeles.jpeg", "images/losangeles3.jpeg"]
},
{
  id: 16,
  name: "Hanoi, Vietnam",
  description:
    "Bustling capital with rich history, street food culture and scenic lakes.",
  image: "images/hanoi.jpeg",
  price: 799,
  rating: 4.6,
  country: "Vietnam",
  continent: "Asia",
  highlights: ["Hoan Kiem Lake", "Old Quarter", "Ho Chi Minh Mausoleum", "Temple of Literature"],
  bestTime: "October to April",
  duration: "3-6 days",
  activities: [
    "Old Quarter walking & food tour",
    "Street-side coffee experiences",
    "Day trip to Halong Bay (optional)",
    "Temple & museum visits",
    "Cycling in surrounding villages"
  ],
  accommodations: ["Boutique hotels", "Guesthouses", "Budget hotels"],
  transport: ["Taxis", "Motorbike taxis (GrabBike)", "Buses", "Walking"],
  gallery: ["images/hanoi1.jpeg", "images/hanoi.jpeg", "images/hanoi3.jpeg"]
},
{
  id: 17,
  name: "Prague, Czech Republic",
  description:
    "Fairy-tale city with medieval streets, gothic churches and charming bridges.",
  image: "images/prague.jpeg",
  price: 999,
  rating: 4.7,
  country: "Czech Republic",
  continent: "Europe",
  highlights: ["Charles Bridge", "Prague Castle", "Old Town Square", "Astronomical Clock"],
  bestTime: "May to September",
  duration: "4-7 days",
  activities: [
    "Prague Castle complex tour",
    "Charles Bridge & Vltava river walk",
    "Old Town Square exploration",
    "Local craft beer tasting",
    "Classical music/concert evening"
  ],
  accommodations: ["Historic hotels", "Boutique pensions", "Apartments"],
  transport: ["Trams", "Metro", "Walking"],
  gallery: ["images/prague1.jpeg", "images/prague.jpeg", "images/prague3.jpeg"]
},
{
  id: 18,
  name: "Buenos Aires, Argentina",
  description:
    "Passionate city with tango culture, grand boulevards and rich cuisine.",
  image: "images/buenosaires.jpeg",
  price: 1199,
  rating: 4.6,
  country: "Argentina",
  continent: "South America",
  highlights: ["La Boca", "Recoleta Cemetery", "Teatro Colón", "Plaza de Mayo"],
  bestTime: "March to May, September to November",
  duration: "5-8 days",
  activities: [
    "Tango show and lessons",
    "Historic neighbourhood walking tours",
    "Steakhouse (asado) dining experiences",
    "Recoleta & museums",
    "Day trip to Tigre Delta"
  ],
  accommodations: ["Boutique hotels", "Classic downtown hotels", "Apartments"],
  transport: ["Subte (metro)", "Buses", "Taxis/Rideshare"],
  gallery: ["images/buenosaires1.jpeg", "images/buenosaires.jpeg", "images/buenosaires3.jpeg"]
},
{
  id: 20,
  name: "Auckland, New Zealand",
  description:
    "Harbour city with volcanic landscapes, Maori culture and adventure sports.",
  image: "images/auckland.jpeg",
  price: 1499,
  rating: 4.7,
  country: "New Zealand",
  continent: "Oceania",
  highlights: ["Sky Tower", "Waiheke Island", "Auckland Harbour", "Rangitoto Island"],
  bestTime: "December to March",
  duration: "5-9 days",
  activities: [
    "Harbour cruises",
    "Waiheke Island wine tours",
    "Rangitoto volcanic island hike",
    "Maori cultural experiences",
    "Adventure sports (kayak, sailing)"
  ],
  accommodations: ["Harbour hotels", "Boutique B&Bs", "Serviced apartments"],
  transport: ["Ferries", "Trains", "Buses", "Car rental for day trips"],
  gallery: ["images/auckland1.jpeg", "images/auckland.jpeg", "images/auckland3.jpeg"]
},
{
  id: 21,
  name: "Barcelona, Spain",
  description:
    "Vibrant city famous for Gaudí’s architecture, Mediterranean beaches, and lively culture.",
  image: "images/barcelona.jpeg",
  price: 999,
  rating: 4.7,
  country: "Spain",
  continent: "Europe",
  highlights: ["Sagrada Família", "Park Güell", "La Rambla", "Gothic Quarter"],
  bestTime: "May to June, September to October",
  duration: "5-8 days",
  activities: [
    "Gaudí architecture tours",
    "Tapas and wine tasting",
    "Beach relaxation",
    "Flamenco shows",
    "Gothic Quarter walking tour",
  ],
  accommodations: ["Luxury hotels", "Boutique hostels", "Beach resorts", "Apartments"],
  transport: ["Metro", "Trams", "Buses", "Walking"],
  gallery: [
    "images/barcelona1.jpeg",
    "images/barcelona.jpeg",
    "images/barcelona3.jpeg",
  ],
},
{
  id: 22,
  name: "Cape Town, South Africa",
  description:
    "Coastal city with breathtaking landscapes, cultural diversity, and Table Mountain views.",
  image: "images/capetown.jpeg",
  price: 899,
  rating: 4.6,
  country: "South Africa",
  continent: "Africa",
  highlights: ["Table Mountain", "Cape Point", "Robben Island", "V&A Waterfront"],
  bestTime: "November to March",
  duration: "6-10 days",
  activities: [
    "Table Mountain cable car ride",
    "Cape Point tours",
    "Robben Island museum visit",
    "Wine tasting in Stellenbosch",
    "Beach activities",
  ],
  accommodations: ["Guesthouses", "Luxury hotels", "Beach lodges", "Backpacker hostels"],
  transport: ["Car rentals", "Minibus taxis", "MyCiTi bus service", "Walking"],
  gallery: [
    "images/capetown1.jpeg",
    "images/capetown.jpeg",
    "images/capetown3.jpeg",
  ],
},
{
  id: 23,
  name: "Marrakech, Morocco",
  description:
    "A city of vibrant souks, historic palaces, and desert adventures blending tradition and charm.",
  image: "images/marrakech.jpeg",
  price: 799,
  rating: 4.5,
  country: "Morocco",
  continent: "Africa",
  highlights: ["Jemaa el-Fnaa", "Bahia Palace", "Sahara Desert tours", "Medina markets"],
  bestTime: "March to May, September to November",
  duration: "4-7 days",
  activities: [
    "Exploring souks and markets",
    "Camel rides in Sahara",
    "Visiting Bahia Palace",
    "Moroccan cooking classes",
    "Traditional hammam experience",
  ],
  accommodations: ["Riads", "Luxury hotels", "Guesthouses", "Boutique lodges"],
  transport: ["Taxis", "Buses", "Car rentals", "Walking"],
  gallery: [
    "images/marrakech1.jpeg",
    "images/marrakech.jpeg",
    "images/marrakech3.jpeg",
  ],
},
{
  id: 24,
  name: "Fiji Islands",
  description:
    "Tropical paradise with pristine beaches, coral reefs, and warm island hospitality.",
  image: "images/fiji.jpeg",
  price: 1899,
  rating: 4.8,
  country: "Fiji",
  continent: "Oceania",
  highlights: ["Coral Coast", "Mamanuca Islands", "Snorkeling", "Traditional villages"],
  bestTime: "May to October",
  duration: "7-12 days",
  activities: [
    "Snorkeling and scuba diving",
    "Island hopping",
    "Traditional Fijian ceremonies",
    "Beach relaxation",
    "Hiking in rainforests",
  ],
  accommodations: ["Beach resorts", "Overwater bungalows", "Guesthouses", "Eco-lodges"],
  transport: ["Domestic flights", "Ferries", "Buses", "Walking"],
  gallery: [
    "images/fiji1.jpeg",
    "images/fiji.jpeg",
    "images/fiji3.jpeg",
  ],
},
  ],

    tours: [
  {
    id: 1,
    name: "Bali Adventure Package",
    description: "Experience the best of Bali with temple visits, volcano hiking, and beach relaxation",
    image: "images/baliad.jpeg",
    price: 999,
    rating: 4.5,
    country: "Indonesia",
    continent: "Asia",
    highlights: ["Mount Batur sunrise", "Temple tours", "Rice terraces", "Beach time"],
    bestTime: "April to October",
    duration: "7 days",
    activities: ["Temple visits", "Volcano hiking", "Beach relaxation", "Cultural shows"],
    accommodations: ["Resorts", "Boutique hotels", "Villas"],
    transport: ["Private car", "Buses", "Scooter rentals"],
    gallery: ["images/bali1.jpeg", "images/baliad.jpeg", "images/bali2.jpeg"]
  },
  {
    id: 2,
    name: "Paris Cultural Experience",
    description: "Immerse yourself in Parisian culture with museum tours, cooking classes, and historic walks",
    image: "images/pariscultural.jpeg",
    price: 1000,
    rating: 4.5,
    country: "France",
    continent: "Europe",
    highlights: ["Louvre tour", "Cooking class", "Seine cruise", "Montmartre walk"],
    bestTime: "April to June, September to November",
    duration: "5 days",
    activities: ["Museum tours", "Cooking class", "Seine cruise", "City walks"],
    accommodations: ["Hotels", "Boutique stays", "Apartments"],
    transport: ["Metro", "Buses", "Walking tours"],
    gallery: ["images/paris1.jpeg", "images/pariscultural.jpeg", "images/paris2.jpeg"]
  },
  {
    id: 3,
    name: "Tokyo Food & Culture Tour",
    description: "Discover Tokyo's culinary scene and traditional culture in this immersive experience",
    image: "images/experience.jpeg",
    price: 1799,
    rating: 4.0,
    country: "Japan",
    continent: "Asia",
    highlights: ["Sushi making", "Temple visits", "Street food", "Tea ceremony"],
    bestTime: "March to May, September to November",
    duration: "6 days",
    activities: ["Food tours", "Temple visits", "Shopping", "Tea ceremony"],
    accommodations: ["Hotels", "Ryokans", "Guesthouses"],
    transport: ["Metro", "Trains", "Buses"],
    gallery: ["images/tokyo1.jpeg", "images/experience.jpeg", "images/tokyo2.jpeg"]
  },
  {
    id: 4,
    name: "African Safari Adventure",
    description: "Witness the Big Five and experience the African wilderness in this thrilling safari",
    image: "images/africansafari.jpg",
    price: 2499,
    rating: 4.0,
    country: "Kenya & Tanzania",
    continent: "Africa",
    highlights: ["Big Five viewing", "Masai Mara", "Serengeti", "Cultural visits"],
    bestTime: "June to October",
    duration: "10 days",
    activities: ["Game drives", "Wildlife viewing", "Cultural village visits", "Photography"],
    accommodations: ["Safari lodges", "Campsites", "Resorts"],
    transport: ["4x4 Jeeps", "Safari vehicles", "Domestic flights"],
    gallery: ["images/safari1.jpeg", "images/africansafari.jpg", "images/safari2.jpeg"]
  },
  {
    id: 5,
    name: "Mediterranean Relaxation",
    description: "Unwind in the beautiful Greek islands with spa treatments and beach time",
    image: "images/meditaria.jpeg",
    price: 500,
    rating: 4.5,
    country: "Greece",
    continent: "Europe",
    highlights: ["Santorini sunset", "Mykonos beaches", "Spa treatments", "Island hopping"],
    bestTime: "May to September",
    duration: "8 days",
    activities: ["Spa sessions", "Beach time", "Boat trips", "Island tours"],
    accommodations: ["Beach resorts", "Villas", "Boutique hotels"],
    transport: ["Ferries", "Rental cars", "Taxis"],
    gallery: ["images/greece1.jpeg", "images/meditaria.jpeg", "images/greece2.jpeg"]
  },
  {
    id: 6,
    name: "New York City Explorer",
    description: "Discover the best of NYC with Broadway shows, food tours, and iconic landmarks",
    image: "images/nycity.jpeg",
    price: 500,
    rating: 4.0,
    country: "USA",
    continent: "North America",
    highlights: ["Broadway show", "Central Park", "Food tour", "Statue of Liberty"],
    bestTime: "April to June, September to November",
    duration: "4 days",
    activities: ["Broadway shows", "Food tours", "City walks", "Sightseeing"],
    accommodations: ["Hotels", "Boutique stays", "Apartments"],
    transport: ["Subway", "Taxis", "Buses"],
    gallery: ["images/ny1.jpeg", "images/nycity.jpeg", "images/ny2.jpeg"]
  },
  {
    id: 7,
    name: "Sydney Coastal Escape",
    description: "Explore Sydney’s harbor, relax on Bondi Beach, and enjoy stunning coastal views",
    image: "images/sydney2.jpeg",
    price: 1699,
    rating: 3.5,
    country: "Australia",
    continent: "Oceania",
    highlights: ["Sydney Opera House", "Harbor Bridge climb", "Bondi Beach", "Coastal walk"],
    bestTime: "September to November, March to May",
    duration: "5 days",
    activities: ["Harbor cruise", "Coastal walk", "Beach time", "City tours"],
    accommodations: ["Hotels", "Beach resorts", "Boutique stays"],
    transport: ["Ferries", "Buses", "Trains"],
    gallery: ["images/sydney1.jpeg", "images/sydney2.jpeg", "images/sydney3.jpeg"]
  },
  {
    id: 8,
    name: "Rome Historical Journey",
    description: "Step into history with guided tours of Rome’s iconic landmarks and hidden gems",
    image: "images/rome.jpg",
    price: 1399,
    rating: 4.5,
    country: "Italy",
    continent: "Europe",
    highlights: ["Colosseum tour", "Vatican City", "Trevi Fountain", "Roman Forum"],
    bestTime: "April to June, September to October",
    duration: "6 days",
    activities: ["Historical tours", "Museum visits", "City walks", "Food tasting"],
    accommodations: ["Hotels", "Boutique stays", "Apartments"],
    transport: ["Metro", "Buses", "Walking tours"],
    gallery: ["images/rome1.jpeg", "images/rome.jpg", "images/rome2.jpeg"]
  },
  {
    id: 9,
    name: "Rio Carnival Experience",
    description: "Feel the energy of Rio with samba shows, beach parties, and cultural exploration",
    image: "images/riotour.jpeg",
    price: 1599,
    rating: 4.5,
    country: "Brazil",
    continent: "South America",
    highlights: ["Carnival parade", "Copacabana Beach", "Sugarloaf Mountain", "Samba show"],
    bestTime: "February (Carnival season)",
    duration: "7 days",
    activities: ["Samba shows", "Parades", "Beach parties", "Sightseeing"],
    accommodations: ["Hotels", "Beach resorts", "Guesthouses"],
    transport: ["Metro", "Buses", "Taxis"],
    gallery: ["images/rio1.jpeg", "images/riotour.jpeg", "images/rio2.jpeg"]
  },
  {
    id: 10,
    name: "Cairo & Nile Cruise",
    description: "Discover ancient Egypt with pyramids, temples, and a luxurious Nile River cruise",
    image: "images/egypttour.jpeg",
    price: 2299,
    rating: 4.0,
    country: "Egypt",
    continent: "Africa",
    highlights: ["Pyramids of Giza", "Luxor Temple", "Valley of Kings", "Nile Cruise"],
    bestTime: "October to April",
    duration: "9 days",
    activities: ["Pyramid tours", "Temple visits", "Cruising", "Historical exploration"],
    accommodations: ["Hotels", "Cruise ships", "Guesthouses"],
    transport: ["Cruise", "Buses", "Domestic flights"],
    gallery: ["images/egypt1.jpeg", "images/egypttour.jpeg", "images/egypt2.jpeg"]
  },
  {
  id: 11,
  name: "Cape Town Adventure",
  description: "Experience South Africa’s stunning landscapes, wine regions, and wildlife in Cape Town",
  image: "images/capetour.jpeg",
  price: 1499,
  rating: 3.5,
  country: "South Africa",
  continent: "Africa",
  highlights: ["Table Mountain", "Cape Point", "Wine tasting", "Robben Island"],
  bestTime: "October to March",
  duration: "6 days",
  activities: ["Winery tours", "City sightseeing", "Wildlife viewing", "Cultural visits"],
  accommodations: ["Hotels", "Boutique lodges"],
  transport: ["Rental cars", "Buses", "Domestic flights"],
  gallery: ["images/capetour.jpeg", "images/capetown1.jpeg", "images/capetown2.jpeg"]
},
{
  id: 12,
  name: "Bangkok & Phuket Getaway",
  description: "Enjoy vibrant Bangkok culture and relax on Phuket’s tropical beaches",
  image: "images/thailandtour.jpeg",
  price: 1299,
  rating: 4.6,
  country: "Thailand",
  continent: "Asia",
  highlights: ["Grand Palace", "Floating markets", "Phuket beaches", "Island hopping"],
  bestTime: "November to February",
  duration: "15 days",
  activities: ["City tours", "Beach relaxation", "Island excursions", "Shopping"],
  accommodations: ["Hotels", "Beach resorts"],
  transport: ["Flights", "Transfers", "Boats"],
  gallery: ["images/thailandtour.jpeg", "images/thailand1.jpeg", "images/thailand2.jpeg"]
},
{
  id: 13,
  name: "Swiss Alps Adventure",
  description: "Explore the majestic Swiss Alps with scenic train rides, mountain hikes, and alpine villages",
  image: "images/swissalps.jpeg",
  price: 1999,
  rating: 4.9,
  country: "Switzerland",
  continent: "Europe",
  highlights: ["Matterhorn views", "Glacier Express", "Lake Geneva", "Alpine hiking"],
  bestTime: "June to September",
  duration: "8 days",
  activities: ["Train rides", "Hiking", "Lake tours", "Village exploration"],
  accommodations: ["Mountain lodges", "Hotels"],
  transport: ["Scenic trains", "Buses"],
  gallery: ["images/swissalps.jpeg", "images/swiss1.jpeg", "images/swiss2.jpeg"]
},
{
  id: 14,
  name: "Maldives Luxury Escape",
  description: "Indulge in overwater villas, crystal-clear lagoons, and ultimate relaxation in the Maldives",
  image: "images/maldives.jpeg",
  price: 2599,
  rating: 4.8,
  country: "Maldives",
  continent: "Asia",
  highlights: ["Overwater villa stay", "Snorkeling reefs", "Private beach dinners", "Spa treatments"],
  bestTime: "November to April",
  duration: "6 days",
  activities: ["Snorkeling", "Spa sessions", "Beach relaxation", "Water sports"],
  accommodations: ["Luxury resorts", "Overwater villas"],
  transport: ["Seaplanes", "Boats"],
  gallery: ["images/maldives.jpeg", "images/maldives1.jpeg", "images/maldives2.jpeg"]
},
{
  id: 15,
  name: "Iceland Northern Lights Tour",
  description: "Chase the aurora and explore Iceland’s volcanoes, waterfalls, and glaciers",
  image: "images/iceland.jpeg",
  price: 2199,
  rating: 4.9,
  country: "Iceland",
  continent: "Europe",
  highlights: ["Northern Lights", "Blue Lagoon", "Golden Circle", "Glacier hike"],
  bestTime: "September to March",
  duration: "15 days",
  activities: ["Aurora viewing", "Glacier hiking", "Hot springs", "Sightseeing"],
  accommodations: ["Hotels", "Guesthouses"],
  transport: ["Buses", "Guided tours"],
  gallery: ["images/iceland.jpeg", "images/iceland1.jpeg", "images/iceland2.jpeg"]
},
{
  id: 16,
  name: "Dubai Desert Luxury",
  description: "Discover Dubai’s skyscrapers, desert safaris, and luxury shopping experiences",
  image: "images/dubai.jpeg",
  price: 1899,
  rating: 4.7,
  country: "UAE",
  continent: "Asia",
  highlights: ["Burj Khalifa", "Desert safari", "Dubai Mall", "Palm Jumeirah"],
  bestTime: "November to March",
  duration: "5 days",
  activities: ["Shopping", "Desert safari", "City tours", "Beach time"],
  accommodations: ["Luxury hotels", "Desert resorts"],
  transport: ["Metro", "Taxis", "Private transfers"],
  gallery: ["images/dubai.jpeg", "images/dubai1.jpeg", "images/dubai2.jpeg"]
},
{
  id: 17,
  name: "Canadian Rockies Expedition",
  description: "Journey through the Rockies with wildlife spotting, hiking, and scenic lake views",
  image: "images/canada.jpeg",
  price: 2099,
  rating: 4.8,
  country: "Canada",
  continent: "North America",
  highlights: ["Banff National Park", "Lake Louise", "Jasper Park", "Wildlife tours"],
  bestTime: "June to September",
  duration: "10 days",
  activities: ["Wildlife spotting", "Hiking", "Lake tours", "Scenic drives"],
  accommodations: ["Lodges", "Hotels"],
  transport: ["Trains", "Buses", "Rental cars"],
  gallery: ["images/canada.jpeg", "images/canada1.jpeg", "images/canada2.jpeg"]
},
{
  id: 18,
  name: "Morocco Cultural Discovery",
  description: "Immerse in Morocco’s culture with souks, desert camps, and historic medinas",
  image: "images/morocco.jpeg",
  price: 1699,
  rating: 4.6,
  country: "Morocco",
  continent: "Africa",
  highlights: ["Marrakech souks", "Sahara desert camp", "Fes Medina", "Atlas Mountains"],
  bestTime: "March to May & September to November",
  duration: "7 days",
  activities: ["Desert camping", "City tours", "Shopping in souks", "Hiking"],
  accommodations: ["Riads", "Desert camps"],
  transport: ["Buses", "Trains", "Camel rides"],
  gallery: ["images/morocco.jpeg", "images/morocco1.jpeg", "images/morocco2.jpeg"]
},
  ],

   accommodations:[
    {
        id: 1,
        name: "Luxury Beach Resort Bali",
        description: "Stunning beachfront resort with world-class amenities and breathtaking ocean views",
        image: "images/baliresort.jpeg",
        price: 299,
        rating: 4.8,
        country: "Indonesia",
        continent: "Asia",
        highlights: ["Ocean view", "Private beach", "Infinity pool", "Spa treatments"],
        bestTime: "April to October",
        duration: "5-7 days",
        activities: ["Beach relaxation", "Spa treatments", "Water sports"],
        accommodations: ["Luxury resorts", "Beachfront villas"],
        transport: ["Airport transfers", "Local taxis", "Scooter rentals"],
        gallery: ["images/resort1.jpg", "images/resort2.jpg", "images/baliresort.jpeg"],
        famousFood: [
            { name: "Nasi Goreng", image: "images/food/nasi-goreng.jpeg" },
            { name: "Sate Lilit", image: "images/food/sate-lilit.jpeg" },
            { name: "Babi Guling", image: "images/food/babi-guling.jpeg" },
            { name: "Gado-Gado", image: "images/food/gado-gado.jpeg" }
        ]
    },
    {
        id: 2,
        name: "Boutique Hotel Paris",
        description: "Charming boutique hotel in the heart of Paris with elegant French décor",
        image: "images/parishotel.jpeg",
        price: 189,
        rating: 4.6,
        country: "France",
        continent: "Europe",
        highlights: ["City center", "Historic building", "Elegant rooms", "French cuisine"],
        bestTime: "April to June, September to November",
        duration: "3-5 days",
        activities: ["City walking tours", "Museum visits", "Fine dining"],
        accommodations: ["Boutique hotels", "Classic French apartments"],
        transport: ["Metro", "Buses", "Taxis"],
        gallery: ["images/hotel1.jpg", "images/hotel2.jpg", "images/parishotel.jpeg"],
        famousFood: [
            { name: "Croissant", image: "images/food/croissant.jpeg" },
            { name: "Macarons", image: "images/food/macarons.jpeg" },
            { name: "Escargots", image: "images/food/escargots.jpeg" },
            { name: "Steak Frites", image: "images/food/steak-frites.jpeg" }
        ]
    },
    {
        id: 3,
        name: "Modern Tokyo Apartment",
        description: "Contemporary apartment with city views and modern amenities in central Tokyo",
        image: "images/tokyoapart.jpeg",
        price: 129,
        rating: 4.4,
        country: "Japan",
        continent: "Asia",
        highlights: ["City view", "Modern design", "Full kitchen", "Metro access"],
        bestTime: "March to May, September to November",
        duration: "4-6 days",
        activities: ["City sightseeing", "Shopping", "Cultural tours"],
        accommodations: ["Modern apartments", "Business hotels"],
        transport: ["Metro", "Bullet train (Shinkansen)", "Taxis"],
        gallery: ["images/villa1.jpg", "images/villa2.jpg", "images/tokyoapart.jpeg"],
        famousFood: [
            { name: "Sushi", image: "images/food/sushi.jpeg" },
            { name: "Ramen", image: "images/food/ramen.jpeg" },
            { name: "Tempura", image: "images/food/tempura.jpeg" },
            { name: "Sashimi", image: "images/food/sashimi.jpeg" }
        ]
    },
    {
        id: 4,
        name: "Safari Lodge Kenya",
        description: "Authentic safari lodge offering wildlife viewing and luxury camping experience",
        image: "images/safariresort.jpeg",
        price: 449,
        rating: 4.9,
        country: "Kenya",
        continent: "Africa",
        highlights: ["Wildlife viewing", "Luxury tents", "Game drives", "Cultural experiences"],
        bestTime: "June to October",
        duration: "4-6 days",
        activities: ["Game drives", "Wildlife photography", "Cultural tours"],
        accommodations: ["Safari lodges", "Luxury tents"],
        transport: ["Safari jeeps", "Guided tours"],
        gallery: ["images/safari1.jpg", "images/safari2.jpg", "images/safariresort.jpeg"],
        famousFood: [
            { name: "Ugali", image: "images/food/ugali.jpeg" },
            { name: "Sukuma Wiki", image: "images/food/sukuma-wiki.jpeg" },
            { name: "Nyama Choma", image: "images/food/nyama-choma.jpeg" },
            { name: "Mursik", image: "images/food/mursik.jpeg" }
        ]
    },
    {
        id: 5,
        name: "Greek Island Villa",
        description: "Private villa with stunning sea views and traditional Cycladic architecture",
        image: "images/villaisland.jpeg",
        price: 359,
        rating: 4.7,
        country: "Greece",
        continent: "Europe",
        highlights: ["Sea view", "Private pool", "Traditional design", "Sunset views"],
        bestTime: "May to September",
        duration: "5-7 days",
        activities: ["Beach days", "Local dining", "Sightseeing"],
        accommodations: ["Private villas", "Luxury resorts"],
        transport: ["Ferry", "Car rentals", "Taxis"],
        gallery: ["images/guest1.jpg", "images/guest2.jpg", "images/villaisland.jpeg"],
        famousFood: [
            { name: "Moussaka", image: "images/food/moussaka.jpeg" },
            { name: "Souvlaki", image: "images/food/souvlaki.jpeg" },
            { name: "Spanakopita", image: "images/food/spanakopita.jpeg" },
            { name: "Tzatziki", image: "images/food/tzatziki.jpeg" }
        ]
    },
    {
        id: 6,
        name: "Budget Hostel NYC",
        description: "Clean and comfortable hostel in Manhattan with shared and private rooms.",
        image: "images/hostel.jpeg",
        price: 45,
        rating: 4.2,
        country: "USA",
        continent: "North America",
        highlights: ["Times Square", "Central Park", "Empire State Building", "Statue of Liberty"],
        bestTime: "April to June, September to November",
        duration: "3-6 days",
        activities: ["Walking tours in Manhattan", "Broadway show", "Central Park exploration", "Museum visits"],
        accommodations: ["Shared dorms", "Private rooms", "Budget hostels"],
        transport: ["Subway", "Buses", "Taxis/Rideshare"],
        gallery: ["images/lodge1.jpg", "images/hostel.jpeg", "images/lodge2.jpg"],
        famousFood: [
            { name: "New York-style Pizza", image: "images/food/ny-pizza.jpeg" },
            { name: "Bagels", image: "images/food/bagels.jpeg" },
            { name: "Cheesecake", image: "images/food/cheesecake.jpeg" },
            { name: "Hot Dogs", image: "images/food/hot-dogs.jpeg" }
        ]
    },
    {
        id: 7,
        name: "Mountain Chalet Switzerland",
        description: "Cozy alpine chalet with mountain views and traditional Swiss hospitality.",
        image: "images/chalet.jpeg",
        price: 279,
        rating: 4.8,
        country: "Switzerland",
        continent: "Europe",
        highlights: ["Matterhorn", "Ski slopes", "Alpine villages", "Glacier Paradise"],
        bestTime: "December to March (ski season), June to September (hiking)",
        duration: "4-7 days",
        activities: ["Skiing and snowboarding", "Hiking in the Alps", "Cable car rides", "Local Swiss dining"],
        accommodations: ["Alpine chalets", "Ski lodges", "Mountain hotels"],
        transport: ["Trains", "Cable cars", "Local buses"],
        gallery: ["images/chalet1.jpg", "images/chalet.jpeg", "images/chalet2.jpg"],
        famousFood: [
            { name: "Swiss Cheese Fondue", image: "images/food/fondue.jpeg" },
            { name: "Raclette", image: "images/food/raclette.jpeg" },
            { name: "Rösti", image: "images/food/rosti.jpeg" },
            { name: "Chocolate", image: "images/food/swiss-chocolate.jpeg" }
        ]
    },
    {
        id: 8,
        name: "Desert Resort Morocco",
        description: "Luxury desert resort offering authentic Moroccan experience with modern comfort.",
        image: "images/deserstresort.jpeg",
        price: 389,
        rating: 4.6,
        country: "Morocco",
        continent: "Africa",
        highlights: ["Sahara Desert", "Camel rides", "Desert camps", "Traditional Moroccan cuisine"],
        bestTime: "October to April",
        duration: "3-5 days",
        activities: ["Camel trekking", "Desert safaris", "Stargazing", "Local cultural shows"],
        accommodations: ["Luxury desert tents", "Riads", "Traditional resorts"],
        transport: ["4x4 Jeeps", "Camels", "Private transfers"],
        gallery: ["images/eco1.jpg", "images/deserstresort.jpeg", "images/eco2.jpg"],
        famousFood: [
            { name: "Couscous", image: "images/food/couscous.jpeg" },
            { name: "Tagine", image: "images/food/tagine.jpeg" },
            { name: "Pastilla", image: "images/food/pastilla.jpeg" },
            { name: "Harira Soup", image: "images/food/harira-soup.jpeg" }
        ]
    },
    {
        id: 9,
        name: "Sydney Harbor Hotel",
        description: "Luxury hotel overlooking Sydney Harbor with modern design and top-class service.",
        image: "images/sydneyhotel.jpeg",
        price: 249,
        rating: 4.7,
        country: "Australia",
        continent: "Australia",
        highlights: ["Sydney Opera House", "Harbour Bridge", "Darling Harbour", "Bondi Beach"],
        bestTime: "September to November, March to May",
        duration: "4-7 days",
        activities: ["Harbour cruises", "Opera House tour", "Beach outings", "City sightseeing"],
        accommodations: ["Luxury hotels", "Harbor view apartments", "Boutique stays"],
        transport: ["Ferries", "Trains", "Buses", "Light rail"],
        gallery: ["images/sh1.jpg", "images/sydneyhotel.jpeg", "images/sh2.jpg"],
        famousFood: [
            { name: "Meat Pie", image: "images/food/meat-pie.jpeg" },
            { name: "Pavlova", image: "images/food/pavlova.jpeg" },
            { name: "Lamingtons", image: "images/food/lamingtons.jpeg" },
            { name: "Fish and Chips", image: "images/food/fish-and-chips.jpeg" }
        ]
    },
    {
        id: 10,
        name: "Amazon Eco Lodge",
        description: "Eco-friendly lodge in the Amazon rainforest offering nature and adventure experiences.",
        image: "images/amazonlodge.jpeg",
        price: 199,
        rating: 4.5,
        country: "Brazil",
        continent: "South America",
        highlights: ["Amazon River", "Rainforest trails", "Wildlife viewing", "Indigenous communities"],
        bestTime: "June to September (dry season)",
        duration: "4-6 days",
        activities: ["Rainforest hikes", "Wildlife watching", "Boat rides", "Cultural interactions"],
        accommodations: ["Eco lodges", "Rainforest cabins", "Riverside stays"],
        transport: ["Boats", "Local transfers"],
        gallery: ["images/ski1.jpg", "images/amazonlodge.jpeg", "images/eco2.jpg"],
        famousFood: [
            { name: "Açaí", image: "images/food/acai.jpeg" },
            { name: "Pão de Queijo", image: "images/food/pao-de-queijo.jpeg" },
            { name: "Moqueca", image: "images/food/moqueca.jpeg" },
            { name: "Feijoada", image: "images/food/feijoada.jpeg" }
        ]
    },
    {
        id: 11,
        name: "Dubai Luxury Tower",
        description: "High-rise hotel with panoramic city views and luxurious suites.",
        image: "images/dubaitower.jpeg",
        price: 399,
        rating: 4.9,
        country: "UAE",
        continent: "Asia",
        highlights: ["Burj Khalifa", "Dubai Mall", "Palm Jumeirah", "Dubai Marina"],
        bestTime: "November to March",
        duration: "3-6 days",
        activities: ["Desert safari", "Luxury shopping", "Skyline viewing", "Fine dining experiences"],
        accommodations: ["Luxury towers", "5-star hotels", "Skyline suites"],
        transport: ["Metro", "Taxis", "Private cars"],
        gallery: ["images/dubai1.jpeg", "images/dubaitower.jpeg", "images/dubai2.jpeg"],
        famousFood: [
            { name: "Shawarma", image: "images/food/shawarma.jpeg" },
            { name: "Al Harees", image: "images/food/al-harees.jpeg" },
            { name: "Luqaimat", image: "images/food/luqaimat.jpeg" },
            { name: "Camel Milk Ice Cream", image: "images/food/camel-milk-ice-cream.jpeg" }
        ]
    },
    {
        id: 12,
        name: "Himalayan Retreat Nepal",
        description: "Peaceful retreat in the Himalayas with yoga, meditation, and mountain trekking.",
        image: "images/himalayanretreat.jpeg",
        price: 159,
        rating: 4.6,
        country: "Nepal",
        continent: "Asia",
        highlights: ["Pokhara Valley", "Annapurna Range", "Phewa Lake", "Hiking trails"],
        bestTime: "March to May, September to November",
        duration: "5-10 days",
        activities: ["Yoga & meditation", "Mountain trekking", "Lake boating", "Local cultural experiences"],
        accommodations: ["Retreat centers", "Eco-lodges", "Guesthouses"],
        transport: ["Domestic flights", "Buses", "Private jeeps"],
        gallery: ["images/himalaya1.jpeg", "images/himalayanretreat.jpeg", "images/himalaya2.jpeg"],
        famousFood: [
            { name: "Dal Bhat", image: "images/food/dal-bhat.jpeg" },
            { name: "Momo", image: "images/food/momo.jpeg" },
            { name: "Chatamari", image: "images/food/chatamari.jpeg" },
            { name: "Thukpa", image: "images/food/thukpa.jpeg" }
        ]
    },
    {
        id: 13,
        name: "Venice Canal Hotel",
        description: "Romantic hotel by the canals of Venice with traditional Italian charm.",
        image: "images/venicehotel.jpeg",
        price: 229,
        rating: 4.7,
        country: "Italy",
        continent: "Europe",
        highlights: ["Grand Canal", "St. Mark's Square", "Rialto Bridge", "Gondola rides"],
        bestTime: "April to June, September to October",
        duration: "3-5 days",
        activities: ["Gondola rides", "Exploring canals", "Italian dining", "Historic sightseeing"],
        accommodations: ["Canal-side hotels", "Boutique inns", "Luxury stays"],
        transport: ["Vaporetto (water bus)", "Gondolas", "Walking"],
        gallery: ["images/venice1.jpeg", "images/venicehotel.jpeg", "images/venice2.jpeg"],
        famousFood: [
            { name: "Risotto al nero di seppia", image: "images/food/risotto.jpeg" },
            { name: "Sarde in saor", image: "images/food/sarde-in-saor.jpeg" },
            { name: "Bigoli in salsa", image: "images/food/bigoli.jpeg" },
            { name: "Fegato alla veneziana", image: "images/food/fegato-alla-veneziana.jpeg" }
        ]
    },
    {
        id: 14,
        name: "Toronto Downtown Apartment",
        description: "Modern apartment in Toronto’s city center with full amenities for long stays.",
        image: "images/torontoapartment.jpeg",
        price: 139,
        rating: 4.4,
        country: "Canada",
        continent: "North America",
        highlights: ["CN Tower", "Toronto Islands", "Royal Ontario Museum", "Downtown nightlife"],
        bestTime: "May to September",
        duration: "4-7 days",
        activities: ["City tours", "Shopping & dining", "Island ferry rides", "Museum visits"],
        accommodations: ["City apartments", "Long-stay rentals", "Modern condos"],
        transport: ["Subway", "Streetcars", "Buses"],
        gallery: ["images/td1.jpeg", "images/torontoapartment.jpeg", "images/td2.jpeg"],
        famousFood: [
            { name: "Poutine", image: "images/food/poutine.jpeg" },
            { name: "Nanaimo Bars", image: "images/food/nanaimo-bars.jpeg" },
            { name: "Tourtière", image: "images/food/tourtiere.jpeg" },
            { name: "Butter Tarts", image: "images/food/butter-tarts.jpeg" }
        ]
    },
    {
        id: 15,
        name: "Maldives Water Villa",
        description: "Overwater villa with private deck and crystal-clear lagoon access.",
        image: "images/maldivesvilla.jpeg",
        price: 599,
        rating: 4.9,
        country: "Maldives",
        continent: "Asia",
        highlights: ["Coral reefs", "Lagoon views", "Snorkeling spots", "Private beaches"],
        bestTime: "November to April",
        duration: "4-7 days",
        activities: ["Snorkeling & diving", "Lagoon swimming", "Spa & wellness", "Private dining"],
        accommodations: ["Overwater villas", "Private resorts", "Luxury stays"],
        transport: ["Seaplanes", "Speedboats"],
        gallery: ["images/maldives1.jpeg", "images/maldivesvilla.jpeg", "images/maldives2.jpeg"],
        famousFood: [
            { name: "Garudhiya", image: "images/food/garudhiya.jpeg" },
            { name: "Mas Huni", image: "images/food/mas-huni.jpeg" },
            { name: "Hedhikaa", image: "images/food/hedhikaa.jpeg" },
            { name: "Maldivian Curry", image: "images/food/maldivian-curry.jpeg" }
        ]
    },
    {
        id: 16,
        name: "Iceland Ice Hotel",
        description: "Unique hotel built from ice with unforgettable Arctic experiences.",
        image: "images/icehotel.jpeg",
        price: 329,
        rating: 4.6,
        country: "Iceland",
        continent: "Europe",
        highlights: ["Northern Lights", "Ice rooms", "Glacier tours", "Arctic adventures"],
        bestTime: "November to March",
        duration: "3-5 days",
        activities: ["Northern lights viewing", "Glacier hiking", "Ice bar experience", "Snowmobile tours"],
        accommodations: ["Ice rooms", "Nearby lodges", "Warm cabins"],
        transport: ["Local buses", "Private tours", "Airport transfers"],
        gallery: ["images/icehotel1.jpeg", "images/icehotel.jpeg", "images/icehotel2.jpeg"],
        famousFood: [
            { name: "Hákarl (fermented shark)", image: "images/food/hakarl.jpeg" },
            { name: "Kjötsúpa (meat soup)", image: "images/food/kjotsupa.jpeg" },
            { name: "Plokkfiskur", image: "images/food/plokkfiskur.jpeg" },
            { name: "Skyr (yogurt)", image: "images/food/skyr.jpeg" }
        ]
    },
    {
        id: 17,
        name: "Cappadocia Cave Suites",
        description: "Charming cave hotel in Cappadocia with panoramic valley views.",
        image: "images/cavesuite.jpeg",
        price: 189,
        rating: 4.7,
        country: "Turkey",
        continent: "Asia",
        highlights: ["Hot air balloons", "Fairy chimneys", "Valleys", "Cave homes"],
        bestTime: "April to June, September to October",
        duration: "3-5 days",
        activities: ["Hot air balloon rides", "Exploring cave dwellings", "Local tours", "Turkish dining"],
        accommodations: ["Cave hotels", "Boutique inns", "Guesthouses"],
        transport: ["Local buses", "Taxis", "Private tours"],
        gallery: ["images/cappadocia1.jpeg", "images/cavesuite.jpeg", "images/cappadocia2.jpeg"],
        famousFood: [
            { name: "Testi Kebab", image: "images/food/testi-kebab.jpeg" },
            { name: "Mantı", image: "images/food/manti.jpeg" },
            { name: "Gözleme", image: "images/food/gozleme.jpeg" },
            { name: "Pide", image: "images/food/pide.jpeg" }
        ]
    },
    {
        id: 18,
        name: "Bangkok Riverside Resort",
        description: "Beautiful riverside resort with Thai hospitality and cultural shows.",
        image: "images/bangkokresort.jpeg",
        price: 179,
        rating: 4.5,
        country: "Thailand",
        continent: "Asia",
        highlights: ["Chao Phraya River", "Floating markets", "Grand Palace", "Cultural shows"],
        bestTime: "November to February",
        duration: "3-6 days",
        activities: ["River cruises", "Thai cultural shows", "Temple visits", "Local dining"],
        accommodations: ["Riverside resorts", "Boutique hotels", "Luxury stays"],
        transport: ["Boats", "Tuk-tuks", "Taxis"],
        gallery: ["images/bangkok1.jpeg", "images/bangkokresort.jpeg", "images/bangkok2.jpeg"],
        famousFood: [
            { name: "Pad Thai", image: "images/food/pad-thai.jpeg" },
            { name: "Tom Yum Goong", image: "images/food/tom-yum-goong.jpeg" },
            { name: "Green Curry", image: "images/food/green-curry.jpeg" },
            { name: "Mango Sticky Rice", image: "images/food/mango-sticky-rice.jpeg" }
        ]
    },
    {
        id: 19,
        name: "Backpackers Hostel Berlin",
        description: "Lively hostel with modern dorms, social vibes, and budget-friendly accommodation in central Berlin.",
        image: "images/berlinhostel.jpeg",
        price: 39,
        rating: 4.3,
        country: "Germany",
        continent: "Europe",
        highlights: ["Berlin Wall", "Brandenburg Gate", "Museum Island", "Alexanderplatz"],
        bestTime: "May to September",
        duration: "3-5 days",
        activities: ["Walking city tours", "Museum visits", "Nightlife exploration", "Street food tasting"],
        accommodations: ["Shared dorms", "Private rooms", "Budget hostels"],
        transport: ["U-Bahn", "Buses", "Trams"],
        gallery: ["images/b1.jpeg", "images/berlinhostel.jpeg", "images/b2.jpeg"],
        famousFood: [
            { name: "Currywurst", image: "images/food/currywurst.jpeg" },
            { name: "Schnitzel", image: "images/food/schnitzel.jpeg" },
            { name: "Döner Kebab", image: "images/food/doner-kebab.jpeg" },
            { name: "Pretzels", image: "images/food/pretzels.jpeg" }
        ]
    },
    {
        id: 20,
        name: "Seaside Guesthouse Cape Town",
        description: "Charming guesthouse near the beach with cozy rooms and stunning ocean views.",
        image: "images/capetownguest.jpeg",
        price: 89,
        rating: 4.5,
        country: "South Africa",
        continent: "Africa",
        highlights: ["Table Mountain", "Camps Bay Beach", "V&A Waterfront", "Cape Point"],
        bestTime: "November to March",
        duration: "3-6 days",
        activities: ["Beach outings", "Cable car ride to Table Mountain", "City sightseeing", "Local dining"],
        accommodations: ["Guesthouses", "Boutique inns", "Beachfront stays"],
        transport: ["Buses", "Taxis", "Car rentals"],
        gallery: ["images/ct1.jpeg", "images/capetownguest.jpeg", "images/ct2.jpeg"],
        famousFood: [
            { name: "Braai (BBQ)", image: "images/food/braai.jpeg" },
            { name: "Biltong", image: "images/food/biltong.jpeg" },
            { name: "Boerewors", image: "images/food/boerewors.jpeg" },
            { name: "Bobotie", image: "images/food/bobotie.jpeg" }
        ]
    },
    {
        id: 21,
        name: "Countryside Guesthouse Tuscany",
        description: "Rustic guesthouse surrounded by vineyards, offering authentic Italian charm and hospitality.",
        image: "images/tuscanyguest.jpeg",
        price: 119,
        rating: 4.7,
        country: "Italy",
        continent: "Europe",
        highlights: ["Tuscan vineyards", "Rolling hills", "Medieval towns", "Wine tasting"],
        bestTime: "May to October",
        duration: "4-7 days",
        activities: ["Wine tours", "Countryside walks", "Italian cooking classes", "Exploring medieval villages"],
        accommodations: ["Guesthouses", "Farm stays", "Boutique villas"],
        transport: ["Rental cars", "Buses", "Trains"],
        gallery: ["images/tuscany1.jpeg", "images/tuscanyguest.jpeg", "images/tuscany2.jpeg"],
        famousFood: [
            { name: "Ribollita", image: "images/food/ribollita.jpeg" },
            { name: "Lampredotto", image: "images/food/lampredotto.jpeg" },
            { name: "Fiorentina Steak", image: "images/food/fiorentina-steak.jpeg" },
            { name: "Pappa al Pomodoro", image: "images/food/pappa-al-pomodoro.jpeg" }
        ]
    }
],
 transportData: [
  flights= {
    title: "Flight Options",
    description: "Find the best flights to your destination with competitive prices and convenient schedules.",
    options: [
      {
        name: "Economy Class",
        description: "Affordable flights with basic amenities",
        price: "From $299",
        features: ["Standard seating", "Meal service", "Entertainment", "Baggage allowance"],
      },
      {
        name: "Business Class",
        description: "Premium comfort with enhanced services",
        price: "From $899",
        features: ["Spacious seating", "Premium meals", "Priority boarding", "Lounge access"],
      },
      {
        name: "First Class",
        description: "Ultimate luxury travel experience",
        price: "From $1,999",
        features: ["Lie-flat beds", "Gourmet dining", "Personal service", "Premium lounges"],
      },
    ],
  },
  trains= {
    title: "Train Services",
    description: "Comfortable and scenic rail travel options connecting major destinations.",
    options: [
      {
        name: "High-Speed Rail",
        description: "Fast and efficient intercity connections",
        price: "From $89",
        features: ["High speed", "Comfortable seating", "WiFi", "Food service"],
      },
      {
        name: "Scenic Routes",
        description: "Beautiful journeys through stunning landscapes",
        price: "From $149",
        features: ["Panoramic views", "Observation cars", "Guided commentary", "Photography stops"],
      },
      {
        name: "Overnight Trains",
        description: "Sleep comfortably while traveling long distances",
        price: "From $199",
        features: ["Sleeping compartments", "Dining car", "Shower facilities", "Breakfast included"],
      },
    ],
  },
  buses={
    title: "Bus Transportation",
    description: "Budget-friendly bus services and comfortable coach tours.",
    options: [
      {
        name: "Express Buses",
        description: "Direct routes with minimal stops",
        price: "From $29",
        features: ["Direct routes", "Comfortable seating", "Air conditioning", "Luggage storage"],
      },
      {
        name: "Luxury Coaches",
        description: "Premium bus travel with enhanced comfort",
        price: "From $79",
        features: ["Reclining seats", "Entertainment", "Refreshments", "WiFi"],
      },
      {
        name: "Tour Buses",
        description: "Guided tours with transportation included",
        price: "From $129",
        features: ["Professional guide", "Planned itinerary", "Group travel", "Sightseeing stops"],
      },
    ],
  },
  cars= {
    title: "Car Rental Services",
    description: "Rent a car for flexible and independent travel at your own pace.",
    options: [
      {
        name: "Economy Cars",
        description: "Fuel-efficient vehicles for budget travel",
        price: "From $25/day",
        features: ["Fuel efficient", "Easy parking", "Basic insurance", "Unlimited mileage"],
      },
      {
        name: "SUVs & 4WDs",
        description: "Spacious vehicles for families and adventure",
        price: "From $65/day",
        features: ["Spacious interior", "All-terrain capability", "Safety features", "Luggage space"],
      },
      {
        name: "Luxury Vehicles",
        description: "Premium cars for a comfortable journey",
        price: "From $149/day",
        features: ["Premium comfort", "Advanced features", "Prestige brands", "Full insurance"],
      },
    ],
  },
  local= {
    title: "Local Transportation",
    description: "Navigate cities and local areas with convenient public and private transport.",
    options: [
      {
        name: "Metro & Subway",
        description: "Fast urban rail networks",
        price: "From $2/ride",
        features: ["Frequent service", "City coverage", "Day passes available", "Accessible stations"],
      },
      {
        name: "Taxis & Rideshare",
        description: "Door-to-door transportation service",
        price: "From $8/ride",
        features: ["On-demand service", "GPS tracking", "Multiple payment options", "Professional drivers"],
      },
      {
        name: "Bike Rentals",
        description: "Eco-friendly city exploration",
        price: "From $15/day",
        features: ["Eco-friendly", "Flexible routes", "Exercise benefit", "City bike stations"],
      },
    ],
  },
  cruises= {
    title: "Cruise & Ferry Services",
    description: "Ocean cruises and ferry connections for island hopping and coastal travel.",
    options: [
      {
        name: "Ocean Cruises",
        description: "Multi-day luxury cruise experiences",
        price: "From $599/person",
        features: ["All-inclusive", "Entertainment", "Multiple destinations", "Onboard amenities"],
      },
      {
        name: "Ferry Services",
        description: "Island connections and coastal routes",
        price: "From $45/trip",
        features: ["Regular schedules", "Vehicle transport", "Scenic routes", "Comfortable seating"],
      },
      {
        name: "River Cruises",
        description: "Intimate river journey experiences",
        price: "From $299/person",
        features: ["Small groups", "Cultural stops", "Guided tours", "Regional cuisine"],
      },
    ],
  },
],

countriesData: [
    {
      name: "Japan",
      hotels: ["Tokyo Grand Hotel", "Kyoto Zen Inn", "Osaka Bay Resort"],
      transport: ["Shinkansen bullet train", "Tokyo Metro", "JR Pass buses"],
      culture: "Samurai heritage, anime, tea ceremony, cherry blossoms.",
      food: "Sushi, ramen, tempura, matcha desserts.",
      image: "https://source.unsplash.com/600x400/?japan"
    },
    {
      name: "France",
      hotels: ["Hotel Le Meurice Paris", "Lyon Riverside Inn", "Nice Beach Resort"],
      transport: ["TGV trains", "Paris Metro", "Tram services"],
      culture: "Eiffel Tower, fashion, art museums, romantic culture.",
      food: "Croissants, baguettes, escargot, French wine.",
      image: "https://source.unsplash.com/600x400/?france"
    },
    {
      name: "Italy",
      hotels: ["Rome Colosseum Hotel", "Venice Canal View", "Florence Art Inn"],
      transport: ["Trains, Gondolas, Buses"],
      culture: "Roman Empire history, renaissance art, fashion.",
      food: "Pizza, pasta, gelato, tiramisu.",
      image: "https://source.unsplash.com/600x400/?italy"
    },
    {
      name: "Turkey",
      hotels: ["Istanbul Bosphorus Hotel", "Cappadocia Cave Inn", "Antalya Beach Resort"],
      transport: ["Metro Istanbul", "Ferries", "Long distance buses"],
      culture: "Ottoman history, bazaars, mosques, whirling dervishes.",
      food: "Kebabs, baklava, Turkish tea, pide.",
      image: "https://source.unsplash.com/600x400/?turkey"
    },
    {
      name: "Spain",
      hotels: ["Barcelona City Inn", "Madrid Royal Hotel", "Seville Fiesta Resort"],
      transport: ["High-speed trains AVE", "Metro", "Buses"],
      culture: "Flamenco dance, bullfighting, festivals.",
      food: "Paella, tapas, churros, sangria.",
      image: "https://source.unsplash.com/600x400/?spain"
    },
    {
      name: "Thailand",
      hotels: ["Bangkok Sky Hotel", "Phuket Beach Inn", "Chiang Mai Nature Resort"],
      transport: ["Tuk-tuk", "Skytrain", "Longtail boats"],
      culture: "Buddhist temples, floating markets, festivals.",
      food: "Pad Thai, green curry, mango sticky rice.",
      image: "https://source.unsplash.com/600x400/?thailand"
    },
    {
      name: "UAE",
      hotels: ["Dubai Marina Hotel", "Abu Dhabi Royal Inn", "Sharjah Beach Resort"],
      transport: ["Dubai Metro", "Luxury taxis", "Buses"],
      culture: "Modern skyscrapers, Islamic heritage, luxury shopping.",
      food: "Shawarma, hummus, kebabs, luqaimat.",
      image: "https://source.unsplash.com/600x400/?dubai"
    },
    {
      name: "USA",
      hotels: ["New York Central Hotel", "Los Angeles Bay Inn", "Miami Beach Resort"],
      transport: ["Subways", "Greyhound buses", "Domestic flights"],
      culture: "Hollywood, multicultural festivals, history.",
      food: "Burgers, hot dogs, BBQ, apple pie.",
      image: "https://source.unsplash.com/600x400/?usa"
    },
    {
      name: "UK",
      hotels: ["London Bridge Hotel", "Manchester City Inn", "Edinburgh Castle View"],
      transport: ["London Underground", "National Rail", "Double-decker buses"],
      culture: "Royal heritage, Shakespeare, football, tea culture.",
      food: "Fish and chips, English breakfast, scones.",
      image: "https://source.unsplash.com/600x400/?uk"
    },
    {
      name: "China",
      hotels: ["Beijing Great Wall Hotel", "Shanghai Sky Inn", "Guangzhou Garden Resort"],
      transport: ["High-speed trains", "Metro", "Rickshaws"],
      culture: "Great Wall, kung fu, calligraphy, festivals.",
      food: "Dim sum, Peking duck, noodles, dumplings.",
      image: "https://source.unsplash.com/600x400/?china"
    },
    {
      name: "Germany",
      hotels: ["Berlin Central Hotel", "Munich Bavarian Inn", "Hamburg Riverside Resort"],
      transport: ["Deutsche Bahn trains", "U-Bahn", "Trams", "Buses"],
      culture: "Castles, Oktoberfest, classical music, Christmas markets.",
      food: "Schnitzel, bratwurst, pretzels, Black Forest cake.",
      image: "https://source.unsplash.com/600x400/?germany"
    },
    {
      name: "Switzerland",
      hotels: ["Zurich Lake Hotel", "Geneva Luxury Inn", "Interlaken Mountain Resort"],
      transport: ["Swiss Federal Railways", "Cable cars", "Boats", "Buses"],
      culture: "Alps, watches, banking, neutrality, scenic landscapes.",
      food: "Fondue, raclette, Swiss chocolate, rösti.",
      image: "https://source.unsplash.com/600x400/?switzerland"
    },
    {
      name: "Greece",
      hotels: ["Athens Acropolis Hotel", "Santorini Sunset Inn", "Crete Beach Resort"],
      transport: ["Ferries", "Metro Athens", "Buses"],
      culture: "Ancient Greek history, mythology, islands, architecture.",
      food: "Gyros, moussaka, souvlaki, Greek salad.",
      image: "https://source.unsplash.com/600x400/?greece"
    },
    {
      name: "Egypt",
      hotels: ["Cairo Pyramid View Hotel", "Luxor Nile Inn", "Sharm El Sheikh Resort"],
      transport: ["Nile cruises", "Taxis", "Metro Cairo", "Buses"],
      culture: "Pharaohs, pyramids, hieroglyphs, desert culture.",
      food: "Koshari, falafel, shawarma, baklava.",
      image: "https://source.unsplash.com/600x400/?egypt"
    },
    {
      name: "Brazil",
      hotels: ["Rio Beach Hotel", "São Paulo City Inn", "Amazon Rainforest Lodge"],
      transport: ["Domestic flights", "Buses", "Metro Rio", "Boats"],
      culture: "Carnival, samba dance, football, Amazon rainforest.",
      food: "Feijoada, churrasco, pão de queijo, brigadeiro.",
      image: "https://source.unsplash.com/600x400/?brazil"
    },
    {
      name: "Mexico",
      hotels: ["Cancun Beach Resort", "Mexico City Central Hotel", "Guadalajara Fiesta Inn"],
      transport: ["Metro Mexico City", "Buses", "Colectivos", "Flights"],
      culture: "Mayan temples, mariachi, festivals, colorful traditions.",
      food: "Tacos, enchiladas, guacamole, churros.",
      image: "https://source.unsplash.com/600x400/?mexico"
    },
    {
      name: "Australia",
      hotels: ["Sydney Opera Hotel", "Melbourne City Inn", "Gold Coast Beach Resort"],
      transport: ["Trains", "Ferries", "Buses", "Domestic flights"],
      culture: "Aboriginal heritage, wildlife, surfing, outback.",
      food: "Meat pies, Vegemite, barbecue, pavlova.",
      image: "https://source.unsplash.com/600x400/?australia"
    },
    {
      name: "Canada",
      hotels: ["Toronto Lake Hotel", "Vancouver Mountain Inn", "Montreal Historic Resort"],
      transport: ["VIA Rail", "Metro Toronto", "Buses", "Domestic flights"],
      culture: "Maple syrup, ice hockey, multicultural festivals, wilderness.",
      food: "Poutine, butter tarts, maple syrup dishes.",
      image: "https://source.unsplash.com/600x400/?canada"
    },
    {
      name: "South Korea",
      hotels: ["Seoul Sky Hotel", "Busan Beach Inn", "Jeju Island Resort"],
      transport: ["KTX high-speed trains", "Subways", "Buses", "Taxis"],
      culture: "K-pop, hanbok, palaces, modern technology.",
      food: "Kimchi, bibimbap, Korean BBQ, tteokbokki.",
      image: "https://source.unsplash.com/600x400/?korea"
    },
    {
      name: "South Africa",
      hotels: ["Cape Town Beach Hotel", "Johannesburg City Inn", "Kruger Safari Lodge"],
      transport: ["Domestic flights", "Buses", "Taxis", "Safari jeeps"],
      culture: "Wildlife safaris, apartheid history, diverse traditions.",
      food: "Biltong, boerewors, bunny chow, malva pudding.",
      image: "https://source.unsplash.com/600x400/?southafrica"
    },
    {
      name: "Singapore",
      hotels: ["Marina Bay Sands", "Orchard Road Hotel", "Sentosa Island Resort"],
      transport: ["MRT trains", "Buses", "Taxis", "Cable cars"],
      culture: "Modern skyline, multicultural society, gardens, shopping.",
      food: "Chilli crab, laksa, satay, chicken rice.",
      image: "https://source.unsplash.com/600x400/?singapore"
    },
    {
      name: "Malaysia",
      hotels: ["Kuala Lumpur Twin Tower Hotel", "Langkawi Beach Resort", "Penang Heritage Inn"],
      transport: ["LRT", "Buses", "Domestic flights", "Ferries"],
      culture: "Islamic heritage, multicultural festivals, tropical islands.",
      food: "Nasi lemak, satay, roti canai, char kway teow.",
      image: "https://source.unsplash.com/600x400/?malaysia"
    },
    {
      name: "Maldives",
      hotels: ["Male Ocean View Resort", "Private Island Villa", "Beach Water Bungalows"],
      transport: ["Speedboats", "Seaplanes", "Ferries"],
      culture: "Island lifestyle, coral reefs, luxury resorts, diving.",
      food: "Seafood curries, mas huni, garudhiya, coconut-based dishes.",
      image: "https://source.unsplash.com/600x400/?maldives"
    },
    {
      name: "Dubai",
      hotels: ["Burj Khalifa View Hotel", "Palm Jumeirah Resort", "Dubai Marina Inn"],
      transport: ["Dubai Metro", "Taxis", "Buses", "Luxury cars"],
      culture: "Modern architecture, shopping malls, desert safaris, luxury lifestyle.",
      food: "Shawarma, machboos, luqaimat, kebabs.",
      image: "https://source.unsplash.com/600x400/?dubai"
    }
  ]
};



console.log("✅ All travel data loaded directly from JS variable.");

// ------------------ DOM Elements ------------------
const chatBody = document.getElementById("chatBody");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// ------------------ Voice Setup ------------------
function speak(text, lang = "en-US") {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    speechSynthesis.speak(utterance);
}

function startListening() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.start();
    recognition.onresult = (event) => {
        const speechText = event.results[0][0].transcript;
        addMessage("user", speechText);
        botReply(speechText);
    };
}

// ------------------ Chat UI ------------------
function addMessage(sender, text) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("chat-message", sender);

    const bubble = document.createElement("div");
    bubble.classList.add("bubble");

    if (sender === "user") {
        bubble.style.backgroundColor = "#0891b2";
        bubble.style.color = "#fff";
    }

    bubble.innerHTML = text.replace(/\n/g, '<br>');
    msgDiv.appendChild(bubble);
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// ------------------ Language Detection ------------------
function detectLanguage(text) {
    const urduRegex = /[اآء-ے]+/;
    const hinglishWords = /(kya|kaise|acha|batao|karna|hai|ho|raha|hotel|khana|transport|tour|safar)/i;

    if (urduRegex.test(text) || hinglishWords.test(text)) {
        return "hinglish";
    }
    return "english";
}

// ------------------ BOT LOGIC ------------------
function findData(userText, collection, searchKey = 'name') {
    const normalizedText = userText.toLowerCase();
    return collection.find(item =>
        (item[searchKey] && item[searchKey].toLowerCase().includes(normalizedText)) ||
        (item.name && item.name.toLowerCase().includes(normalizedText)) ||
        (item.country && item.country.toLowerCase().includes(normalizedText))
    );
}

function formatTransportOptions(options) {
    return options.map(opt => 
        `👉 ${opt.name} (${opt.price})\n   Features: ${opt.features.join(', ')}` 
    ).join('\n');
}

// ------------------ Chatbot Reply ------------------
function botReply(userText) {
    let reply = "❌ Sorry, I couldn't find any information related to that query. Try asking about 'Bali hotels', 'Japan food', or 'flights options'.";
    let langCode = "en-US";
    const detectedLang = detectLanguage(userText.toLowerCase());
    const query = userText.toLowerCase();

    if (detectedLang === "hinglish") langCode = "ur-PK";

    // Greeting
    if (query.includes("hello") || query.includes("hi") || query.includes("salam")) {
        reply =
            "👋 Hello! Welcome to WanderNest AI Trip Planner.\n" +
            "I can help you explore destinations, tours, hotels, and transport options. 🌍\n" +
            "👉 Try asking: 'Bali hotels', 'Japan food', 'flights options', or 'Bali Adventure Package'.";
    } else {
        let foundItem = null;
        let info = [];
        let itemType = '';

        // Search destination, country, tour, accommodation
        foundItem = findData(query, TravelData.destinations);
        if (foundItem) itemType = 'destination';

        if (!foundItem) {
            foundItem = findData(query, TravelData.countriesData);
            if (foundItem) itemType = 'country';
        }

        if (!foundItem) {
            foundItem = findData(query, TravelData.tours);
            if (foundItem) itemType = 'tour';
        }

        if (!foundItem && (query.includes("hotel") || query.includes("resort") || query.includes("accommodation"))) {
            foundItem = findData(query, TravelData.accommodations);
            if (foundItem) itemType = 'accommodation';
        }

        if (query.includes("transport") || query.includes("safar") || query.includes("bus") || query.includes("train") || query.includes("flight")) {
            itemType = 'transport';
            let transportReply = [];
            const transportType = TravelData.transportData.find(t => t.title.toLowerCase().includes(query) || t.title.toLowerCase().includes(query.split(' ')[0]));

            if (transportType) {
                transportReply.push(`✈️ **${transportType.title}**\n${transportType.description}`);
                transportReply.push(formatTransportOptions(transportType.options));
            } else {
                transportReply.push("🚌 Here are the main transport categories:");
                TravelData.transportData.forEach(t => {
                    transportReply.push(`- **${t.title}**: ${t.description.split('.')[0]}`);
                });
                transportReply.push("\nFor details, try asking 'flights options' or 'train services'.");
            }
            reply = transportReply.join('\n');
            foundItem = true;
        }

        // Process found item
        if (foundItem && itemType !== 'transport') {
            let name = foundItem.name || foundItem.country;
            let intro = detectedLang === "hinglish" ? `✨ ${name} ke liye yeh details dekhein:` : `✨ Here is the information for ${name}:`;

            if (itemType === 'destination' || itemType === 'country' || itemType === 'accommodation') {
                const isSpecificQuery = query.includes("food") || query.includes("khana") || 
                                        query.includes("hotel") || query.includes("accommodation") || 
                                        query.includes("transport") || query.includes("safar") || 
                                        query.includes("tour") || query.includes("activity");
                
                if (query.includes("food") || query.includes("khana")) {
                    const foodList = (foundItem.food && foundItem.food.join(', ')) || (foundItem.famousFood && foundItem.famousFood.map(f => f.name).join(', ')) || 'No specific food data available.';
                    info.push(`🍽 Famous Foods: ${foodList}`);
                } 
                else if (query.includes("hotel") || query.includes("accommodation")) {
                    const hotelsList = (foundItem.accommodations || foundItem.hotels || []).join(', ') || 'No specific accommodation data available.';
                    info.push(`🏨 Hotels/Accommodation: ${hotelsList}`);
                } 
                else if (query.includes("transport") || query.includes("safar")) {
                    const transportList = (foundItem.transport || []).join(', ') || 'No specific transport options listed for this place.';
                    info.push(`🚌 Local Transport: ${transportList}`);
                } 
                else if (query.includes("tour") || query.includes("activity")) {
                    const tourList = (foundItem.activities || foundItem.highlights || []).join(', ') || 'No specific tours or activities listed.';
                    info.push(`🎒 Tours/Activities: ${tourList}`);
                }
                else {
                    const desc = foundItem.description || foundItem.culture || 'No Description';
                    info.push(`📝 Description: ${desc}`);
                    info.push(`🌍 Country/Continent: ${foundItem.country || 'N/A'} / ${foundItem.continent || 'N/A'}`);
                    info.push(`🏨 Accommodation: ${(foundItem.accommodations || foundItem.hotels || []).join(', ') || 'N/A'}`);
                    info.push(`🚌 Transport: ${(foundItem.transport || []).join(', ') || 'N/A'}`);
                    if(foundItem.highlights) info.push(`🌟 Highlights: ${foundItem.highlights.join(', ')}`);
                }
                
                if (info.length > 0) {
                    reply = intro + '\n' + info.join('\n');
                } else if (!isSpecificQuery) {
                    reply = `🏨 ${foundItem.name}:\n${foundItem.description}\nPrice: $${foundItem.price}`;
                }
            }
            else if (itemType === 'tour') {
                reply = `🎒 **${foundItem.name}**\n` + 
                        `📝 Description: ${foundItem.description}\n` + 
                        `💰 Price: $${foundItem.price}\n` + 
                        `⏱ Duration: ${foundItem.duration}\n` + 
                        `🌟 Highlights: ${foundItem.highlights.join(', ')}`;
            }
        }
    }

    // ------------------ Typing effect / Instant for long replies ------------------
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("chat-message", "bot");
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");
    msgDiv.appendChild(bubble);
    chatBody.appendChild(msgDiv);

    if (reply.length > 200) {
        bubble.innerHTML = reply.replace(/\n/g, '<br>');
        speak(reply.replace(/\n/g, '. ').replace(/\*\*/g, ''), langCode);
    } else {
        let i = 0;
        function typeEffect() {
            if (i < reply.length) {
                const char = reply.charAt(i);
                if (char === '\n') bubble.innerHTML += '<br>';
                else if (char === '*' && reply.substring(i, i+2) === '**') {
                    bubble.innerHTML += '<b>'; i += 1;
                } else bubble.innerHTML += char;
                i++;
                setTimeout(typeEffect, 5); // faster typing
            } else {
                speak(reply.replace(/\n/g, '. ').replace(/\*\*/g, ''), langCode);
            }
        }
        typeEffect();
    }

    chatBody.scrollTop = chatBody.scrollHeight;
}

// ------------------ Events ------------------
sendBtn.addEventListener("click", () => {
    const text = userInput.value.trim();
    if (!text) return;
    addMessage("user", text);
    userInput.value = "";
    botReply(text);
});

userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        sendBtn.click();
    }
});

// Mic Button
const micBtn = document.createElement("button");
micBtn.className = "btn btn-outline-secondary ms-2";
micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
document.querySelector(".input-group").appendChild(micBtn);
micBtn.addEventListener("click", startListening);

// ------------------ Intro ------------------
addMessage("bot", "👋 Hello! I’m your AI Trip Planner Assistant.");
addMessage("bot", "Tell me about your travel plans and I’ll create an itinerary for you. ✈️");
addMessage("bot", "👉 Example: 'Bali hotels', 'Japan food', 'flights options'");
