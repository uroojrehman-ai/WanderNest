// Transport page functionality
const transportData = {
  flights: {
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
  trains: {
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
  buses: {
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
  cars: {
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
  local: {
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
  cruises: {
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
}

document.addEventListener("DOMContentLoaded", () => {
  initializeTransportPage()
})

function initializeTransportPage() {
  // Add click handlers to category cards
  const categoryCards = document.querySelectorAll(".category-card")
  categoryCards.forEach((card) => {
    card.addEventListener("click", function () {
      // Remove active class from all cards
      categoryCards.forEach((c) => c.classList.remove("active"))
      // Add active class to clicked card
      this.classList.add("active")
    })
  })
}

function showTransportType(type) {
  const contentContainer = document.getElementById("transport-content")
  const data = transportData[type]

  if (!data) return

  contentContainer.innerHTML = `
        <div class="transport-type-header">
            <h2>${data.title}</h2>
            <p>${data.description}</p>
        </div>
        
        <div class="transport-options-grid">
            ${data.options
              .map(
                (option) => `
                <div class="transport-option-card">
                    <div class="option-header">
                        <h3>${option.name}</h3>
                        <span class="option-price">${option.price}</span>
                    </div>
                    <p>${option.description}</p>
                    <div class="option-features">
                        ${option.features
                          .map(
                            (feature) => `
                            <div class="feature-item">
                                <i class="fas fa-check"></i>
                                <span>${feature}</span>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                    <button class="book-transport-btn">
                        <i class="fas fa-ticket-alt"></i>
                        Book Now
                    </button>
                </div>
            `,
              )
              .join("")}
        </div>
        
        <div class="transport-tips">
            <h3>Travel Tips</h3>
            <div class="tips-grid">
                <div class="tip-card">
                    <i class="fas fa-clock"></i>
                    <h4>Book in Advance</h4>
                    <p>Save money and secure better options by booking your transportation early.</p>
                </div>
                <div class="tip-card">
                    <i class="fas fa-shield-alt"></i>
                    <h4>Travel Insurance</h4>
                    <p>Protect your journey with comprehensive travel insurance coverage.</p>
                </div>
                <div class="tip-card">
                    <i class="fas fa-mobile-alt"></i>
                    <h4>Mobile Tickets</h4>
                    <p>Use mobile tickets for convenience and faster check-in processes.</p>
                </div>
            </div>
        </div>
    `

  // Scroll to the transport details section
  document.getElementById("transport-details").scrollIntoView({
    behavior: "smooth",
  })
}
