// Accommodations page functionality
let allAccommodations = []
let filteredAccommodations = []
let currentAccommodationsPage = 1
const accommodationsPerPage = 9
let currentAccommodationsView = "grid"

document.addEventListener("DOMContentLoaded", () => {
    initializeAccommodationsPage()
})

function initializeAccommodationsPage() {
    loadAllAccommodations()
    initializeAccommodationsFilters()
    initializeAccommodationsViewToggle()
    // --- NEW CODE START ---
    initializeAccommodationsSearch()
    // --- NEW CODE END ---
}

function loadAllAccommodations() {
    // Sample accommodations data
    allAccommodations = [
        {
            id: 1,
            name: "Luxury Beach Resort Bali",
            description: "Stunning beachfront resort with world-class amenities and breathtaking ocean views",
            image: "images/baliresort.jpeg",
            price: 299,
            rating: 4.8,
            stars: 5,
            type: "Resort",
            location: "Bali, Indonesia",
            amenities: ["Pool", "Spa", "WiFi", "Beach Access", "Restaurant"],
            features: ["Ocean view", "Private beach", "Infinity pool", "Spa treatments"],
        },
        {
            id: 2,
            name: "Boutique Hotel Paris",
            description: "Charming boutique hotel in the heart of Paris with elegant French décor",
            image: "images/parishotel.jpeg",
            price: 189,
            rating: 4.6,
            stars: 4,
            type: "Hotel",
            location: "Paris, France",
            amenities: ["WiFi", "Concierge", "Restaurant", "Bar"],
            features: ["City center", "Historic building", "Elegant rooms", "French cuisine"],
        },
        {
            id: 3,
            name: "Modern Tokyo Apartment",
            description: "Contemporary apartment with city views and modern amenities in central Tokyo",
            image: "images/tokyoapart.jpeg",
            price: 129,
            rating: 4.4,
            stars: 3,
            type: "Apartment",
            location: "Tokyo, Japan",
            amenities: ["WiFi", "Kitchen", "Washer", "AC"],
            features: ["City view", "Modern design", "Full kitchen", "Metro access"],
        },
        {
            id: 4,
            name: "Safari Lodge Kenya",
            description: "Authentic safari lodge offering wildlife viewing and luxury camping experience",
            image: "images/safariresort.jpeg",
            price: 449,
            rating: 4.9,
            stars: 4,
            type: "Lodge",
            location: "Masai Mara, Kenya",
            amenities: ["Restaurant", "Game Drives", "WiFi", "Spa"],
            features: ["Wildlife viewing", "Luxury tents", "Game drives", "Cultural experiences"],
        },
        {
            id: 5,
            name: "Greek Island Villa",
            description: "Private villa with stunning sea views and traditional Cycladic architecture",
            image: "images/villaisland.jpeg",
            price: 359,
            rating: 4.7,
            stars: 4,
            type: "Villa",
            location: "Santorini, Greece",
            amenities: ["Pool", "WiFi", "Kitchen", "Terrace"],
            features: ["Sea view", "Private pool", "Traditional design", "Sunset views"],
        },
        {
            id: 6,
            name: "Budget Hostel NYC",
            description: "Clean and comfortable hostel in Manhattan with shared and private rooms",
            image: "images/hostel.jpeg",
            price: 45,
            rating: 4.2,
            stars: 2,
            type: "Hostel",
            location: "New York, USA",
            amenities: ["WiFi", "Kitchen", "Lounge", "Lockers"],
            features: ["Central location", "Shared kitchen", "Social atmosphere", "Budget-friendly"],
        },
        {
            id: 7,
            name: "Mountain Chalet Switzerland",
            description: "Cozy alpine chalet with mountain views and traditional Swiss hospitality",
            image: "images/chalet.jpeg",
            price: 279,
            rating: 4.8,
            stars: 4,
            type: "Chalet",
            location: "Zermatt, Switzerland",
            amenities: ["WiFi", "Fireplace", "Kitchen", "Parking"],
            features: ["Mountain view", "Ski access", "Traditional design", "Cozy atmosphere"],
        },
        {
            id: 8,
            name: "Desert Resort Morocco",
            description: "Luxury desert resort offering authentic Moroccan experience with modern comfort",
            image: "images/deserstresort.jpeg",
            price: 389,
            rating: 4.6,
            stars: 5,
            type: "Resort",
            location: "Marrakech, Morocco",
            amenities: ["Pool", "Spa", "Restaurant", "WiFi", "Camel Rides"],
            features: ["Desert location", "Traditional architecture", "Luxury amenities", "Cultural experiences"],
        },
        {
            id: 9,
            name: "Sydney Harbor Hotel",
            description: "Luxury hotel overlooking Sydney Harbor with modern design and top-class service",
            image: "images/sydneyhotel.jpeg",
            price: 249,
            rating: 4.7,
            stars: 5,
            type: "Hotel",
            location: "Sydney, Australia",
            amenities: ["WiFi", "Pool", "Restaurant", "Gym"],
            features: ["Harbor view", "Close to Opera House", "Modern interiors", "Fine dining"],
        },
        {
            id: 10,
            name: "Amazon Eco Lodge",
            description: "Eco-friendly lodge in the Amazon rainforest offering nature and adventure experiences",
            image: "images/amazonlodge.jpeg",
            price: 199,
            rating: 4.5,
            stars: 3,
            type: "Lodge",
            location: "Manaus, Brazil",
            amenities: ["Guided Tours", "Restaurant", "WiFi", "Boat Access"],
            features: ["Rainforest tours", "Wildlife watching", "Eco-friendly stay", "Adventure activities"],
        },
        {
            id: 11,
            name: "Dubai Luxury Tower",
            description: "High-rise hotel with panoramic city views and luxurious suites",
            image: "images/dubaitower.jpeg",
            price: 399,
            rating: 4.9,
            stars: 5,
            type: "Hotel",
            location: "Dubai, UAE",
            amenities: ["Pool", "Spa", "WiFi", "Restaurant", "Gym"],
            features: ["Skyline view", "Infinity pool", "Luxury suites", "Fine dining"],
        },
        {
            id: 12,
            name: "Himalayan Retreat Nepal",
            description: "Peaceful retreat in the Himalayas with yoga, meditation, and mountain trekking",
            image: "images/himalayanretreat.jpeg",
            price: 159,
            rating: 4.6,
            stars: 3,
            type: "Retreat",
            location: "Pokhara, Nepal",
            amenities: ["WiFi", "Yoga Studio", "Restaurant", "Guided Treks"],
            features: ["Mountain view", "Meditation classes", "Adventure trekking", "Peaceful atmosphere"],
        },
        {
            id: 13,
            name: "Venice Canal Hotel",
            description: "Romantic hotel by the canals of Venice with traditional Italian charm",
            image: "images/venicehotel.jpeg",
            price: 229,
            rating: 4.7,
            stars: 4,
            type: "Hotel",
            location: "Venice, Italy",
            amenities: ["WiFi", "Restaurant", "Bar", "Concierge"],
            features: ["Canal view", "Romantic setting", "Traditional décor", "Boat access"],
        },
        {
            id: 14,
            name: "Toronto Downtown Apartment",
            description: "Modern apartment in Toronto’s city center with full amenities for long stays",
            image: "images/torontoapartment.jpeg",
            price: 139,
            rating: 4.4,
            stars: 3,
            type: "Apartment",
            location: "Toronto, Canada",
            amenities: ["WiFi", "Kitchen", "Washer", "Parking"],
            features: ["City view", "Modern design", "Long stay friendly", "Central location"],
        },
        {
            id: 15,
            name: "Maldives Water Villa",
            description: "Overwater villa with private deck and crystal-clear lagoon access",
            image: "images/maldivesvilla.jpeg",
            price: 599,
            rating: 4.9,
            stars: 5,
            type: "Villa",
            location: "Malé, Maldives",
            amenities: ["Pool", "WiFi", "Private Deck", "Spa"],
            features: ["Overwater villa", "Lagoon access", "Private pool", "Luxury experience"],
        },
        {
            id: 16,
            name: "Iceland Ice Hotel",
            description: "Unique hotel built from ice with unforgettable Arctic experiences",
            image: "images/icehotel.jpeg",
            price: 329,
            rating: 4.6,
            stars: 4,
            type: "Hotel",
            location: "Reykjavik, Iceland",
            amenities: ["WiFi", "Restaurant", "Bar", "Tours"],
            features: ["Ice rooms", "Northern lights view", "Unique stay", "Arctic adventure"],
        },
        {
            id: 17,
            name: "Cappadocia Cave Suites",
            description: "Charming cave hotel in Cappadocia with panoramic valley views",
            image: "images/cavesuite.jpeg",
            price: 189,
            rating: 4.7,
            stars: 4,
            type: "Hotel",
            location: "Cappadocia, Turkey",
            amenities: ["WiFi", "Restaurant", "Terrace", "Tours"],
            features: ["Cave rooms", "Hot air balloon view", "Traditional design", "Valley view"],
        },
        {
            id: 18,
            name: "Bangkok Riverside Resort",
            description: "Beautiful riverside resort with Thai hospitality and cultural shows",
            image: "images/bangkokresort.jpeg",
            price: 179,
            rating: 4.5,
            stars: 4,
            type: "Resort",
            location: "Bangkok, Thailand",
            amenities: ["Pool", "WiFi", "Restaurant", "Spa"],
            features: ["Riverside view", "Cultural shows", "Thai design", "Relaxing atmosphere"],
        },
        {
            id: 19,
            name: "Backpackers Hostel Berlin",
            description: "Lively hostel with modern dorms, social vibes, and budget-friendly accommodation in central Berlin",
            image: "images/berlinhostel.jpeg",
            price: 39,
            rating: 4.3,
            stars: 2,
            type: "Hostel",
            location: "Berlin, Germany",
            amenities: ["WiFi", "Shared Kitchen", "Lockers", "Lounge"],
            features: ["Central location", "Social atmosphere", "Budget-friendly", "Modern design"],
        },
        {
            id: 20,
            name: "Seaside Guesthouse Cape Town",
            description: "Charming guesthouse near the beach with cozy rooms and stunning ocean views",
            image: "images/capetownguest.jpeg",
            price: 89,
            rating: 4.5,
            stars: 3,
            type: "Guesthouse",
            location: "Cape Town, South Africa",
            amenities: ["WiFi", "Terrace", "Breakfast", "Parking"],
            features: ["Ocean view", "Cozy atmosphere", "Friendly hosts", "Beach access"],
        },
        {
            id: 21,
            name: "Countryside Guesthouse Tuscany",
            description: "Rustic guesthouse surrounded by vineyards, offering authentic Italian charm and hospitality",
            image: "images/tuscanyguest.jpeg",
            price: 119,
            rating: 4.7,
            stars: 4,
            type: "Guesthouse",
            location: "Tuscany, Italy",
            amenities: ["WiFi", "Garden", "Restaurant", "Wine Cellar"],
            features: ["Vineyard views", "Rustic design", "Authentic cuisine", "Relaxing environment"],
        },
    ]

    filteredAccommodations = [...allAccommodations]
    displayAccommodations()
    updateAccommodationsResultsCount()
}

