// Destination detail page functionality
let currentDestination = null
const reviews = []

document.addEventListener("DOMContentLoaded", () => {
  initializeDestinationDetail()
})

function initializeDestinationDetail() {
  const urlParams = new URLSearchParams(window.location.search)
  const destinationId = urlParams.get("id")

  if (destinationId) {
    loadDestinationDetail(Number.parseInt(destinationId))
  } else {
    showError("Destination not found")
  }
}

function loadDestinationDetail(id) {
  // Sample destinations data (in a real app, this would come from an API)
  const destinations = [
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
  ]

  currentDestination = destinations.find((dest) => dest.id === id)

  if (currentDestination) {
    displayDestinationDetail(currentDestination)
  } else {
    showError("Destination not found")
  }
}

function displayDestinationDetail(destination) {
  const container = document.getElementById("destination-detail")

  container.innerHTML = `
        <!-- Hero Section -->
        <section class="destination-hero">
            <div class="destination-hero-image">
                <img src="${destination.image}" alt="${destination.name}" onerror="this.src='https://via.placeholder.com/1200x600?text=${encodeURIComponent(destination.name)}'">
                <div class="destination-hero-overlay">
                    <div class="container">
                        <div class="destination-hero-content">
                            <h1>${destination.name}</h1>
                            <div class="destination-meta">
                                <div class="rating">
                                    <i class="fas fa-star"></i>
                                    <span>${destination.rating}</span>
                                </div>
                                <span class="price">From $${destination.price}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Content Tabs -->
        <section class="destination-content">
            <div class="container">
                <div class="tabs">
                    <button class="tab-btn active" data-tab="overview">Overview</button>
                    <button class="tab-btn" data-tab="activities">Activities</button>
                    <button class="tab-btn" data-tab="accommodations">Hotels</button>
                    <button class="tab-btn" data-tab="transport">Transport</button>
                    <button class="tab-btn" data-tab="gallery">Gallery</button>
                    <button class="tab-btn" data-tab="reviews">Reviews</button>
                </div>

                <div class="tab-content">
                    <!-- Overview Tab -->
                    <div class="tab-panel active" id="overview">
                        <div class="overview-grid">
                            <div class="overview-main">
                                <h2>About ${destination.name}</h2>
                                <p>${destination.description}</p>
                                
                                <h3>Highlights</h3>
                                <div class="highlights-grid">
                                    ${destination.highlights
                                      .map(
                                        (highlight) => `
                                        <div class="highlight-item">
                                            <i class="fas fa-check"></i>
                                            <span>${highlight}</span>
                                        </div>
                                    `,
                                      )
                                      .join("")}
                                </div>
                            </div>
                            
                            <div class="overview-sidebar">
                                <div class="info-card">
                                    <h3>Travel Information</h3>
                                    <div class="info-item">
                                        <i class="fas fa-map-marker-alt"></i>
                                        <div>
                                            <strong>Location</strong>
                                            <span>${destination.country}, ${destination.continent}</span>
                                        </div>
                                    </div>
                                    <div class="info-item">
                                        <i class="fas fa-calendar"></i>
                                        <div>
                                            <strong>Best Time to Visit</strong>
                                            <span>${destination.bestTime}</span>
                                        </div>
                                    </div>
                                    <div class="info-item">
                                        <i class="fas fa-clock"></i>
                                        <div>
                                            <strong>Recommended Duration</strong>
                                            <span>${destination.duration}</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <button id="book-now-btn" class="book-btn">
                                  <i class="fas fa-plane"></i>
                                      Book Now
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Activities Tab -->
                    <div class="tab-panel" id="activities">
                        <h2>Things to Do</h2>
                        <div class="activities-grid">
                            ${destination.activities
                              .map(
                                (activity) => `
                                <div class="activity-card">
                                    <i class="fas fa-star"></i>
                                    <h3>${activity}</h3>
                                    <p>Experience the best of ${activity.toLowerCase()} in ${destination.name}</p>
                                </div>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>

                    <!-- Accommodations Tab -->
                    <div class="tab-panel" id="accommodations">
                        <h2>Where to Stay</h2>
                        <div class="accommodations-grid">
                            ${destination.accommodations
                              .map(
                                (accommodation) => `
                                <div class="accommodation-card">
                                    <i class="fas fa-bed"></i>
                                    <h3>${accommodation}</h3>
                                    <p>Comfortable ${accommodation.toLowerCase()} options in ${destination.name}</p>
                                </div>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>

                    <!-- Transport Tab -->
                    <div class="tab-panel" id="transport">
                        <h2>Getting Around</h2>
                        <div class="transport-grid">
                            ${destination.transport
                              .map(
                                (transport) => `
                                <div class="transport-card">
                                    <i class="fas fa-car"></i>
                                    <h3>${transport}</h3>
                                    <p>Convenient ${transport.toLowerCase()} options for exploring ${destination.name}</p>
                                </div>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>

                    <!-- Gallery Tab -->
                    <div class="tab-panel" id="gallery">
                        <h2>Photo Gallery</h2>
                        <div class="gallery-grid">
                            ${destination.gallery
                              .map(
                                (image, index) => `
                                <div class="gallery-item" onclick="openLightbox(${index})">
                                    <img src="${image}" alt="${destination.name} - Image ${index + 1}" onerror="this.src='https://via.placeholder.com/400x300?text=Gallery+Image'">
                                </div>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>

                   <!-- Reviews Tab -->
<div class="tab-panel" id="reviews">
  <h2 class="mb-4 text-center">Reviews & Ratings</h2>

  <!-- Reviews Summary -->
  <div id="reviews-summary" class="reviews-summary text-center mb-5">
    <div class="card shadow-sm p-4">
      <h4 class="fw-bold mb-3">Overall Rating</h4>
      <div class="d-flex flex-column align-items-center">
        <span class="rating-number display-4 fw-bold text-warning">0.0</span>
        <div class="rating-stars mb-2">
          <i class="far fa-star fs-4"></i>
          <i class="far fa-star fs-4"></i>
          <i class="far fa-star fs-4"></i>
          <i class="far fa-star fs-4"></i>
          <i class="far fa-star fs-4"></i>
        </div>
        <span class="reviews-count text-muted">0 reviews</span>
      </div>
    </div>
  </div>

  <!-- Write Review Form -->
  <div class="write-review-section mb-5">
    <h3 class="mb-3">Write a Review</h3>

    <div id="success-message" class="alert alert-success d-none">
      <i class="fas fa-check-circle"></i>
      Review submitted successfully!
    </div>

    <form id="review-form" class="needs-validation" novalidate>
      <div class="row g-3">
        <div class="col-md-6">
          <label for="reviewer-name" class="form-label">Name *</label>
          <input type="text" id="reviewer-name" name="name" class="form-control" required>
        </div>
        <div class="col-md-6">
          <label for="reviewer-email" class="form-label">Email *</label>
          <input type="email" id="reviewer-email" name="email" class="form-control" required>
        </div>
      </div>

      <div class="mt-3">
        <label class="form-label">Rating *</label>
        <div class="star-rating d-flex gap-2 fs-4 text-warning" data-rating="0">
          <span class="star" data-rating="1"><i class="fas fa-star"></i></span>
          <span class="star" data-rating="2"><i class="fas fa-star"></i></span>
          <span class="star" data-rating="3"><i class="fas fa-star"></i></span>
          <span class="star" data-rating="4"><i class="fas fa-star"></i></span>
          <span class="star" data-rating="5"><i class="fas fa-star"></i></span>
        </div>
      </div>

      <div class="mt-3">
        <label for="review-title" class="form-label">Review Title *</label>
        <input type="text" id="review-title" name="title" class="form-control" required>
      </div>

      <div class="mt-3">
        <label for="review-comment" class="form-label">Your Review *</label>
        <textarea id="review-comment" name="comment" rows="4" class="form-control" placeholder="Share your experience..." required></textarea>
      </div>

      <button type="submit" class="btn btn-primary mt-4">
        <i class="fas fa-paper-plane"></i> Submit Review
      </button>
    </form>
  </div>

  <!-- Reviews List -->
  <div class="reviews-list-section">
    <h3 class="mb-3">Customer Reviews</h3>
    <div id="reviews-list" class="reviews-list">
      <div class="alert alert-info text-center">
        <i class="fas fa-comment-slash"></i>
        <h5 class="mt-2">No Reviews Yet</h5>
        <p>Be the first to share your experience!</p>
      </div>
    </div>
  </div>
</div>
<section>
    `

  initializeTabs()
  initializeReviews()
}

function initializeTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn")
  const tabPanels = document.querySelectorAll(".tab-panel")

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const targetTab = this.dataset.tab

      // Remove active class from all buttons and panels
      tabButtons.forEach((b) => b.classList.remove("active"))
      tabPanels.forEach((p) => p.classList.remove("active"))

      // Add active class to clicked button and corresponding panel
      this.classList.add("active")
      document.getElementById(targetTab).classList.add("active")
    })
  })
}

