// Mobile Navigation Toggle
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active")
  })

  // Close menu when link is clicked
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active")
    })
  })
}

// Order Form Validation
const orderForm = document.getElementById("orderForm")
if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form values
    const fullName = document.getElementById("fullName").value.trim()
    const email = document.getElementById("email").value.trim()
    const phone = document.getElementById("phone").value.trim()
    const company = document.getElementById("company").value.trim()
    const bottleSize = document.getElementById("bottleSize").value
    const bottleColor = document.getElementById("bottleColor").value
    const capType = document.getElementById("capType").value
    const material = document.getElementById("material").value
    const quantity = document.getElementById("quantity").value
    const timeline = document.getElementById("timeline").value

    // Validation
    if (!fullName) {
      alert("Please enter your full name")
      return
    }

    if (!isValidEmail(email)) {
      alert("Please enter a valid email address")
      return
    }

    if (!isValidPhone(phone)) {
      alert("Please enter a valid phone number")
      return
    }

    if (!company) {
      alert("Please enter your company name")
      return
    }

    if (!bottleSize || !bottleColor || !capType || !material || !quantity || !timeline) {
      alert("Please complete all required fields")
      return
    }

    if (quantity < 100) {
      alert("Minimum order is 100 units")
      return
    }

    // Form is valid - show success message
    displaySuccessMessage()
    orderForm.reset()
  })
}

// Contact Form Validation
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("contactName").value.trim()
    const email = document.getElementById("contactEmail").value.trim()
    const subject = document.getElementById("subject").value.trim()
    const message = document.getElementById("message").value.trim()

    if (!name) {
      alert("Please enter your name")
      return
    }

    if (!isValidEmail(email)) {
      alert("Please enter a valid email address")
      return
    }

    if (!subject) {
      alert("Please enter a subject")
      return
    }

    if (!message) {
      alert("Please enter a message")
      return
    }

    // Form is valid - show success message
    displayContactSuccessMessage()
    contactForm.reset()
  })
}

// Email Validation Helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Phone Validation Helper
function isValidPhone(phone) {
  const phoneRegex = /^[\d\s\-+$$$$]{10,}$/
  return phoneRegex.test(phone)
}

// Display Success Message
function displaySuccessMessage() {
  const successMessage = document.getElementById("successMessage")
  if (successMessage) {
    successMessage.style.display = "block"
    setTimeout(() => {
      successMessage.style.display = "none"
    }, 5000)
  }
}

// Display Contact Success Message
function displayContactSuccessMessage() {
  const successMessage = document.getElementById("contactSuccessMessage")
  if (successMessage) {
    successMessage.style.display = "block"
    setTimeout(() => {
      successMessage.style.display = "none"
    }, 5000)
  }
}

