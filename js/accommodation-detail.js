// Accommodation detail page functionality
let currentAccommodation = null
const reviews = []

document.addEventListener("DOMContentLoaded", () => {
  initializeAccommodationDetail()
})

function initializeAccommodationDetail() {
  const urlParams = new URLSearchParams(window.location.search)
  const accommodationId = urlParams.get("id")

  if (accommodationId) {
    loadAccommodationDetail(Number.parseInt(accommodationId))
  } else {
    showError("Accommodation not found")
  }
}

function loadAccommodationDetail(id) {
  // Sample accommodations data (in a real app, this would come from an API)
  const accommodations = [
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
];

    const accommodation = accommodations.find(acc => acc.id === id)

  if (accommodation) {
    currentAccommodation = accommodation
    displayAccommodationDetail(accommodation)
  } else {
    showError("Accommodation not found")
  }
}

function displayAccommodationDetail(accommodation) {
  const container = document.getElementById("accommodation-detail");

  container.innerHTML = `
        <section class="destination-hero">
            <div class="destination-hero-image">
                <img src="${accommodation.image}" alt="${accommodation.name}" 
                    onerror="this.src='https://via.placeholder.com/1200x600?text=${encodeURIComponent(accommodation.name)}'">
                <div class="destination-hero-overlay">
                    <div class="container">
                        <div class="destination-hero-content">
                            <h1>${accommodation.name}</h1>
                            <div class="destination-meta">
                                <div class="rating">
                                    <i class="fas fa-star"></i>
                                    <span>${accommodation.rating}</span>
                                </div>
                                <span class="price">From $${accommodation.price}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="destination-content">
            <div class="container">
                <div class="tabs">
                    <button class="tab-btn active" data-tab="overview">Overview</button>
                    <button class="tab-btn" data-tab="activities">Activities</button>
                    <button class="tab-btn" data-tab="famousFood">Famous Food</button>
                    <button class="tab-btn" data-tab="transport">Transport</button>
                    <button class="tab-btn" data-tab="gallery">Gallery</button>
                </div>

                <div class="tab-content">
                    <div class="tab-panel active" id="overview">
                        <div class="overview-grid">
                            <div class="overview-main">
                                <h2>About ${accommodation.name}</h2>
                                <p>${accommodation.description}</p>
                                
                                <h3>Highlights</h3>
                                <div class="highlights-grid">
                                    ${accommodation.highlights.map(h => `
                                        <div class="highlight-item">
                                            <i class="fas fa-check"></i>
                                            <span>${h}</span>
                                        </div>
                                    `).join("")}
                                </div>
                            </div>
                            
                            <div class="overview-sidebar">
                                <div class="info-card">
                                    <h3>Travel Information</h3>
                                    <div class="info-item">
                                        <i class="fas fa-map-marker-alt"></i>
                                        <div>
                                            <strong>Location</strong>
                                            <span>${accommodation.country}, ${accommodation.continent}</span>
                                        </div>
                                    </div>
                                    <div class="info-item">
                                        <i class="fas fa-calendar"></i>
                                        <div>
                                            <strong>Best Time to Visit</strong>
                                            <span>${accommodation.bestTime}</span>
                                        </div>
                                    </div>
                                    <div class="info-item">
                                        <i class="fas fa-clock"></i>
                                        <div>
                                            <strong>Recommended Duration</strong>
                                            <span>${accommodation.duration}</span>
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

                    <div class="tab-panel" id="activities">
                        <h2>Things to Do</h2>
                        <div class="activities-grid">
                            ${accommodation.activities.map(a => `
                                <div class="activity-card">
                                    <i class="fas fa-star"></i>
                                    <h3>${a}</h3>
                                    <p>Experience the best of ${a.toLowerCase()} in ${accommodation.name}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <div class="tab-panel" id="famousFood">
    <h2>Famous Food</h2>
    <div class="food-grid">
        ${accommodation.famousFood.map(food => `
            <div class="food-card">
                <div class="food-image-container">
                    <img src="${food.image}" alt="${food.name}" 
                        onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(food.name)}'">
                </div>
                <div class="food-content">
                    <h3>${food.name}</h3>
                </div>
            </div>
        `).join("")}
    </div>
</div>


                    <div class="tab-panel" id="transport">
                        <h2>Getting Around</h2>
                        <div class="transport-grid">
                            ${accommodation.transport.map(t => `
                                <div class="transport-card">
                                    <i class="fas fa-car"></i>
                                    <h3>${t}</h3>
                                    <p>Convenient ${t.toLowerCase()} options for exploring ${accommodation.name}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <div class="tab-panel" id="gallery">
                        <h2>Photo Gallery</h2>
                        <div class="gallery-grid">
                            ${accommodation.gallery.map((image, i) => `
                                <div class="gallery-item" onclick="openLightbox(${i})">
                                    <img src="${image}" alt="${accommodation.name} - Image ${i + 1}" 
                                        onerror="this.src='https://via.placeholder.com/400x300?text=Gallery+Image'">
                                </div>
                            `).join("")}
                        </div>
                    </div>
        </section>
  `;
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
  const container = document.getElementById("accommudation-detail")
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
  initializeAccommodationDetail()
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
    const hotelName = currentAccommodation?.name || "Selected Hotel";
    document.getElementById("bm-booking-hotel-name").textContent = hotelName;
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









