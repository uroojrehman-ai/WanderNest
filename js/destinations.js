// Destinations page functionality
let allDestinations = [];
let filteredDestinations = [];
let currentPage = 1;
const itemsPerPage = 9;
let currentView = "grid";

document.addEventListener("DOMContentLoaded", () => {
  initializeDestinationsPage();
});

function initializeDestinationsPage() {
  loadAllDestinations();
  initializeFilters();
  initializeViewToggle();
  initializeSearch(); // Search bar ko initialize kiya

  // Check for search parameters from homepage
  const searchParams = localStorage.getItem("searchParams");
  if (searchParams) {
    const params = JSON.parse(searchParams);
    applySearchParams(params);
    localStorage.removeItem("searchParams");
  }
}

function loadAllDestinations() {
  // Extended destinations data
  allDestinations = [
    {
      id: 1,
      name: "Bali, Indonesia",
      description:
        "Tropical paradise with stunning beaches, ancient temples, and vibrant culture. Experience the perfect blend of relaxation and adventure.",
      image: "images/bali-tropical.jpg",
      price: 899,
      rating: 4.8,
      country: "Indonesia",
      continent: "Asia",
      highlights: ["Beautiful beaches", "Ancient temples", "Rice terraces", "Vibrant nightlife"],
      bestTime: "April to October",
      duration: "7-14 days",
    },
    {
      id: 2,
      name: "Paris, France",
      description:
        "City of lights, home to iconic landmarks, world-class museums, and romantic charm. Discover art, culture, fine dining, and history.",
      image: "images/paris.jpg",
      price: 1299,
      rating: 4.9,
      country: "France",
      continent: "Europe",
      highlights: ["Eiffel Tower", "Louvre Museum", "Notre-Dame", "Champs-Élysées"],
      bestTime: "April to June, September to October",
      duration: "5-10 days",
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
    },
    {
      id: 4,
      name: "New York City, USA",
      description: "The city that never sleeps with iconic skylines, Broadway shows, and diverse neighborhoods.",
      image: "images/ny3.jpg",
      price: 1199,
      rating: 4.6,
      country: "USA",
      continent: "North America",
      highlights: ["Statue of Liberty", "Central Park", "Broadway", "Times Square"],
      bestTime: "April to June, September to November",
      duration: "5-8 days",
    },
    {
      id: 5,
      name: "Rome, Italy",
      description: "Eternal city with ancient history, magnificent architecture, and incredible cuisine.",
      image: "images/rome2.jpg",
      price: 1099,
      rating: 4.8,
      country: "Italy",
      continent: "Europe",
      highlights: ["Colosseum", "Vatican City", "Trevi Fountain", "Roman Forum"],
      bestTime: "April to June, September to October",
      duration: "5-9 days",
    },
    {
      id: 6,
      name: "Sydney, Australia",
      description: "Harbor city featuring stunning beaches, world-famous opera house, vibrant harbor, and a relaxed, laid-back lifestyle.",
      image: "images/sydney2.jpeg",
      price: 1799,
      rating: 4.7,
      country: "Australia",
      continent: "Oceania",
      highlights: ["Opera House", "Harbor Bridge", "Bondi Beach", "Blue Mountains"],
      bestTime: "September to November, March to May",
      duration: "7-14 days",
    },
    {
      id: 7,
      name: "Moscow, Russia",
      description: "Historic capital with colorful cathedrals, grand palaces, and rich cultural heritage.",
      image: "images/moscow2.jpg",
      price: 1199,
      rating: 4.5,
      country: "Russia",
      continent: "Europe",
      highlights: ["Red Square", "Kremlin", "St. Basil's Cathedral", "Bolshoi Theatre"],
      bestTime: "May to September",
      duration: "5-8 days",
    },
    {
      id: 8,
      name: "Seoul, South Korea",
      description: "Vibrant city blending modern technology with ancient palaces and traditions.",
      image: "images/seoul.jpeg",
      price: 1099,
      rating: 4.7,
      country: "South Korea",
      continent: "Asia",
      highlights: ["Gyeongbokgung Palace", "Bukchon Hanok Village", "N Seoul Tower", "Myeongdong"],
      bestTime: "April to June, September to November",
      duration: "5-9 days",
    },
    {
      id: 9,
      name: "Cairo, Egypt",
      description: "Gateway to ancient wonders with timeless pyramids and bustling bazaars.",
      image: "images/cairo.jpeg",
      price: 899,
      rating: 4.6,
      country: "Egypt",
      continent: "Africa",
      highlights: ["Pyramids of Giza", "Sphinx", "Egyptian Museum", "Khan El-Khalili"],
      bestTime: "October to April",
      duration: "4-7 days",
    },
    {
      id: 10,
      name: "Toronto, Canada",
      description: "Modern Canadian city with diverse culture, iconic skyline and nearby natural wonders.",
      image: "images/toronto.jpeg",
      price: 1299,
      rating: 4.6,
      country: "Canada",
      continent: "North America",
      highlights: ["CN Tower", "Toronto Islands", "Royal Ontario Museum", "Niagara Falls"],
      bestTime: "May to September",
      duration: "4-8 days",
    },
    {
      id: 11,
      name: "Rio de Janeiro, Brazil",
      description: "Colorful city with samba rhythms, golden beaches and dramatic landscapes.",
      image: "images/rio.jpeg",
      price: 1399,
      rating: 4.7,
      country: "Brazil",
      continent: "South America",
      highlights: ["Christ the Redeemer", "Sugarloaf Mountain", "Copacabana Beach", "Sambadrome"],
      bestTime: "December to March",
      duration: "5-9 days",
    },
    {
      id: 12,
      name: "Berlin, Germany",
      description: "Dynamic city known for history, art, nightlife and cutting-edge culture.",
      image: "images/berlin.jpeg",
      price: 999,
      rating: 4.5,
      country: "Germany",
      continent: "Europe",
      highlights: ["Brandenburg Gate", "Berlin Wall", "Museum Island", "Alexanderplatz"],
      bestTime: "May to September",
      duration: "4-7 days",
    },
    {
      id: 13,
      name: "Singapore",
      description: "Futuristic city-state famous for gardens, skyscrapers and cultural diversity.",
      image: "images/singapore.jpeg",
      price: 1299,
      rating: 4.8,
      country: "Singapore",
      continent: "Asia",
      highlights: ["Marina Bay Sands", "Gardens by the Bay", "Sentosa Island", "Chinatown"],
      bestTime: "February to April, November to December",
      duration: "3-6 days",
    },
    {
      id: 14,
      name: "Venice, Italy",
      description: "Romantic floating city with canals, gondolas and historic piazzas.",
      image: "images/venice.jpeg",
      price: 1099,
      rating: 4.7,
      country: "Italy",
      continent: "Europe",
      highlights: ["Grand Canal", "St. Mark’s Basilica", "Rialto Bridge", "Doge’s Palace"],
      bestTime: "April to June, September to October",
      duration: "3-5 days",
    },
    {
      id: 15,
      name: "Los Angeles, USA",
      description: "Entertainment capital with sunny beaches, Hollywood glamour and vibrant culture.",
      image: "images/losangeles.jpeg",
      price: 1399,
      rating: 3.5,
      country: "USA",
      continent: "North America",
      highlights: ["Hollywood Sign", "Santa Monica Pier", "Universal Studios", "Venice Beach"],
      bestTime: "March to May, September to November",
      duration: "4-8 days",
    },
    {
      id: 16,
      name: "Hanoi, Vietnam",
      description: "Bustling capital with rich history, street food culture and scenic lakes.",
      image: "images/hanoi.jpeg",
      price: 799,
      rating: 3.5,
      country: "Vietnam",
      continent: "Asia",
      highlights: ["Hoan Kiem Lake", "Old Quarter", "Ho Chi Minh Mausoleum", "Temple of Literature"],
      bestTime: "October to April",
      duration: "3-6 days",
    },
    {
      id: 17,
      name: "Prague, Czech Republic",
      description: "Fairy-tale city with medieval streets, gothic churches and charming bridges.",
      image: "images/prague.jpeg",
      price: 999,
      rating: 4.7,
      country: "Czech Republic",
      continent: "Europe",
      highlights: ["Charles Bridge", "Prague Castle", "Old Town Square", "Astronomical Clock"],
      bestTime: "May to September",
      duration: "4-7 days",
    },
    {
      id: 18,
      name: "Buenos Aires, Argentina",
      description: "Passionate city with tango culture, grand boulevards and rich cuisine.",
      image: "images/buenosaires.jpeg",
      price: 1199,
      rating: 4.6,
      country: "Argentina",
      continent: "South America",
      highlights: ["La Boca", "Recoleta Cemetery", "Teatro Colón", "Plaza de Mayo"],
      bestTime: "March to May, September to November",
      duration: "5-8 days",
    },
    {
      id: 19,
      name: "Lisbon, Portugal",
      description: "Coastal city with colorful streets, tram rides and historic castles.",
      image: "images/lisbon.jpeg",
      price: 2099,
      rating: 4.5,
      country: "Portugal",
      continent: "Europe",
      highlights: ["Belem Tower", "Alfama", "Jerónimos Monastery", "Tram 28"],
      bestTime: "March to May, September to October",
      duration: "3-6 days",
    },
    {
      id: 20,
      name: "Auckland, New Zealand",
      description: "Harbour city with volcanic landscapes, Maori culture and adventure sports.",
      image: "images/auckland.jpeg",
      price: 2499,
      rating: 4.2,
      country: "New Zealand",
      continent: "Oceania",
      highlights: ["Sky Tower", "Waiheke Island", "Auckland Harbour", "Rangitoto Island"],
      bestTime: "December to March",
      duration: "5-9 days",
    },
    {
      id: 21,
      name: "Barcelona, Spain",
      description: "Vibrant city famous for Gaudí’s architecture, Mediterranean beaches, and lively culture.",
      image: "images/barcelona.jpeg",
      price: 499,
      rating: 4.5,
      country: "Spain",
      continent: "Europe",
      highlights: ["Sagrada Família", "Park Güell", "La Rambla", "Gothic Quarter"],
      bestTime: "May to June, September to October",
      duration: "5-8 days",
    },
    {
      id: 22,
      name: "Cape Town, South Africa",
      description: "Coastal city with breathtaking landscapes, cultural diversity, and Table Mountain views.",
      image: "images/capetown.jpeg",
      price: 499,
      rating: 4.0,
      country: "South Africa",
      continent: "Africa",
      highlights: ["Table Mountain", "Cape Point", "Robben Island", "V&A Waterfront"],
      bestTime: "November to March",
      duration: "6-10 days",
    },
    {
      id: 23,
      name: "Marrakech, Morocco",
      description: "A city of vibrant souks, historic palaces, and desert adventures blending tradition and charm.",
      image: "images/marrakech.jpeg",
      price: 799,
      rating: 4.5,
      country: "Morocco",
      continent: "Africa",
      highlights: ["Jemaa el-Fnaa", "Bahia Palace", "Sahara Desert tours", "Medina markets"],
      bestTime: "March to May, September to November",
      duration: "4-7 days",
    },
    {
      id: 24,
      name: "Fiji Islands",
      description: "A tropical paradise offering pristine beaches, vibrant coral reefs, lush landscapes, and warm island hospitality.",
      image: "images/fiji.jpeg",
      price: 1899,
      rating: 4.8,
      country: "Fiji",
      continent: "Oceania",
      highlights: ["Coral Coast", "Mamanuca Islands", "Snorkeling", "Traditional villages"],
      bestTime: "May to October",
      duration: "7-12 days",
    },
  ];

  filteredDestinations = [...allDestinations];
  displayDestinations();
  updateResultsCount();
}

