// Tours page functionality
let allTours = []
let filteredTours = []
let currentToursPage = 1
const toursPerPage = 9
let currentToursView = "grid"

document.addEventListener("DOMContentLoaded", () => {
    initializeToursPage()
})

function initializeToursPage() {
    loadAllTours()
    initializeToursFilters()
    initializeToursViewToggle()
    // --- NEW CODE START ---
    initializeToursSearch()
    // --- NEW CODE END ---
}

function loadAllTours() {
    // Sample tours data
    allTours = [
        {
            id: 1,
            name: "Bali Adventure Package",
            description: "Experience the best of Bali with temple visits, volcano hiking, and beach relaxation",
            image: "images/baliad.jpeg",
            price: 999,
            rating: 4.5,
            duration: "7 days",
            type: "Adventure",
            location: "Bali, Indonesia",
            includes: ["Accommodation", "Meals", "Transportation", "Guide"],
            highlights: ["Mount Batur sunrise", "Temple tours", "Rice terraces", "Beach time"],
        },
        {
            id: 2,
            name: "Paris Cultural Experience",
            description: "Immerse yourself in Parisian culture with museum tours, cooking classes, and historic walks",
            image: "images/pariscultural.jpeg",
            price: 1000,
            rating: 4.5,
            duration: "5 days",
            type: "Cultural",
            location: "Paris, France",
            includes: ["Accommodation", "Breakfast", "Museum passes", "Guide"],
            highlights: ["Louvre tour", "Cooking class", "Seine cruise", "Montmartre walk"],
        },
        {
            id: 3,
            name: "Tokyo Food & Culture Tour",
            description: "Discover Tokyo's culinary scene and traditional culture in this immersive experience",
            image: "images/experience.jpeg",
            price: 1799,
            rating: 4.0,
            duration: "6 days",
            type: "Food",
            location: "Tokyo, Japan",
            includes: ["Accommodation", "Food tours", "Transportation", "Guide"],
            highlights: ["Sushi making", "Temple visits", "Street food", "Tea ceremony"],
        },
        {
            id: 4,
            name: "African Safari Adventure",
            description: "Witness the Big Five and experience the African wilderness in this thrilling safari",
            image: "images/africansafari.jpg",
            price: 2499,
            rating: 4.0,
            duration: "10 days",
            type: "Wildlife",
            location: "Kenya & Tanzania",
            includes: ["Accommodation", "All meals", "Game drives", "Guide"],
            highlights: ["Big Five viewing", "Masai Mara", "Serengeti", "Cultural visits"],
        },
        {
            id: 5,
            name: "Mediterranean Relaxation",
            description: "Unwind in the beautiful Greek islands with spa treatments and beach time",
            image: "images/meditaria.jpeg",
            price: 500,
            rating: 4.5,
            duration: "8 days",
            type: "Relaxation",
            location: "Greek Islands",
            includes: ["Accommodation", "Breakfast", "Spa treatments", "Transfers"],
            highlights: ["Santorini sunset", "Mykonos beaches", "Spa treatments", "Island hopping"],
        },
        {
            id: 6,
            name: "New York City Explorer",
            description: "Discover the best of NYC with Broadway shows, food tours, and iconic landmarks",
            image: "images/nycity.jpeg",
            price: 500,
            rating: 4.0,
            duration: "4 days",
            type: "City",
            location: "New York, USA",
            includes: ["Accommodation", "Broadway show", "Food tour", "Guide"],
            highlights: ["Broadway show", "Central Park", "Food tour", "Statue of Liberty"],
        },
        {
            id: 7,
            name: "Sydney Coastal Escape",
            description: "Explore Sydney’s harbor, relax on Bondi Beach, and enjoy stunning coastal views",
            image: "images/sydney2.jpeg",
            price: 1699,
            rating: 3.5,
            duration: "5 days",
            type: "City & Beach",
            location: "Sydney, Australia",
            includes: ["Accommodation", "Harbor cruise", "Beach activities", "Guide"],
            highlights: ["Sydney Opera House", "Harbor Bridge climb", "Bondi Beach", "Coastal walk"],
        },
        {
            id: 8,
            name: "Rome Historical Journey",
            description: "Step into history with guided tours of Rome’s iconic landmarks and hidden gems",
            image: "images/rome.jpg",
            price: 1399,
            rating: 4.5,
            duration: "6 days",
            type: "Cultural",
            location: "Rome, Italy",
            includes: ["Accommodation", "Breakfast", "Skip-the-line passes", "Guide"],
            highlights: ["Colosseum tour", "Vatican City", "Trevi Fountain", "Roman Forum"],
        },
        {
            id: 9,
            name: "Rio Carnival Experience",
            description: "Feel the energy of Rio with samba shows, beach parties, and cultural exploration",
            image: "images/riotour.jpeg",
            price: 1599,
            rating: 4.5,
            duration: "7 days",
            type: "Festival",
            location: "Rio de Janeiro, Brazil",
            includes: ["Accommodation", "Breakfast", "Event passes", "Guide"],
            highlights: ["Carnival parade", "Copacabana Beach", "Sugarloaf Mountain", "Samba show"],
        },
        {
            id: 10,
            name: "Cairo & Nile Cruise",
            description: "Discover ancient Egypt with pyramids, temples, and a luxurious Nile River cruise",
            image: "images/egypttour.jpeg",
            price: 2299,
            rating: 4.0,
            duration: "9 days",
            type: "Historical",
            location: "Cairo & Nile River, Egypt",
            includes: ["Accommodation", "Meals", "Cruise", "Guide"],
            highlights: ["Pyramids of Giza", "Luxor Temple", "Valley of Kings", "Nile Cruise"],
        },
        {
            id: 11,
            name: "Cape Town Adventure",
            description: "Experience South Africa’s stunning landscapes, wine regions, and wildlife in Cape Town",
            image: "images/capetour.jpeg",
            price: 1499,
            rating: 3.5,
            duration: "6 days",
            type: "Adventure",
            location: "Cape Town, South Africa",
            includes: ["Accommodation", "Breakfast", "Winery tours", "Guide"],
            highlights: ["Table Mountain", "Cape Point", "Wine tasting", "Robben Island"],
        },
        {
            id: 12,
            name: "Bangkok & Phuket Getaway",
            description: "Enjoy vibrant Bangkok culture and relax on Phuket’s tropical beaches",
            image: "images/thailandtour.jpeg",
            price: 1299,
            rating: 4.6,
            duration: "15 days",
            type: "City & Beach",
            location: "Bangkok & Phuket, Thailand",
            includes: ["Accommodation", "Transfers", "Excursions", "Guide"],
            highlights: ["Grand Palace", "Floating markets", "Phuket beaches", "Island hopping"],
        },
        {
            id: 13,
            name: "Swiss Alps Adventure",
            description: "Explore the majestic Swiss Alps with scenic train rides, mountain hikes, and alpine villages",
            image: "images/swissalps.jpeg",
            price: 1999,
            rating: 4.9,
            duration: "8 days",
            type: "Adventure",
            location: "Switzerland",
            includes: ["Accommodation", "Breakfast", "Train tickets", "Guide"],
            highlights: ["Matterhorn views", "Glacier Express", "Lake Geneva", "Alpine hiking"],
        },
        {
            id: 14,
            name: "Maldives Luxury Escape",
            description: "Indulge in overwater villas, crystal-clear lagoons, and ultimate relaxation in the Maldives",
            image: "images/maldives.jpeg",
            price: 2599,
            rating: 4.8,
            duration: "6 days",
            type: "Relaxation",
            location: "Maldives, Indian Ocean",
            includes: ["Accommodation", "Meals", "Spa sessions", "Transfers"],
            highlights: ["Overwater villa stay", "Snorkeling reefs", "Private beach dinners", "Spa treatments"],
        },
        {
            id: 15,
            name: "Iceland Northern Lights Tour",
            description: "Chase the aurora and explore Iceland’s volcanoes, waterfalls, and glaciers",
            image: "images/iceland.jpeg",
            price: 2199,
            rating: 4.9,
            duration: "15 days",
            type: "Adventure",
            location: "Iceland",
            includes: ["Accommodation", "Breakfast", "Excursions", "Guide"],
            highlights: ["Northern Lights", "Blue Lagoon", "Golden Circle", "Glacier hike"],
        },
        {
            id: 16,
            name: "Dubai Desert Luxury",
            description: "Discover Dubai’s skyscrapers, desert safaris, and luxury shopping experiences",
            image: "images/dubai.jpeg",
            price: 1899,
            rating: 4.7,
            duration: "5 days",
            type: "City & Adventure",
            location: "Dubai, UAE",
            includes: ["Accommodation", "Meals", "Desert safari", "Guide"],
            highlights: ["Burj Khalifa", "Desert safari", "Dubai Mall", "Palm Jumeirah"],
        },
        {
            id: 17,
            name: "Canadian Rockies Expedition",
            description: "Journey through the Rockies with wildlife spotting, hiking, and scenic lake views",
            image: "images/canada.jpeg",
            price: 2099,
            rating: 4.8,
            duration: "1 days",
            type: "Adventure",
            location: "Canada",
            includes: ["Accommodation", "Breakfast", "Transport", "Guide"],
            highlights: ["Banff National Park", "Lake Louise", "Jasper Park", "Wildlife tours"],
        },
        {
            id: 18,
            name: "Morocco Cultural Discovery",
            description: "Immerse in Morocco’s culture with souks, desert camps, and historic medinas",
            image: "images/morocco.jpeg",
            price: 1699,
            rating: 4.6,
            duration: "3 days",
            type: "Cultural",
            location: "Morocco, North Africa",
            includes: ["Accommodation", "Breakfast", "Desert camp", "Guide"],
            highlights: ["Marrakech souks", "Sahara desert camp", "Fes Medina", "Atlas Mountains"],
        },

    ]

    filteredTours = [...allTours]
    displayTours()
    updateToursResultsCount()
}

