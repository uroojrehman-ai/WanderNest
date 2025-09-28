let selectedMood = null;

const moods = {
  "Family": [
    { activity: "Zoo visit", coords: [25.276987, 55.296249] },
    { activity: "Picnic at park", coords: [25.2048, 55.2708] },
    { activity: "Amusement park", coords: [25.095, 55.161] },
    { activity: "Family dinner", coords: [25.118, 55.200] }
  ],
  "Romantic": [
    { activity: "Sunset view", coords: [20.7984, -156.3319] },
    { activity: "Candle light dinner", coords: [48.8566, 2.3522] },
    { activity: "Beach walk", coords: [-8.4095, 115.1889] },
    { activity: "Couple spa", coords: [13.7563, 100.5018] }
  ],
  "Cultural": [
    { activity: "Museum tour", coords: [51.5072, -0.1276] },
    { activity: "Local festival", coords: [35.6762, 139.6503] },
    { activity: "Temple visit", coords: [27.1751, 78.0421] },
    { activity: "Historical walk", coords: [41.9028, 12.4964] }
  ],
  "Relaxation": [
    { activity: "Beach day", coords: [-8.4095, 115.1889] },
    { activity: "Spa session", coords: [34.0522, -118.2437] },
    { activity: "Resort stay", coords: [25.276987, 55.296249] },
    { activity: "Yoga retreat", coords: [28.6139, 77.209] }
  ],
  "Adventure": [
    { activity: "Hiking", coords: [46.8182, 8.2275] },
    { activity: "Skydiving", coords: [40.7128, -74.006] },
    { activity: "River rafting", coords: [27.9881, 86.925] },
    { activity: "Mountain biking", coords: [37.7749, -122.4194] }
  ]
};

// Mood selection
document.querySelectorAll(".mood-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mood-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedMood = btn.dataset.mood;
  });
});

// Map setup
let map = L.map("map").setView([25.276987, 55.296249], 3);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap"
}).addTo(map);

let markers = [];

// Generate trip plan
document.getElementById("generateBtn").addEventListener("click", () => {
  const days = parseInt(document.getElementById("days").value) || 3;
  const budget = document.getElementById("budget").value || "Flexible";
  const dest = document.getElementById("destination").value;

  if (!selectedMood) {
    alert("Please select a mood first!");
    return;
  }

  const itineraryDiv = document.getElementById("itinerary");
  itineraryDiv.innerHTML = `<h3 class="mb-3 text-info">Your ${selectedMood} Trip Plan</h3>`;

  // Clear markers
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  for (let i = 1; i <= days; i++) {
    const pick = moods[selectedMood][Math.floor(Math.random() * moods[selectedMood].length)];
    itineraryDiv.innerHTML += `
      <div class="itinerary-card">
        <h5>Day ${i}</h5>
        <p><strong>Activity:</strong> ${pick.activity}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Destination Type:</strong> ${dest}</p>
      </div>
    `;

    // Add marker
    let marker = L.marker(pick.coords).addTo(map).bindPopup(`Day ${i}: ${pick.activity}`);
    markers.push(marker);
  }

  map.setView(markers[0].getLatLng(), 4);
});

// Save as PDF
document.getElementById("savePdfBtn").addEventListener("click", () => {
  const element = document.getElementById("itinerary");
  if (!element.innerText.trim()) {
    alert("Please generate a trip plan first!");
    return;
  }

  html2pdf().from(element).set({
    margin: 10,
    filename: "trip-plan.pdf",
    html2canvas: { scale: 2 },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
  }).save();
});


// Destination details data
const destinationInfo = {
  "Dubai": "Dubai is known for luxury shopping, ultramodern architecture and a lively nightlife scene. Explore the Burj Khalifa, Dubai Mall, and desert adventures.",
  "Paris": "Paris, the capital of France, is famed for its art, fashion, gastronomy and culture. Highlights include the Eiffel Tower, Louvre, and charming cafés.",
  "Bali": "Bali is Indonesia’s tropical paradise. Known for yoga, surfing, beaches, rice terraces, and temples like Uluwatu and Tanah Lot."
};

// Show destination modal
function showDetails(place) {
  document.getElementById("destinationTitle").innerText = place;
  document.getElementById("destinationDetails").innerText = destinationInfo[place];
  new bootstrap.Modal(document.getElementById("destinationModal")).show();
}

let dayCounter = 1;

// Add to Planner
function addToPlanner(place) {
  const list = document.getElementById("tripList");

  const col = document.createElement("div");
  col.className = "col-md-4";
  col.innerHTML = `
    <div class="planner-card">
      <img src="images/${place.toLowerCase()}.jpg" alt="${place}">
      <div class="card-body">
        <h5 class="fw-bold">${place} <span class="badge bg-theme ms-2">Day ${dayCounter}</span></h5>
        <p class="small text-muted">${destinationInfo[place]}</p>
        <button class="btn btn-sm btn-danger" onclick="removeTrip(this)">Remove</button>
      </div>
    </div>
  `;
  list.appendChild(col);
  dayCounter++;
}

// Remove Trip
function removeTrip(button) {
  button.closest(".col-md-4").remove();
}

