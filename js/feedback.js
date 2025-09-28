// Feedback and Reviews functionality
let allReviews = []
let filteredReviews = []
let displayedReviews = []
const reviewsPerLoad = 6
let currentRating = 0

document.addEventListener("DOMContentLoaded", () => {
  initializeFeedbackPage()
})

function initializeFeedbackPage() {
  loadAllReviews()
  initializeStarRating()
  displayReviews()
}

function loadAllReviews() {
  // Sample reviews data
  allReviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      title: "Amazing Bali Experience!",
      text: "Travel Smart made our Bali trip absolutely perfect. The tour guide was knowledgeable, the accommodations were beautiful, and every detail was taken care of. We visited stunning temples, enjoyed incredible food, and had the most relaxing beach time. Highly recommend!",
      serviceType: "tours",
      date: "2024-01-15",
      helpful: 24,
      verified: true,
    },
    {
      id: 2,
      name: "Michael Chen",
      rating: 4,
      title: "Great Paris Tour",
      text: "The Paris cultural tour exceeded our expectations. Our guide was fantastic and showed us hidden gems we never would have found on our own. The only minor issue was the hotel location, but overall a wonderful experience.",
      serviceType: "destinations",
      date: "2024-01-10",
      helpful: 18,
      verified: true,
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      rating: 5,
      title: "Perfect Honeymoon Planning",
      text: "Travel Smart planned our dream honeymoon to the Greek Islands. Everything was seamless from booking to the actual trip. The romantic dinner arrangements and sunset cruise were absolutely magical. Thank you for making our special trip unforgettable!",
      serviceType: "accommodations",
      date: "2024-01-08",
      helpful: 31,
      verified: true,
    },
    {
      id: 4,
      name: "David Thompson",
      rating: 4,
      title: "Excellent Customer Service",
      text: "Had to make some last-minute changes to our Tokyo trip due to weather. The Travel Smart team was incredibly helpful and accommodating. They rearranged our itinerary and found alternative activities. Great problem-solving skills!",
      serviceType: "overall",
      date: "2024-01-05",
      helpful: 15,
      verified: true,
    },
    {
      id: 5,
      name: "Lisa Wang",
      rating: 5,
      title: "Safari Adventure of a Lifetime",
      text: "The African safari tour was beyond our wildest dreams. We saw all the Big Five, stayed in amazing lodges, and learned so much about wildlife conservation. The guides were experts and made the experience educational and thrilling.",
      serviceType: "tours",
      date: "2024-01-03",
      helpful: 42,
      verified: true,
    },
    {
      id: 6,
      name: "Robert Martinez",
      rating: 3,
      title: "Good but Room for Improvement",
      text: "The NYC tour was good overall, but felt a bit rushed. Would have liked more time at each location. The Broadway show tickets were great though, and our guide was friendly. Maybe consider extending the tour duration.",
      serviceType: "tours",
      date: "2024-01-01",
      helpful: 8,
      verified: false,
    },
    {
      id: 7,
      name: "Jennifer Lee",
      rating: 5,
      title: "Stress-Free Travel Planning",
      text: "As someone who hates planning trips, Travel Smart was a godsend. They handled everything from flights to accommodations to activities. The Mediterranean cruise they recommended was perfect for our family. Will definitely use them again!",
      serviceType: "transport",
      date: "2023-12-28",
      helpful: 27,
      verified: true,
    },
    {
      id: 8,
      name: "Alex Kumar",
      rating: 4,
      title: "Great Value for Money",
      text: "The tour packages offer excellent value. Got to see so much more than if we had planned independently, and at a better price. The group sizes were perfect - not too big, not too small. Highly recommend for budget-conscious travelers.",
      serviceType: "overall",
      date: "2023-12-25",
      helpful: 19,
      verified: true,
    },
  ]

  filteredReviews = [...allReviews]
  displayedReviews = filteredReviews.slice(0, reviewsPerLoad)
}

function initializeStarRating() {
  const stars = document.querySelectorAll("#star-rating i")
  stars.forEach((star, index) => {
    star.addEventListener("click", function () {
      currentRating = Number.parseInt(this.dataset.rating)
      document.getElementById("rating-value").value = currentRating
      updateStarDisplay()
    })

    star.addEventListener("mouseover", function () {
      const hoverRating = Number.parseInt(this.dataset.rating)
      highlightStars(hoverRating)
    })
  })

  document.getElementById("star-rating").addEventListener("mouseleave", () => {
    updateStarDisplay()
  })
}

function highlightStars(rating) {
  const stars = document.querySelectorAll("#star-rating i")
  stars.forEach((star, index) => {
    if (index < rating) {
      star.className = "fas fa-star"
    } else {
      star.className = "far fa-star"
    }
  })
}

function updateStarDisplay() {
  highlightStars(currentRating)
}

function displayReviews() {
  const container = document.getElementById("reviews-container")
  if (!container) return

  if (displayedReviews.length === 0) {
    container.innerHTML = '<div class="no-results"><h3>No reviews found</h3><p>Try adjusting your filters</p></div>'
    return
  }

  container.innerHTML = ""

  displayedReviews.forEach((review) => {
    const reviewCard = createReviewCard(review)
    container.appendChild(reviewCard)
  })

  // Update load more button visibility
  const loadMoreBtn = document.querySelector(".load-more-btn")
  if (displayedReviews.length >= filteredReviews.length) {
    loadMoreBtn.style.display = "none"
  } else {
    loadMoreBtn.style.display = "block"
  }
}