// Update active nav link based on current page
document.addEventListener("DOMContentLoaded", () => {
  const currentLocation = location.pathname.split("/").pop() || "index.html"
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href")
    if (href === currentLocation || (href === "index.html" && currentLocation === "")) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })

  let deferredPrompt
  let installPromptDismissed = false

  // Detect if app can be installed
  window.addEventListener("beforeinstallprompt", (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault()
    // Stash the event for later use
    deferredPrompt = e

    // Check if user dismissed recently
    const dismissed = localStorage.getItem("h2oneInstallDismissed")
    if (dismissed && Date.now() - Number.parseInt(dismissed) < 7 * 24 * 60 * 60 * 1000) {
      installPromptDismissed = true
      return
    }

    // Show install prompt after a short delay for better UX
    setTimeout(() => {
      showInstallPrompt()
    }, 2000)
  })

  function showInstallPrompt() {
    // Check if banner already exists
    if (document.getElementById("pwaInstallBanner")) {
      return
    }

    const banner = document.createElement("div")
    banner.id = "pwaInstallBanner"
    banner.className = "pwa-install-banner"

    // Get app name and description from manifest
    const appName = "H2One"
    const appDesc = "Premium Water Bottle Manufacturing"

    banner.innerHTML = `
      <div class="pwa-install-overlay"></div>
      <div class="pwa-install-card">
        <div class="pwa-install-header">
          <button class="pwa-install-close" aria-label="Close install prompt">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="pwa-install-content">
          <div class="pwa-install-icon">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <rect width="56" height="56" rx="12" fill="#0052a3"/>
              <path d="M28 14L36 22V42H20V22Z" fill="white"/>
            </svg>
          </div>
          <div class="pwa-install-text">
            <h3>Install ${appName}</h3>
            <p>${appDesc}</p>
          </div>
        </div>
        <div class="pwa-install-buttons">
          <button class="pwa-install-yes">Install</button>
          <button class="pwa-install-no">Cancel</button>
        </div>
      </div>
    `

    // Inject styles
    const style = document.createElement("style")
    style.id = "pwaInstallStyles"
    style.textContent = `
      .pwa-install-banner {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        animation: pwaFadeIn 0.3s ease;
      }

      @keyframes pwaFadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      @keyframes pwaSlideUp {
        from {
          transform: translateY(20px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      .pwa-install-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(2px);
      }

      .pwa-install-card {
        position: relative;
        z-index: 1;
        background: white;
        border-radius: 20px;
        padding: 24px;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: pwaSlideUp 0.3s ease;
      }

      .pwa-install-header {
        display: flex;
        justify-content: flex-end;
        margin-bottom: 8px;
      }

      .pwa-install-close {
        background: none;
        border: none;
        cursor: pointer;
        color: #475569;
        padding: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        transition: all 0.2s ease;
      }

      .pwa-install-close:hover {
        background-color: #f1f5f9;
        color: #0f172a;
      }

      .pwa-install-content {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 24px;
      }

      .pwa-install-icon {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .pwa-install-icon svg {
        display: block;
      }

      .pwa-install-text {
        flex: 1;
      }

      .pwa-install-text h3 {
        font-size: 18px;
        font-weight: 600;
        margin: 0 0 4px 0;
        color: #0f172a;
        line-height: 1.3;
      }

      .pwa-install-text p {
        font-size: 14px;
        color: #475569;
        margin: 0;
        line-height: 1.4;
      }

      .pwa-install-buttons {
        display: flex;
        gap: 12px;
        flex-direction: column;
      }

      .pwa-install-yes,
      .pwa-install-no {
        padding: 12px 16px;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-align: center;
      }

      .pwa-install-yes {
        background-color: #0052a3;
        color: white;
      }

      .pwa-install-yes:hover {
        background-color: #003d7a;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 82, 163, 0.3);
      }

      .pwa-install-yes:active {
        transform: translateY(0);
      }

      .pwa-install-no {
        background-color: #f1f5f9;
        color: #0f172a;
      }

      .pwa-install-no:hover {
        background-color: #e2e8f0;
      }

      .pwa-install-no:active {
        transform: translateY(0);
      }

      @media (max-width: 480px) {
        .pwa-install-card {
          width: 95%;
          padding: 20px;
          border-radius: 16px;
        }

        .pwa-install-buttons {
          gap: 10px;
        }

        .pwa-install-yes,
        .pwa-install-no {
          padding: 14px 12px;
          font-size: 15px;
        }
      }
    `

    document.head.appendChild(style)
    document.body.appendChild(banner)

    // Handle install button click
    document.querySelector(".pwa-install-yes").addEventListener("click", async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt()
        const { outcome } = await deferredPrompt.userChoice
        console.log("[v0] User PWA install response:", outcome)

        // Clean up
        deferredPrompt = null
        banner.remove()
        if (style) style.remove()

        // Save dismissal
        localStorage.setItem("h2oneInstallDismissed", Date.now())
      }
    })

    // Handle cancel/close button
    const closeButton = document.querySelector(".pwa-install-close")
    const cancelButton = document.querySelector(".pwa-install-no")

    const closeBanner = () => {
      banner.remove()
      if (style) style.remove()
      localStorage.setItem("h2oneInstallDismissed", Date.now())
    }

    if (closeButton) {
      closeButton.addEventListener("click", closeBanner)
    }

    if (cancelButton) {
      cancelButton.addEventListener("click", closeBanner)
    }

    // Close on overlay click
    document.querySelector(".pwa-install-overlay").addEventListener("click", closeBanner)
  }

  // Listen for successful app installation
  window.addEventListener("appinstalled", () => {
    console.log("[v0] H2One PWA installed successfully")
    deferredPrompt = null
  })
})

// Smooth scroll enhancement
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault()
    }
  })
})