function initializeAccommodationsFilters() {
    const filters = ["accommodation-type-filter", "star-rating-filter", "price-filter", "amenities-filter"]

    filters.forEach((filterId) => {
        const filter = document.getElementById(filterId)
        if (filter) {
            filter.addEventListener("change", applyAccommodationsFilters)
        }
    })
}

function initializeAccommodationsViewToggle() {
    const viewButtons = document.querySelectorAll(".view-btn")
    viewButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
            viewButtons.forEach((b) => b.classList.remove("active"))
            this.classList.add("active")
            currentAccommodationsView = this.dataset.view
            displayAccommodations()
        })
    })
}

// --- NEW CODE START ---
function initializeAccommodationsSearch() {
  const searchInput = document.getElementById("accommodations-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      applyAccommodationsFilters();
    });
  }
}
// --- NEW CODE END ---

function applyAccommodationsFilters() {
    // --- NEW CODE START ---
    const searchTerm = document.getElementById("accommodations-search-input").value.toLowerCase();
    // --- NEW CODE END ---

    const accommodationType = document.getElementById("accommodation-type-filter").value
    const starRating = document.getElementById("star-rating-filter").value
    const priceRange = document.getElementById("price-filter").value
    const amenities = document.getElementById("amenities-filter").value

    // Start with all accommodations
    filteredAccommodations = [...allAccommodations]

    // --- NEW CODE START ---
    // Apply search filter first
    if (searchTerm) {
        filteredAccommodations = filteredAccommodations.filter(
            (acc) =>
                acc.name.toLowerCase().includes(searchTerm) ||
                acc.location.toLowerCase().includes(searchTerm) ||
                (acc.description && acc.description.toLowerCase().includes(searchTerm)) ||
                (acc.type && acc.type.toLowerCase().includes(searchTerm))
        );
    }
    // --- NEW CODE END ---


    // Apply type filter
    if (accommodationType) {
        filteredAccommodations = filteredAccommodations.filter((acc) => acc.type === accommodationType)
    }

    // Apply star rating filter
    if (starRating) {
        filteredAccommodations = filteredAccommodations.filter((acc) => acc.stars >= Number.parseInt(starRating))
    }

    // Apply price filter
    if (priceRange) {
        const [min, max] = priceRange.split("-").map((p) => p.replace("+", ""))
        filteredAccommodations = filteredAccommodations.filter((acc) => {
            if (max) {
                return acc.price >= Number.parseInt(min) && acc.price <= Number.parseInt(max)
            } else {
                return acc.price >= Number.parseInt(min)
            }
        })
    }

    // Apply amenities filter
    if (amenities) {
        filteredAccommodations = filteredAccommodations.filter((acc) => acc.amenities.includes(amenities))
    }

    currentAccommodationsPage = 1
    displayAccommodations()
    updateAccommodationsResultsCount()
    generateAccommodationsPagination()
}