function createReviewCard(review) {
  const card = document.createElement("div")
  card.className = "review-card"

  const starsHTML = "★".repeat(review.rating) + "☆".repeat(5 - review.rating)
  const serviceTypeLabel = {
    destinations: "Destinations",
    tours: "Tours",
    accommodations: "Accommodations",
    transport: "Transport",
    overall: "Overall Experience",
  }

  card.innerHTML = `
        <div class="review-header">
            <div class="reviewer-info">
                <div class="reviewer-avatar">
                    ${review.name.charAt(0)}
                </div>
                <div class="reviewer-details">
                    <h4>${review.name}</h4>
                    ${review.verified ? '<span class="verified-badge"><i class="fas fa-check-circle"></i> Verified</span>' : ""}
                    <div class="review-meta">
                        <span class="service-type">${serviceTypeLabel[review.serviceType]}</span>
                        <span class="review-date">${formatDate(review.date)}</span>
                    </div>
                </div>
            </div>
            <div class="review-rating">
                <div class="stars">${starsHTML}</div>
                <span class="rating-number">${review.rating}/5</span>
            </div>
        </div>
        
        <div class="review-content">
            <h3>${review.title}</h3>
            <p>${review.text}</p>
        </div>
        
        <div class="review-actions">
            <button class="helpful-btn" onclick="markHelpful(${review.id})">
                <i class="fas fa-thumbs-up"></i>
                Helpful (${review.helpful})
            </button>
            <button class="report-btn" onclick="reportReview(${review.id})">
                <i class="fas fa-flag"></i>
                Report
            </button>
        </div>
    `

  return card
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function sortReviews() {
  const sortBy = document.getElementById("review-sort").value

  switch (sortBy) {
    case "newest":
      filteredReviews.sort((a, b) => new Date(b.date) - new Date(a.date))
      break
    case "oldest":
      filteredReviews.sort((a, b) => new Date(a.date) - new Date(b.date))
      break
    case "highest":
      filteredReviews.sort((a, b) => b.rating - a.rating)
      break
    case "lowest":
      filteredReviews.sort((a, b) => a.rating - b.rating)
      break
    case "helpful":
      filteredReviews.sort((a, b) => b.helpful - a.helpful)
      break
  }

  displayedReviews = filteredReviews.slice(0, reviewsPerLoad)
  displayReviews()
}

function filterReviews() {
  const ratingFilter = document.getElementById("rating-filter").value
  const serviceFilter = document.getElementById("service-filter").value

  filteredReviews = allReviews.filter((review) => {
    const matchesRating = !ratingFilter || review.rating === Number.parseInt(ratingFilter)
    const matchesService = !serviceFilter || review.serviceType === serviceFilter
    return matchesRating && matchesService
  })

  displayedReviews = filteredReviews.slice(0, reviewsPerLoad)
  displayReviews()
}

function loadMoreReviews() {
  const currentLength = displayedReviews.length
  const nextBatch = filteredReviews.slice(currentLength, currentLength + reviewsPerLoad)
  displayedReviews = [...displayedReviews, ...nextBatch]
  displayReviews()
}

function openReviewModal() {
  document.getElementById("review-modal-overlay").style.display = "flex"
  document.body.style.overflow = "hidden"
}

function closeReviewModal() {
  document.getElementById("review-modal-overlay").style.display = "none"
  document.body.style.overflow = "auto"
  resetReviewForm()
}

function resetReviewForm() {
  document.getElementById("review-form").reset()
  currentRating = 0
  updateStarDisplay()
}

function submitReview(event) {
  event.preventDefault()

  const formData = {
    name: document.getElementById("reviewer-name").value,
    email: document.getElementById("reviewer-email").value,
    serviceType: document.getElementById("service-type").value,
    rating: currentRating,
    title: document.getElementById("review-title").value,
    text: document.getElementById("review-text").value,
    recommend: document.getElementById("recommend-checkbox").checked,
  }

  // Validate rating
  if (currentRating === 0) {
    alert("Please select a rating")
    return
  }

  // Simulate review submission
  const newReview = {
    id: allReviews.length + 1,
    name: formData.name,
    rating: formData.rating,
    title: formData.title,
    text: formData.text,
    serviceType: formData.serviceType,
    date: new Date().toISOString().split("T")[0],
    helpful: 0,
    verified: false,
  }

  allReviews.unshift(newReview)
  filteredReviews = [...allReviews]
  displayedReviews = filteredReviews.slice(0, reviewsPerLoad)

  displayReviews()
  closeReviewModal()

  // Show success message
  showSuccessMessage("Thank you for your review! It will be published after moderation.")
}

function markHelpful(reviewId) {
  const review = allReviews.find((r) => r.id === reviewId)
  if (review) {
    review.helpful++
    displayReviews()
  }
}

function reportReview(reviewId) {
  if (confirm("Are you sure you want to report this review?")) {
    alert("Review has been reported and will be reviewed by our team.")
  }
}

function showSuccessMessage(message) {
  const successDiv = document.createElement("div")
  successDiv.className = "success-message"
  successDiv.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <p>${message}</p>
        </div>
    `

  document.body.appendChild(successDiv)

  setTimeout(() => {
    successDiv.remove()
  }, 5000)
}
