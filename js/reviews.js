// Reviews Management System
class ReviewsManager {
  constructor() {
    this.reviews = this.loadReviews()
    this.initializeReviewForm()
    this.initializeStarRating()
  }

  loadReviews() {
    const stored = localStorage.getItem("travelSmartReviews")
    return stored ? JSON.parse(stored) : {}
  }

  saveReviews() {
    localStorage.setItem("travelSmartReviews", JSON.stringify(this.reviews))
  }

  initializeReviewForm() {
    const reviewForm = document.getElementById("review-form")
    if (reviewForm) {
      reviewForm.addEventListener("submit", (e) => {
        e.preventDefault()
        this.submitReview()
      })
    }
  }

  initializeStarRating() {
    const stars = document.querySelectorAll(".star-rating .star")
    stars.forEach((star, index) => {
      star.addEventListener("click", () => {
        this.setRating(index + 1)
      })

      star.addEventListener("mouseover", () => {
        this.highlightStars(index + 1)
      })
    })

    const starContainer = document.querySelector(".star-rating")
    if (starContainer) {
      starContainer.addEventListener("mouseleave", () => {
        const currentRating = Number.parseInt(starContainer.dataset.rating) || 0
        this.highlightStars(currentRating)
      })
    }
  }

  setRating(rating) {
    const starContainer = document.querySelector(".star-rating")
    if (starContainer) {
      starContainer.dataset.rating = rating
      this.highlightStars(rating)
    }
  }

  highlightStars(rating) {
    const stars = document.querySelectorAll(".star-rating .star")
    stars.forEach((star, index) => {
      if (index < rating) {
        star.classList.add("active")
      } else {
        star.classList.remove("active")
      }
    })
  }

  submitReview() {
    const form = document.getElementById("review-form")
    const formData = new FormData(form)
    const urlParams = new URLSearchParams(window.location.search)
    const itemId = urlParams.get("id")
    const itemType = this.getItemType()

    if (!itemId || !itemType) {
      alert("Unable to submit review. Please try again.")
      return
    }

    const rating = document.querySelector(".star-rating").dataset.rating
    if (!rating) {
      alert("Please select a rating.")
      return
    }

    const review = {
      id: Date.now(),
      itemId: itemId,
      itemType: itemType,
      name: formData.get("name"),
      email: formData.get("email"),
      rating: Number.parseInt(rating),
      title: formData.get("title"),
      comment: formData.get("comment"),
      date: new Date().toISOString(),
      helpful: 0,
    }

    // Store review
    const key = `${itemType}_${itemId}`
    if (!this.reviews[key]) {
      this.reviews[key] = []
    }
    this.reviews[key].push(review)
    this.saveReviews()

    // Show success message
    this.showSuccessMessage("Review submitted successfully!")

    // Reset form
    form.reset()
    this.setRating(0)

    // Refresh reviews display
    this.displayReviews(itemId, itemType)
  }

  getItemType() {
    const path = window.location.pathname
    if (path.includes("destination-detail")) return "destination"
    if (path.includes("tour-detail")) return "tour"
    if (path.includes("accommodation-detail")) return "accommodation"
    return null
  }

  displayReviews(itemId, itemType) {
    const reviewsContainer = document.getElementById("reviews-list")
    if (!reviewsContainer) return

    const key = `${itemType}_${itemId}`
    const itemReviews = this.reviews[key] || []

    if (itemReviews.length === 0) {
      reviewsContainer.innerHTML = `
                <div class="no-reviews">
                    <i class="fas fa-comment-slash"></i>
                    <h3>No Reviews Yet</h3>
                    <p>Be the first to share your experience!</p>
                </div>
            `
      return
    }

    // Sort reviews by date (newest first)
    itemReviews.sort((a, b) => new Date(b.date) - new Date(a.date))

    // Calculate average rating
    const avgRating = itemReviews.reduce((sum, review) => sum + review.rating, 0) / itemReviews.length

    // Update summary
    this.updateReviewsSummary(itemReviews.length, avgRating)

    // Display reviews
    reviewsContainer.innerHTML = itemReviews
      .map(
        (review) => `
            <div class="review-item">
                <div class="review-header">
                    <div class="reviewer-info">
                        <div class="reviewer-avatar">
                            <i class="fas fa-user"></i>
                        </div>
                        <div class="reviewer-details">
                            <h4>${this.escapeHtml(review.name)}</h4>
                            <div class="review-rating">
                                ${this.generateStars(review.rating)}
                            </div>
                            <span class="review-date">${this.formatDate(review.date)}</span>
                        </div>
                    </div>
                    <div class="review-actions">
                        <button class="helpful-btn" onclick="reviewsManager.markHelpful(${review.id})">
                            <i class="fas fa-thumbs-up"></i>
                            Helpful (${review.helpful})
                        </button>
                    </div>
                </div>
                <div class="review-content">
                    <h5>${this.escapeHtml(review.title)}</h5>
                    <p>${this.escapeHtml(review.comment)}</p>
                </div>
            </div>
        `,
      )
      .join("")
  }

  updateReviewsSummary(count, avgRating) {
    const summaryElement = document.getElementById("reviews-summary")
    if (summaryElement) {
      summaryElement.innerHTML = `
                <div class="reviews-stats">
                    <div class="average-rating">
                        <span class="rating-number">${avgRating.toFixed(1)}</span>
                        <div class="rating-stars">
                            ${this.generateStars(Math.round(avgRating))}
                        </div>
                        <span class="reviews-count">${count} review${count !== 1 ? "s" : ""}</span>
                    </div>
                </div>
            `
    }
  }

  generateStars(rating) {
    let stars = ""
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars += '<i class="fas fa-star"></i>'
      } else {
        stars += '<i class="far fa-star"></i>'
      }
    }
    return stars
  }

  markHelpful(reviewId) {
    // Find and update the review
    for (const key in this.reviews) {
      const reviewIndex = this.reviews[key].findIndex((r) => r.id === reviewId)
      if (reviewIndex !== -1) {
        this.reviews[key][reviewIndex].helpful++
        this.saveReviews()

        // Update the display
        const urlParams = new URLSearchParams(window.location.search)
        const itemId = urlParams.get("id")
        const itemType = this.getItemType()
        this.displayReviews(itemId, itemType)
        break
      }
    }
  }

  showSuccessMessage(message) {
    const successDiv = document.getElementById("success-message")
    if (successDiv) {
      successDiv.textContent = message
      successDiv.classList.add("show")
      setTimeout(() => {
        successDiv.classList.remove("show")
      }, 3000)
    }
  }

  escapeHtml(text) {
    const div = document.createElement("div")
    div.textContent = text
    return div.innerHTML
  }

  formatDate(dateString) {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }
}

// Initialize reviews manager when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.reviewsManager = new ReviewsManager()

  // Load reviews for current item
  const urlParams = new URLSearchParams(window.location.search)
  const itemId = urlParams.get("id")
  const itemType = window.reviewsManager.getItemType()

  if (itemId && itemType) {
    window.reviewsManager.displayReviews(itemId, itemType)
  }
})