function displayAccommodations() {
    const container = document.getElementById("accommodations-container")
    if (!container) return

    // Calculate pagination
    const startIndex = (currentAccommodationsPage - 1) * accommodationsPerPage
    const endIndex = startIndex + accommodationsPerPage
    const accommodationsToShow = filteredAccommodations.slice(startIndex, endIndex)

    if (accommodationsToShow.length === 0) {
        container.innerHTML =
            '<div class="no-results"><h3>No accommodations found</h3><p>Try adjusting your filters</p></div>'
        return
    }

    container.className = `accommodations-container ${currentAccommodationsView}-view`
    container.innerHTML = ""

    accommodationsToShow.forEach((accommodation) => {
        const card = createAccommodationCard(accommodation, currentAccommodationsView)
        container.appendChild(card)
    })

    generateAccommodationsPagination()
}

function createAccommodationCard(accommodation, view) {
    const card = document.createElement("div")
    card.className = `accommodation-card ${view}-card`
    card.onclick = () => viewAccommodation(accommodation.id)

    const starsHTML = "★".repeat(accommodation.stars) + "☆".repeat(5 - accommodation.stars)

    if (view === "grid") {
        card.innerHTML = `
            <img src="${accommodation.image}" alt="${accommodation.name}">
            <div class="accommodation-card-content">
                <div class="accommodation-type">${accommodation.type}</div>
                <h3>${accommodation.name}</h3>
                <p class="accommodation-location"><i class="fas fa-map-marker-alt"></i> ${accommodation.location}</p>
                <div class="stars">${starsHTML}</div>
                <p>${accommodation.description}</p>
                <div class="accommodation-amenities">
                    ${accommodation.amenities
                        .slice(0, 3)
                        .map((a) => `<span class="amenity"><i class="fas fa-check"></i> ${a}</span>`)
                        .join("")}
                </div>
                <div class="accommodation-card-footer">
                    <span class="price">$${accommodation.price}<small>/night</small></span>
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${accommodation.rating}</span>
                    </div>
                </div>
            </div>
        `
    } else {
        card.innerHTML = `
            <img src="${accommodation.image}" alt="${accommodation.name}">
            <div class="accommodation-card-content">
                <div class="accommodation-header">
                    <div>
                        <div class="accommodation-type">${accommodation.type}</div>
                        <h3>${accommodation.name}</h3>
                        <p class="accommodation-location"><i class="fas fa-map-marker-alt"></i> ${accommodation.location}</p>
                        <div class="stars">${starsHTML}</div>
                    </div>
                    <div class="accommodation-meta">
                        <span class="price">$${accommodation.price}<small>/night</small></span>
                        <div class="rating">
                            <i class="fas fa-star"></i>
                            <span>${accommodation.rating}</span>
                        </div>
                    </div>
                </div>
                <p>${accommodation.description}</p>
                <div class="accommodation-features">
                    ${accommodation.features.map((f) => `<span class="feature">${f}</span>`).join("")}
                </div>
                <div class="accommodation-amenities">
                    ${accommodation.amenities.map((a) => `<span class="amenity"><i class="fas fa-check"></i> ${a}</span>`).join("")}
                </div>
            </div>
        `
    }

    return card
}