function initializeFilters() {
  const filters = ["continent-filter", "price-filter", "rating-filter", "sort-filter"];
  filters.forEach((filterId) => {
    const filter = document.getElementById(filterId);
    if (filter) {
      filter.addEventListener("change", applyFilters);
    }
  });
}

function initializeSearch() {
  const searchInput = document.getElementById("destinations-search-input");
  const searchButton = document.getElementById("destinations-search-btn");

  if (searchInput) {
    // Ye event har baar input ki value change hone par fire hoga
    searchInput.addEventListener("input", () => {
      applyFilters();
    });

    // Hum search button ke liye bhi event listener rakhenge, in case koi user click kare
    if (searchButton) {
      searchButton.addEventListener("click", () => {
        applyFilters();
      });
    }
  }
}

function initializeViewToggle() {
  const viewButtons = document.querySelectorAll(".view-btn");
  viewButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      viewButtons.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      currentView = this.dataset.view;
      displayDestinations();
    });
  });
}

function applySearchParams(params) {
  if (params.destination) {
    const searchTerm = params.destination.toLowerCase();
    filteredDestinations = allDestinations.filter(
      (dest) =>
        dest.name.toLowerCase().includes(searchTerm) ||
        dest.country.toLowerCase().includes(searchTerm) ||
        dest.continent.toLowerCase().includes(searchTerm),
    );
    displayDestinations();
    updateResultsCount();
  }
}

