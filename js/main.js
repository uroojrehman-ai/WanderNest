// Global variables
let destinations = []
const tours = []
const accommodations = []
const transport = []

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

function initializeApp() {
  // Load data
  loadDestinations()

  // Initialize navigation
  initializeNavigation()

  // Initialize search functionality
  initializeSearch()

  // Set default dates
  setDefaultDates()
}

// Navigation functionality
function initializeNavigation() {
  const navToggle = document.getElementById("nav-toggle")
  const navMenu = document.getElementById("nav-menu")

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active")
    })
  }

  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active")
    })
  })
}

// Search functionality
function initializeSearch() {
  const globalSearch = document.getElementById("global-search")
  if (globalSearch) {
    globalSearch.addEventListener("input", (e) => {
      handleGlobalSearch(e.target.value)
    })
  }
}

function handleGlobalSearch(query) {
  if (query.length < 2) return

  // Simple search implementation
  console.log("Searching for:", query)
  // In a real application, this would filter results and show suggestions
}

function performSearch() {
  const destination = document.getElementById("destination-search").value
  const departureDate = document.getElementById("departure-date").value
  const returnDate = document.getElementById("return-date").value
  const travelers = document.getElementById("travelers").value

  if (!destination) {
    alert("Please enter a destination")
    return
  }

  // Store search parameters
  const searchParams = {
    destination,
    departureDate,
    returnDate,
    travelers,
  }

  localStorage.setItem("searchParams", JSON.stringify(searchParams))

  // Redirect to destinations page with search results
  window.location.href = "destinations.html"
}

function setDefaultDates() {
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const nextWeek = new Date(today)
  nextWeek.setDate(nextWeek.getDate() + 7)

  const departureInput = document.getElementById("departure-date")
  const returnInput = document.getElementById("return-date")

  if (departureInput) {
    departureInput.value = tomorrow.toISOString().split("T")[0]
  }

  if (returnInput) {
    returnInput.value = nextWeek.toISOString().split("T")[0]
  }
}

// Load and display destinations
function loadDestinations() {
  // Sample destinations data
  destinations = [
    {
      id: 1,
      name: "Bali, Indonesia",
      description: "Tropical paradise with stunning beaches, ancient temples, and vibrant culture",
      image: "images/bali-tropical.jpg",
      price: 899,
      rating: 4.8,
      country: "Indonesia",
      continent: "Asia",
    },
    {
      id: 2,
      name: "Paris, France",
      description: "City of lights with iconic landmarks, world-class museums, and romantic atmosphere",
      image: "images/paris.jpg",
      price: 1299,
      rating: 4.9,
      country: "France",
      continent: "Europe",
    },
    {
      id: 3,
      name: "Tokyo, Japan",
      description: "Modern metropolis blending traditional culture with cutting-edge technology",
      image: "images/tokyo.jpg",
      price: 1599,
      rating: 4.7,
      country: "Japan",
      continent: "Asia",
    },
  ]

  displayFeaturedDestinations()
}

function displayFeaturedDestinations() {
  const container = document.getElementById("featured-destinations")
  if (!container) return

  container.innerHTML = ""

  destinations.slice(0, 3).forEach((destination) => {
    const card = createDestinationCard(destination)
    container.appendChild(card)
  })
}

function createDestinationCard(destination) {
  const card = document.createElement("div")
  card.className = "destination-card"
  card.onclick = () => viewDestination(destination.id)

  card.innerHTML = `
        <img src="${destination.image}" alt="${destination.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
        <div class="destination-card-content">
            <h3>${destination.name}</h3>
            <p>${destination.description}</p>
            <div class="destination-card-footer">
                <span class="price">$${destination.price}</span>
                <div class="rating">
                    <i class="fas fa-star"></i>
                    <span>${destination.rating}</span>
                </div>
            </div>
        </div>
    `

  return card
}

function viewDestination(id) {
  window.location.href = `destination-detail.html?id=${id}`
}

// Utility functions
function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price)
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

// Export functions for use in other pages
window.TravelSmart = {
  destinations,
  tours,
  accommodations,
  transport,
  createDestinationCard,
  formatPrice,
  formatDate,
  viewDestination,
}


 