function initializeToursFilters() {
    const filters = ["tour-type-filter", "duration-filter", "price-filter", "rating-filter"]

    filters.forEach((filterId) => {
        const filter = document.getElementById(filterId)
        if (filter) {
            filter.addEventListener("change", applyToursFilters)
        }
    })
}

function initializeToursViewToggle() {
    const viewButtons = document.querySelectorAll(".view-btn")
    viewButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
            viewButtons.forEach((b) => b.classList.remove("active"))
            this.classList.add("active")
            currentToursView = this.dataset.view
            displayTours()
        })
    })
}

// --- NEW CODE START ---
function initializeToursSearch() {
  const searchInput = document.getElementById("tours-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      applyToursFilters();
    });
  }
}
// --- NEW CODE END ---

function applyToursFilters() {
    // --- NEW CODE START ---
    const searchTerm = document.getElementById("tours-search-input").value.toLowerCase();
    // --- NEW CODE END ---

    const tourType = document.getElementById("tour-type-filter").value
    const duration = document.getElementById("duration-filter").value
    const priceRange = document.getElementById("price-filter").value
    const rating = document.getElementById("rating-filter").value

    // Start with all tours
    filteredTours = [...allTours]

    // --- NEW CODE START ---
    // Apply search filter first
    if (searchTerm) {
        filteredTours = filteredTours.filter(
            (tour) =>
                tour.name.toLowerCase().includes(searchTerm) ||
                tour.location.toLowerCase().includes(searchTerm) ||
                (tour.description && tour.description.toLowerCase().includes(searchTerm)) ||
                (tour.type && tour.type.toLowerCase().includes(searchTerm))
        );
    }
    // --- NEW CODE END ---

    // Apply tour type filter
    if (tourType) {
        filteredTours = filteredTours.filter((tour) => tour.type === tourType)
    }

    // Apply duration filter
    if (duration) {
        filteredTours = filteredTours.filter((tour) => {
            const tourDays = Number.parseInt(tour.duration)
            switch (duration) {
                case "1-3":
                    return tourDays >= 1 && tourDays <= 3
                case "4-7":
                    return tourDays >= 4 && tourDays <= 7
                case "8-14":
                    return tourDays >= 8 && tourDays <= 14
                case "15+":
                    return tourDays >= 15
                default:
                    return true
            }
        })
    }

    // Apply price filter
    if (priceRange) {
        const [min, max] = priceRange.split("-").map((p) => p.replace("+", ""))
        filteredTours = filteredTours.filter((tour) => {
            if (max) {
                return tour.price >= Number.parseInt(min) && tour.price <= Number.parseInt(max)
            } else {
                return tour.price >= Number.parseInt(min)
            }
        })
    }

    // Apply rating filter
    if (rating) {
        filteredTours = filteredTours.filter((tour) => tour.rating >= Number.parseFloat(rating))
    }

    currentToursPage = 1
    displayTours()
    updateToursResultsCount()
    generateToursPagination()
}