function applyFilters() {
  const searchTerm = document.getElementById("destinations-search-input").value.toLowerCase();
  const continent = document.getElementById("continent-filter").value;
  const priceRange = document.getElementById("price-filter").value;
  const rating = document.getElementById("rating-filter").value;
  const sort = document.getElementById("sort-filter").value;

  filteredDestinations = [...allDestinations];

  // Apply search filter first
  if (searchTerm) {
    filteredDestinations = filteredDestinations.filter(
      (dest) =>
        dest.name.toLowerCase().includes(searchTerm) ||
        dest.country.toLowerCase().includes(searchTerm) ||
        (dest.continent && dest.continent.toLowerCase().includes(searchTerm)) ||
        (dest.description && dest.description.toLowerCase().includes(searchTerm)),
    );
  }

  // Apply continent filter
  if (continent) {
    filteredDestinations = filteredDestinations.filter((dest) => dest.continent === continent);
  }

  // Apply price filter
  if (priceRange) {
    const [min, max] = priceRange.split("-").map((p) => p.replace("+", ""));
    filteredDestinations = filteredDestinations.filter((dest) => {
      if (max) {
        return dest.price >= Number.parseInt(min) && dest.price <= Number.parseInt(max);
      } else {
        return dest.price >= Number.parseInt(min);
      }
    });
  }

  // Apply rating filter
  if (rating) {
    filteredDestinations = filteredDestinations.filter((dest) => dest.rating >= Number.parseFloat(rating));
  }

  // Apply sorting
  if (sort) {
    switch (sort) {
      case "name":
        filteredDestinations.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "price-low":
        filteredDestinations.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filteredDestinations.sort((a, b) => b.price - a.price);
        break;
      case "rating":
      case "popularity":
        filteredDestinations.sort((a, b) => b.rating - a.rating);
        break;
    }
  }

  currentPage = 1;
  displayDestinations();
  updateResultsCount();
  generatePagination();
}