function openLightbox(index) {
  // Simple lightbox implementation
  alert(`Opening image ${index + 1} in lightbox`)
}

function showError(message) {
  const container = document.getElementById("destination-detail")
  container.innerHTML = `
        <div class="error-message">
            <div class="container">
                <h2>Error</h2>
                <p>${message}</p>
                <a href="destinations.html" class="btn-secondary">Back to Destinations</a>
            </div>
        </div>
    `
}

function initializeReviews() {
  const reviewForm = document.getElementById("review-form")
  const reviewsList = document.getElementById("reviews-list")
  const successMessage = document.getElementById("success-message")
  const reviewsSummary = document.getElementById("reviews-summary")
  const starRating = document.querySelector(".star-rating")

  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault()
    const name = document.getElementById("reviewer-name").value
    const email = document.getElementById("reviewer-email").value
    const title = document.getElementById("review-title").value
    const comment = document.getElementById("review-comment").value
    const rating = starRating.getAttribute("data-rating")

    const newReview = {
      name,
      email,
      title,
      comment,
      rating: Number(rating),
    }

    reviews.push(newReview)
    updateReviewsSummary()
    updateReviewsList()
    reviewForm.reset()
    successMessage.style.display = "block"
    setTimeout(() => {
      successMessage.style.display = "none"
    }, 3000)
  })

  starRating.addEventListener("click", (event) => {
    const star = event.target.closest(".star")
    if (star) {
      const rating = star.getAttribute("data-rating")
      starRating.setAttribute("data-rating", rating)
      updateStarRatingDisplay(rating)
    }
  })

  function updateStarRatingDisplay(rating) {
    const stars = document.querySelectorAll(".star-rating .star")
    stars.forEach((star) => {
      const starRatingValue = star.getAttribute("data-rating")
      if (starRatingValue <= rating) {
        star.querySelector("i").classList.remove("far")
        star.querySelector("i").classList.add("fas")
      } else {
        star.querySelector("i").classList.remove("fas")
        star.querySelector("i").classList.add("far")
      }
    })
  }

  function updateReviewsSummary() {
    const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length || 0
    const reviewsCount = reviews.length

    reviewsSummary.querySelector(".rating-number").textContent = averageRating.toFixed(1)
    reviewsSummary.querySelector(".reviews-count").textContent = `${reviewsCount} reviews`
  }

  function updateReviewsList() {
    reviewsList.innerHTML = ""
    if (reviews.length === 0) {
      reviewsList.innerHTML = `
        <div class="no-reviews">
            <i class="fas fa-comment-slash"></i>
            <h3>No Reviews Yet</h3>
            <p>Be the first to share your experience!</p>
        </div>
      `
    } else {
      reviews.forEach((review) => {
        const reviewElement = document.createElement("div")
        reviewElement.classList.add("review-item")
        reviewElement.innerHTML = `
          <div class="review-header">
              <strong>${review.name}</strong>
              <div class="review-stars">
                  ${Array.from({ length: review.rating }, (_, i) => `<i class="fas fa-star"></i>`).join("")}
                  ${Array.from({ length: 5 - review.rating }, (_, i) => `<i class="far fa-star"></i>`).join("")}
              </div>
          </div>
          <h3>${review.title}</h3>
          <p>${review.comment}</p>
        `
        reviewsList.appendChild(reviewElement)
      })
    }
  }
}