function displayTours() {
    const container = document.getElementById("tours-container")
    if (!container) return

    // Calculate pagination
    const startIndex = (currentToursPage - 1) * toursPerPage
    const endIndex = startIndex + toursPerPage
    const toursToShow = filteredTours.slice(startIndex, endIndex)

    if (toursToShow.length === 0) {
        container.innerHTML = '<div class="no-results"><h3>No tours found</h3><p>Try adjusting your filters</p></div>'
        return
    }

    container.className = `tours-container ${currentToursView}-view`
    container.innerHTML = ""

    toursToShow.forEach((tour) => {
        const card = createTourCard(tour, currentToursView)
        container.appendChild(card)
    })

    generateToursPagination()
}

function createTourCard(tour, view) {
    const card = document.createElement("div")
    card.className = `tour-card ${view}-card`
    card.onclick = () => viewTour(tour.id)

    if (view === "grid") {
        card.innerHTML = `
            <img src="${tour.image}" alt="${tour.name}">
            <div class="tour-card-content">
                <div class="tour-type">${tour.type}</div>
                <h3>${tour.name}</h3>
                <p class="tour-location"><i class="fas fa-map-marker-alt"></i> ${tour.location}</p>
                <p>${tour.description}</p>
                <div class="tour-details">
                    <div class="tour-duration">
                        <i class="fas fa-clock"></i>
                        <span>${tour.duration}</span>
                    </div>
                    <div class="tour-includes">
                        <i class="fas fa-check"></i>
                        <span>${tour.includes.length} inclusions</span>
                    </div>
                </div>
                <div class="tour-card-footer">
                    <span class="price">$${tour.price}</span>
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${tour.rating}</span>
                    </div>
                </div>
            </div>
        `
    } else {
        card.innerHTML = `
            <img src="${tour.image}" alt="${tour.name}">
            <div class="tour-card-content">
                <div class="tour-header">
                    <div>
                        <div class="tour-type">${tour.type}</div>
                        <h3>${tour.name}</h3>
                        <p class="tour-location"><i class="fas fa-map-marker-alt"></i> ${tour.location}</p>
                    </div>
                    <div class="tour-meta">
                        <span class="price">$${tour.price}</span>
                        <div class="rating">
                            <i class="fas fa-star"></i>
                            <span>${tour.rating}</span>
                        </div>
                    </div>
                </div>
                <p>${tour.description}</p>
                <div class="tour-details-list">
                    <div class="detail">
                        <i class="fas fa-clock"></i>
                        <span>Duration: ${tour.duration}</span>
                    </div>
                    <div class="detail">
                        <i class="fas fa-check"></i>
                        <span>Includes: ${tour.includes.join(", ")}</span>
                    </div>
                </div>
                <div class="tour-highlights">
                    ${tour.highlights.map((h) => `<span class="highlight">${h}</span>`).join("")}
                </div>
            </div>
        `
    }

    return card
}

