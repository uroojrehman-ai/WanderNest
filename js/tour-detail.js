// Tour detail page functionality
let currentTour = null
const reviews = []

document.addEventListener("DOMContentLoaded", () => {
  initializeTourDetail()
})

function initializeTourDetail() {
  const urlParams = new URLSearchParams(window.location.search)
  const tourId = urlParams.get("id")

  if (tourId) {
    loadTourDetail(Number.parseInt(tourId))
  } else {
    showError("Tour not found")
  }
}

function loadTourDetail(id) {
  // Sample tours data (in a real app, this would come from an API)
  const tours = [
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
  ]

  const tour = tours.find(t => t.id === id)

  if (tour) {
    currentTour = tour
    displayTourDetail(tour)
  } else {
    showError("Tour not found")
  }
}

function displayTourDetail(tour) {
  const container = document.getElementById("tour-detail");

  container.innerHTML = `
        <!-- Hero Section -->
        <section class="destination-hero">
            <div class="destination-hero-image">
                <img src="${tour.image}" alt="${tour.name}" 
                     onerror="this.src='https://via.placeholder.com/1200x600?text=${encodeURIComponent(tour.name)}'">
                <div class="destination-hero-overlay">
                    <div class="container">
                        <div class="destination-hero-content">
                            <h1>${tour.name}</h1>
                            <div class="destination-meta">
                                <div class="rating">
                                    <i class="fas fa-star"></i>
                                    <span>${tour.rating}</span>
                                </div>
                                <span class="price">From $${tour.price}</span>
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
                </div>

                <div class="tab-content">
                    <!-- Overview Tab -->
                    <div class="tab-panel active" id="overview">
                        <div class="overview-grid">
                            <div class="overview-main">
                                <h2>About ${tour.name}</h2>
                                <p>${tour.description}</p>
                                
                                <h3>Highlights</h3>
                                <div class="highlights-grid">
                                    ${tour.highlights.map(h => `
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
                                            <span>${tour.country}, ${tour.continent}</span>
                                        </div>
                                    </div>
                                    <div class="info-item">
                                        <i class="fas fa-calendar"></i>
                                        <div>
                                            <strong>Best Time to Visit</strong>
                                            <span>${tour.bestTime}</span>
                                        </div>
                                    </div>
                                    <div class="info-item">
                                        <i class="fas fa-clock"></i>
                                        <div>
                                            <strong>Recommended Duration</strong>
                                            <span>${tour.duration}</span>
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
                            ${tour.activities.map(a => `
                                <div class="activity-card">
                                    <i class="fas fa-star"></i>
                                    <h3>${a}</h3>
                                    <p>Experience the best of ${a.toLowerCase()} in ${tour.name}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <!-- Accommodations Tab -->
                    <div class="tab-panel" id="accommodations">
                        <h2>Where to Stay</h2>
                        <div class="accommodations-grid">
                            ${tour.accommodations.map(acc => `
                                <div class="accommodation-card">
                                    <i class="fas fa-bed"></i>
                                    <h3>${acc}</h3>
                                    <p>Comfortable ${acc.toLowerCase()} options in ${tour.name}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <!-- Transport Tab -->
                    <div class="tab-panel" id="transport">
                        <h2>Getting Around</h2>
                        <div class="transport-grid">
                            ${tour.transport.map(t => `
                                <div class="transport-card">
                                    <i class="fas fa-car"></i>
                                    <h3>${t}</h3>
                                    <p>Convenient ${t.toLowerCase()} options for exploring ${tour.name}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <!-- Gallery Tab -->
                    <div class="tab-panel" id="gallery">
                        <h2>Photo Gallery</h2>
                        <div class="gallery-grid">
                            ${tour.gallery.map((image, i) => `
                                <div class="gallery-item" onclick="openLightbox(${i})">
                                    <img src="${image}" alt="${tour.name} - Image ${i + 1}" 
                                         onerror="this.src='https://via.placeholder.com/400x300?text=Gallery+Image'">
                                </div>
                            `).join("")}
                        </div>
                    </div>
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
  const container = document.getElementById("tour-detail")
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

// function initializeReviews() {
//   const reviewForm = document.getElementById("review-form")
//   const reviewsList = document.getElementById("reviews-list")
//   const successMessage = document.getElementById("success-message")
//   const reviewsSummary = document.getElementById("reviews-summary")
//   const starRating = document.querySelector(".star-rating")

//   reviewForm.addEventListener("submit", (event) => {
//     event.preventDefault()
//     const name = document.getElementById("reviewer-name").value
//     const email = document.getElementById("reviewer-email").value
//     const title = document.getElementById("review-title").value
//     const comment = document.getElementById("review-comment").value
//     const rating = starRating.getAttribute("data-rating")

//     const newReview = {
//       name,
//       email,
//       title,
//       comment,
//       rating: Number(rating),
//     }

//     reviews.push(newReview)
//     updateReviewsSummary()
//     updateReviewsList()
//     reviewForm.reset()
//     successMessage.style.display = "block"
//     setTimeout(() => {
//       successMessage.style.display = "none"
//     }, 3000)
//   })

//   starRating.addEventListener("click", (event) => {
//     const star = event.target.closest(".star")
//     if (star) {
//       const rating = star.getAttribute("data-rating")
//       starRating.setAttribute("data-rating", rating)
//       updateStarRatingDisplay(rating)
//     }
//   })

//   function updateStarRatingDisplay(rating) {
//     const stars = document.querySelectorAll(".star-rating .star")
//     stars.forEach((star) => {
//       const starRatingValue = star.getAttribute("data-rating")
//       if (starRatingValue <= rating) {
//         star.querySelector("i").classList.remove("far")
//         star.querySelector("i").classList.add("fas")
//       } else {
//         star.querySelector("i").classList.remove("fas")
//         star.querySelector("i").classList.add("far")
//       }
//     })
//   }

//   function updateReviewsSummary() {
//     const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length || 0
//     const reviewsCount = reviews.length

//     reviewsSummary.querySelector(".rating-number").textContent = averageRating.toFixed(1)
//     reviewsSummary.querySelector(".reviews-count").textContent = `${reviewsCount} reviews`
//   }

//   function updateReviewsList() {
//     reviewsList.innerHTML = ""
//     if (reviews.length === 0) {
//       reviewsList.innerHTML = `
//         <div class="no-reviews">
//             <i class="fas fa-comment-slash"></i>
//             <h3>No Reviews Yet</h3>
//             <p>Be the first to share your experience!</p>
//         </div>
//       `
//     } else {
//       reviews.forEach((review) => {
//         const reviewElement = document.createElement("div")
//         reviewElement.classList.add("review-item")
//         reviewElement.innerHTML = `
//           <div class="review-header">
//               <strong>${review.name}</strong>
//               <div class="review-stars">
//                   ${Array.from({ length: review.rating }, (_, i) => `<i class="fas fa-star"></i>`).join("")}
//                   ${Array.from({ length: 5 - review.rating }, (_, i) => `<i class="far fa-star"></i>`).join("")}
//               </div>
//           </div>
//           <h3>${review.title}</h3>
//           <p>${review.comment}</p>
//         `
//         reviewsList.appendChild(reviewElement)
//       })
//     }
//   }
// }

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
  initializeTourDetail()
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
    const tourName = currentTour?.name || "Selected tour";
    document.getElementById("bm-booking-hotel-name").textContent = tourName;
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