// reviews validation




function initializeTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn")
  const tabPanels = document.querySelectorAll(".tab-panel")

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons and panels
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      tabPanels.forEach((panel) => panel.classList.remove("active"))

      // Add active class to the clicked button
      button.classList.add("active")

      // Find the corresponding tab panel and activate it
      const targetId = button.getAttribute("data-tab")
      const targetPanel = document.getElementById(targetId)
      if (targetPanel) {
        targetPanel.classList.add("active")
      }
    })
  })
}

// Call initializeTabs after rendering details
document.addEventListener("DOMContentLoaded", () => {
  initializeDestinationDetail()
  initializeTabs()
})

// form modal
const modal = document.getElementById("bm-booking-modal");
const closeBtn = document.querySelector(".bm-close-btn");
const bookingForm = document.getElementById("bm-booking-form");
const bookingSuccess = document.getElementById("bm-booking-success");

// Open modal dynamically
document.addEventListener("click", function(e) {
  if(e.target.closest("#book-now-btn")) {
    const destinationName = currentDestination?.name || "Selected Hotel";
    document.getElementById("bm-booking-destination-name").textContent = destinationName;
    modal.style.display = "flex"; // show modal
  }
});


// Close modal
closeBtn.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", (e) => { 
  if(e.target == modal) modal.style.display="none"; 
});