function updateToursResultsCount() {
    const countElement = document.getElementById("tours-results-count")
    if (countElement) {
        const count = filteredTours.length
        countElement.textContent = `${count} tour${count !== 1 ? "s" : ""} found`
    }
}

function generateToursPagination() {
    const paginationContainer = document.getElementById("tours-pagination")
    if (!paginationContainer) return

    const totalPages = Math.ceil(filteredTours.length / toursPerPage)

    if (totalPages <= 1) {
        paginationContainer.innerHTML = ""
        return
    }

    let paginationHTML = ""

    // Previous button
    if (currentToursPage > 1) {
        paginationHTML += `<button class="page-btn" onclick="changeToursPage(${currentToursPage - 1})">Previous</button>`
    }

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentToursPage) {
            paginationHTML += `<button class="page-btn active">${i}</button>`
        } else {
            paginationHTML += `<button class="page-btn" onclick="changeToursPage(${i})">${i}</button>`
        }
    }

    // Next button
    if (currentToursPage < totalPages) {
        paginationHTML += `<button class="page-btn" onclick="changeToursPage(${currentToursPage + 1})">Next</button>`
    }

    paginationContainer.innerHTML = paginationHTML
}

function changeToursPage(page) {
    currentToursPage = page
    displayTours()
    window.scrollTo({ top: 0, behavior: "smooth" })
}

function viewTour(id) {
    window.location.href = `tour-detail.html?id=${id}`
}