function displayDestinations() {
  const container = document.getElementById("destinations-container");
  if (!container) return;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const destinationsToShow = filteredDestinations.slice(startIndex, endIndex);

  if (destinationsToShow.length === 0) {
    container.innerHTML =
      '<div class="no-results"><h3>No destinations found</h3><p>Try adjusting your filters</p></div>';
    return;
  }

  container.className = `destinations-container ${currentView}-view`;
  container.innerHTML = "";

  destinationsToShow.forEach((destination) => {
    const card = createDestinationCard(destination, currentView);
    container.appendChild(card);
  });

  generatePagination();
}

function createDestinationCard(destination, view) {
  const card = document.createElement("div");
  card.className = `destination-card ${view}-card`;
  card.onclick = () => viewDestination(destination.id);

  if (view === "grid") {
    card.innerHTML = `
            <img src="${destination.image}" alt="${destination.name}" onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(destination.name)}'">
            <div class="destination-card-content">
                <h3>${destination.name}</h3>
                <p>${destination.description}</p>
                <div class="destination-highlights">
                    ${destination.highlights
                      .slice(0, 2)
                      .map((h) => `<span class="highlight">${h}</span>`)
                      .join("")}
                </div>
                <div class="destination-card-footer">
                    <span class="price">$${destination.price}</span>
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${destination.rating}</span>
                    </div>
                </div>
            </div>
        `;
  } else {
    card.innerHTML = `
            <img src="${destination.image}" alt="${destination.name}" onerror="this.src='https://via.placeholder.com/200x150?text=${encodeURIComponent(destination.name)}'">
            <div class="destination-card-content">
                <div class="destination-header">
                    <h3>${destination.name}</h3>
                    <div class="destination-meta">
                        <span class="price">$${destination.price}</span>
                        <div class="rating">
                            <i class="fas fa-star"></i>
                            <span>${destination.rating}</span>
                        </div>
                    </div>
                </div>
                <p>${destination.description}</p>
                <div class="destination-details">
                    <div class="detail">
                        <i class="fas fa-clock"></i>
                        <span>Best time: ${destination.bestTime}</span>
                    </div>
                    <div class="detail">
                        <i class="fas fa-calendar"></i>
                        <span>Duration: ${destination.duration}</span>
                    </div>
                </div>
                <div class="destination-highlights">
                    ${destination.highlights.map((h) => `<span class="highlight">${h}</span>`).join("")}
                </div>
            </div>
        `;
  }

  return card;
}

function updateResultsCount() {
  const countElement = document.getElementById("results-count");
  if (countElement) {
    const count = filteredDestinations.length;
    countElement.textContent = `${count} destination${count !== 1 ? "s" : ""} found`;
  }
}

function generatePagination() {
  const paginationContainer = document.getElementById("pagination");
  if (!paginationContainer) return;

  const totalPages = Math.ceil(filteredDestinations.length / itemsPerPage);

  if (totalPages <= 1) {
    paginationContainer.innerHTML = "";
    return;
  }

  let paginationHTML = "";

  // Previous button
  if (currentPage > 1) {
    paginationHTML += `<button class="page-btn" onclick="changePage(${currentPage - 1})">Previous</button>`;
  }

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === currentPage) {
      paginationHTML += `<button class="page-btn active">${i}</button>`;
    } else {
      paginationHTML += `<button class="page-btn" onclick="changePage(${i})">${i}</button>`;
    }
  }

  // Next button
  if (currentPage < totalPages) {
    paginationHTML += `<button class="page-btn" onclick="changePage(${currentPage + 1})">Next</button>`;
  }

  paginationContainer.innerHTML = paginationHTML;
}

function changePage(page) {
  currentPage = page;
  displayDestinations();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function viewDestination(id) {
  window.location.href = `destination-detail.html?id=${id}`;
}