// Validation
bookingForm.addEventListener("submit", function(e){
  e.preventDefault();
  let valid = true;

  bookingForm.querySelectorAll("input, select").forEach(field => {
    const error = field.nextElementSibling;

    // Remove previous tick
    let tick = field.parentElement.querySelector(".tick");
    if(tick) tick.remove();

    // Special validation for name field (only letters and spaces)
    if(field.id === "bm-guest-name"){
      const nameRegex = /^[A-Za-z\s]+$/;
      if(!field.value.trim() || !nameRegex.test(field.value)){
        error.textContent = "Name can only contain letters and spaces";
        error.style.display = "block";
        valid = false;
        return;
      } else {
        error.style.display = "none";
        // Show green tick
        const tickEl = document.createElement("span");
        tickEl.className = "tick";
        tickEl.innerHTML = '<i class="fas fa-check" style="color:green;"></i>';
        field.parentElement.appendChild(tickEl);
      }
      return;
    }

    // Special validation for email
    if(field.id === "bm-guest-email"){
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailRegex.test(field.value)){
        error.textContent = "Enter a valid email";
        error.style.display = "block";
        valid = false;
        return;
      } else {
        error.style.display = "none";
        const tickEl = document.createElement("span");
        tickEl.className = "tick";
        tickEl.innerHTML = '<i class="fas fa-check" style="color:green;"></i>';
        field.parentElement.appendChild(tickEl);
      }
      return;
    }

    // Special validation for phone
    if(field.id === "bm-guest-phone"){
      const phoneRegex = /^[0-9]{10}$/;
      if(!phoneRegex.test(field.value)){
        error.textContent = "Enter a valid 10-digit phone number";
        error.style.display = "block";
        valid = false;
        return;
      } else {
        error.style.display = "none";
        const tickEl = document.createElement("span");
        tickEl.className = "tick";
        tickEl.innerHTML = '<i class="fas fa-check" style="color:green;"></i>';
        field.parentElement.appendChild(tickEl);
      }
      return;
    }

    // General check for other required fields
    if(!field.checkValidity()){
      error.style.display = "block";
      valid = false;
    } else {
      error.style.display = "none";
      const tickEl = document.createElement("span");
      tickEl.className = "tick";
      tickEl.innerHTML = '<i class="fas fa-check" style="color:green;"></i>';
      field.parentElement.appendChild(tickEl);
    }
  });

  if(valid){
    bookingSuccess.style.display = "block";
    bookingForm.reset();
    setTimeout(()=> bookingSuccess.style.display="none", 3000);
    // Remove all ticks after reset
    bookingForm.querySelectorAll(".tick").forEach(t => t.remove());
  }
});
 bookingForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent form from submitting normally

    // Show the success modal/message
    bookingSuccess.style.display = "flex"; // ya "block", depending on CSS

    // Optionally hide the message after 3 seconds
    setTimeout(() => {
      bookingSuccess.style.display = "none";
      bookingForm.reset(); // Reset form fields after confirmation
    }, 3000);
  });