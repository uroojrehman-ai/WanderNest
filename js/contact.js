// Contact form functionality
document.addEventListener("DOMContentLoaded", () => {
  initializeContactForm()
  initializeFAQ()
})

function initializeContactForm() {
  const contactForm = document.getElementById("contact-form")
  const successMessage = document.getElementById("contact-success-message")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Get form data
      const formData = new FormData(contactForm)
      const contactData = {
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        subject: formData.get("subject"),
        message: formData.get("message"),
        newsletter: formData.get("newsletter") === "on",
        timestamp: new Date().toISOString(),
      }

      // Store contact submission (in a real app, this would be sent to a server)
      const existingContacts = JSON.parse(localStorage.getItem("travelSmartContacts") || "[]")
      existingContacts.push(contactData)
      localStorage.setItem("travelSmartContacts", JSON.stringify(existingContacts))

      // Show success message
      successMessage.style.display = "flex"

      // Reset form
      contactForm.reset()

      // Hide success message after 5 seconds
      setTimeout(() => {
        successMessage.style.display = "none"
      }, 5000)

      // Scroll to success message
      successMessage.scrollIntoView({ behavior: "smooth", block: "center" })
    })
  }
}

function initializeFAQ() {
  const faqItems = document.querySelectorAll(".faq-item")

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question")
    const answer = item.querySelector(".faq-answer")
    const icon = question.querySelector("i")

    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("active")

      // Close all FAQ items
      faqItems.forEach((faqItem) => {
        faqItem.classList.remove("active")
        faqItem.querySelector(".faq-answer").style.maxHeight = "0"
        faqItem.querySelector(".faq-question i").style.transform = "rotate(0deg)"
      })

      // Open clicked item if it wasn't already open
      if (!isOpen) {
        item.classList.add("active")
        answer.style.maxHeight = answer.scrollHeight + "px"
        icon.style.transform = "rotate(180deg)"
      }
    })
  })
}

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})
