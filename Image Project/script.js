// Wait for the DOM to be fully loaded before executing JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Array of property objects with details and Unsplash image URLs
  const properties = [
    {
      id: 1,
      title: "Modern Beach Villa",
      price: "$1,250,000",
      priceValue: 1250000, // Numeric value for filtering
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 4,
      bathrooms: 3,
      sqft: 3200,
      type: "Featured",
      location: "Miami Beach",
      propertyType: "Villa",
    },
    {
      id: 2,
      title: "Downtown Luxury Loft",
      price: "$850,000",
      priceValue: 850000,
      image:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1800,
      type: "New",
      location: "New York",
      propertyType: "Apartment",
    },
    {
      id: 3,
      title: "Mountain Retreat",
      price: "$1,750,000",
      priceValue: 1750000,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 5,
      bathrooms: 4,
      sqft: 4500,
      type: "Luxury",
      location: "Aspen",
      propertyType: "House",
    },
    {
      id: 4,
      title: "Suburban Family Home",
      price: "$550,000",
      priceValue: 550000,
      image:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2200,
      type: "Popular",
      location: "Seattle",
      propertyType: "House",
    },
    {
      id: 5,
      title: "Urban Penthouse",
      price: "$2,500,000",
      priceValue: 2500000,
      image:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      bedrooms: 3,
      bathrooms: 3,
      sqft: 2800,
      type: "Luxury",
      location: "Chicago",
      propertyType: "Penthouse",
    },
    {
      id: 6,
      title: "Lakeside Cottage",
      price: "$675,000",
      priceValue: 675000,
      image:
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1500,
      type: "Featured",
      location: "Lake Tahoe",
      propertyType: "House",
    },
    {
      id: 7,
      title: "Modern City Condo",
      price: "$450,000",
      priceValue: 450000,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 1,
      bathrooms: 1,
      sqft: 900,
      type: "New",
      location: "San Francisco",
      propertyType: "Condo",
    },
    {
      id: 8,
      title: "Desert Oasis",
      price: "$1,100,000",
      priceValue: 1100000,
      image:
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      bedrooms: 4,
      bathrooms: 3,
      sqft: 3400,
      type: "Luxury",
      location: "Scottsdale",
      propertyType: "Villa",
    },
    {
      id: 9,
      title: "Historic Townhouse",
      price: "$950,000",
      priceValue: 950000,
      image:
        "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1165&q=80",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2100,
      type: "Popular",
      location: "Boston",
      propertyType: "House",
    },
    {
      id: 10,
      title: "Waterfront Estate",
      price: "$3,200,000",
      priceValue: 3200000,
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80",
      bedrooms: 6,
      bathrooms: 5,
      sqft: 5200,
      type: "Luxury",
      location: "Malibu",
      propertyType: "House",
    },
    {
      id: 11,
      title: "Ski Chalet",
      price: "$1,800,000",
      priceValue: 1800000,
      image:
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80",
      bedrooms: 4,
      bathrooms: 3,
      sqft: 3100,
      type: "Featured",
      location: "Vail",
      propertyType: "House",
    },
    {
      id: 12,
      title: "Modern Studio",
      price: "$325,000",
      priceValue: 325000,
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 1,
      bathrooms: 1,
      sqft: 700,
      type: "New",
      location: "Portland",
      propertyType: "Condo",
    },
  ];

  // Get DOM elements
  const container = document.getElementById("propertiesContainer");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const priceRange = document.getElementById("priceRange");
  const bedrooms = document.getElementById("bedrooms");
  const propertyType = document.getElementById("propertyType");
  const searchResults = document.getElementById("searchResults");

  /**
   * DISPLAY PROPERTIES FUNCTION
   * Renders property cards based on the provided array
   * @param {Array} propertiesToDisplay - Array of property objects to display
   */
  function displayProperties(propertiesToDisplay) {
    // Clear the container
    container.innerHTML = "";

    // Show message if no properties found
    if (propertiesToDisplay.length === 0) {
      container.innerHTML =
        '<p class="no-reviews">No properties found matching your criteria.</p>';
      return;
    }

    // Loop through each property and create a card
    propertiesToDisplay.forEach((property) => {
      // Create a new div element for the property card
      const card = document.createElement("div");
      card.className = "property-card";

      // Set the HTML content for the card using template literals
      card.innerHTML = `
        ${
          property.type
            ? `<div class="property-badge">${property.type}</div>`
            : ""
        }
        <img src="${property.image}" alt="${
        property.title
      }" class="property-image">
        <div class="property-details">
            <h3 class="property-title">${property.title}</h3>
            <p class="property-price">${property.price}</p>
            <p class="property-location"><i class="fas fa-map-marker-alt"></i> ${
              property.location
            }</p>
            <div class="property-features">
                <span class="feature"><i class="fas fa-bed"></i> ${
                  property.bedrooms
                } beds</span>
                <span class="feature"><i class="fas fa-bath"></i> ${
                  property.bathrooms
                } baths</span>
                <span class="feature"><i class="fas fa-ruler-combined"></i> ${
                  property.sqft
                } sqft</span>
            </div>
            <button class="view-btn">View Details</button>
        </div>
      `;

      // Add the completed card to the container
      container.appendChild(card);
    });

    // Add click event listeners to all view buttons
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        alert(
          "Property details would be shown here!\nIn Ave Realtors Website, this would open a modal or navigate to a details page."
        );
      });
    });
  }

  // Initial display of all properties
  displayProperties(properties);

  /**
   * SEARCH FUNCTIONALITY
   * Handles filtering properties based on search criteria
   */

  // Prevent form submission and perform search
  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    performSearch();
  });

  // Real-time search as user types
  searchInput.addEventListener("input", function () {
    performSearch();
  });

  // Update search when filters change
  priceRange.addEventListener("change", performSearch);
  bedrooms.addEventListener("change", performSearch);
  propertyType.addEventListener("change", performSearch);

  /**
   * PERFORM SEARCH FUNCTION
   * Filters properties based on all active search criteria
   * Combines text search with filter selections
   */
  function performSearch() {
    // Get current search values
    const searchTerm = searchInput.value.toLowerCase().trim();
    const maxPrice = priceRange.value ? parseInt(priceRange.value) : null;
    const minBedrooms = bedrooms.value ? parseInt(bedrooms.value) : null;
    const selectedPropertyType = propertyType.value;

    /**
     * Filter properties based on all criteria
     * Each property must pass all active filters
     */
    const filteredProperties = properties.filter((property) => {
      // TEXT SEARCH FILTER: Check if property matches search term
      // Searches in title, location, type, and propertyType
      const matchesSearch =
        searchTerm === "" ||
        property.title.toLowerCase().includes(searchTerm) ||
        property.location.toLowerCase().includes(searchTerm) ||
        property.type.toLowerCase().includes(searchTerm) ||
        property.propertyType.toLowerCase().includes(searchTerm);

      // PRICE FILTER: Check if property price is within selected range
      const matchesPrice = !maxPrice || property.priceValue <= maxPrice;

      // BEDROOMS FILTER: Check if property has at least selected bedrooms
      const matchesBedrooms = !minBedrooms || property.bedrooms >= minBedrooms;

      // PROPERTY TYPE FILTER: Check if property matches selected type
      const matchesPropertyType =
        !selectedPropertyType || property.propertyType === selectedPropertyType;

      // Return true only if property passes ALL active filters
      return (
        matchesSearch && matchesPrice && matchesBedrooms && matchesPropertyType
      );
    });

    // Display filtered results
    displayProperties(filteredProperties);

    // Update results counter
    searchResults.textContent = `Found ${filteredProperties.length} properties matching your criteria`;
  }

  /**
   * REVIEWS FUNCTIONALITY
   * Handles customer reviews with localStorage persistence
   */

  // Initialize reviews array from localStorage or empty array
  let reviews = JSON.parse(localStorage.getItem("propertyReviews")) || [];

  // Get DOM elements for reviews
  const reviewForm = document.getElementById("reviewForm");
  const reviewerName = document.getElementById("reviewerName");
  const reviewMessage = document.getElementById("reviewMessage");
  const reviewsContainer = document.getElementById("reviewsContainer");

  // Display existing reviews on page load
  displayReviews();

  // Handle review form submission
  reviewForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Create new review object
    const newReview = {
      name: reviewerName.value.trim(),
      message: reviewMessage.value.trim(),
      date: new Date().toISOString(),
    };

    // Add to beginning of reviews array (most recent first)
    reviews.unshift(newReview);

    // Save to localStorage for persistence
    localStorage.setItem("propertyReviews", JSON.stringify(reviews));

    // Reset form
    reviewForm.reset();

    // Update display
    displayReviews();

    // Show success message
    alert("Thank you for your review!");
  });

  /**
   * DISPLAY REVIEWS FUNCTION
   * Renders all reviews in the reviews container
   */
  function displayReviews() {
    // Clear the container
    reviewsContainer.innerHTML = "";

    // Show message if no reviews
    if (reviews.length === 0) {
      reviewsContainer.innerHTML =
        '<p class="no-reviews">No reviews yet. Be the first to leave a review!</p>';
      return;
    }

    // Loop through reviews and create review cards
    reviews.forEach((review) => {
      const reviewElement = document.createElement("div");
      reviewElement.className = "review-card";

      // Format date for display
      const reviewDate = new Date(review.date);
      const formattedDate = reviewDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      // Create review card HTML
      reviewElement.innerHTML = `
        <div class="review-header">
            <h4 class="reviewer-name">${review.name}</h4>
            <span class="review-date">${formattedDate}</span>
        </div>
        <p class="review-message">${review.message}</p>
      `;

      // Add review card to container
      reviewsContainer.appendChild(reviewElement);
    });
  }
});