function updateAccommodationsResultsCount() {
    const countElement = document.getElementById("accommodations-results-count")
    if (countElement) {
        const count = filteredAccommodations.length
        countElement.textContent = `${count} accommodation${count !== 1 ? "s" : ""} found`
    }
}

function generateAccommodationsPagination() {
    const paginationContainer = document.getElementById("accommodations-pagination")
    if (!paginationContainer) return

    const totalPages = Math.ceil(filteredAccommodations.length / accommodationsPerPage)

    if (totalPages <= 1) {
        paginationContainer.innerHTML = ""
        return
    }

    let paginationHTML = ""

    // Previous button
    if (currentAccommodationsPage > 1) {
        paginationHTML += `<button class="page-btn" onclick="changeAccommodationsPage(${currentAccommodationsPage - 1})">Previous</button>`
    }

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentAccommodationsPage) {
            paginationHTML += `<button class="page-btn active">${i}</button>`
        } else {
            paginationHTML += `<button class="page-btn" onclick="changeAccommodationsPage(${i})">${i}</button>`
        }
    }

    // Next button
    if (currentAccommodationsPage < totalPages) {
        paginationHTML += `<button class="page-btn" onclick="changeAccommodationsPage(${currentAccommodationsPage + 1})">Next</button>`
    }

    paginationContainer.innerHTML = paginationHTML
}

function changeAccommodationsPage(page) {
    currentAccommodationsPage = page
    displayAccommodations()
    window.scrollTo({ top: 0, behavior: "smooth" })
}

function viewAccommodation(id) {
    window.location.href = `accommodation-detail.html?id=${id}`
}