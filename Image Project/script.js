// Wait for the DOM to be fully loaded before executing JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Array of property objects with details and Unsplash image URLs
  const properties = [
    {
      id: 1,
      title: "Modern Beach Villa",
      price: "$1,250,000",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 4,
      bathrooms: 3,
      sqft: 3200,
      type: "Featured",
    },
    {
      id: 2,
      title: "Downtown Luxury Loft",
      price: "$850,000",
      image:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwa90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1800,
      type: "New",
    },
    {
      id: 3,
      title: "Mountain Retreat",
      price: "$1,750,000",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 5,
      bathrooms: 4,
      sqft: 4500,
      type: "Luxury",
    },
    {
      id: 4,
      title: "Suburban Family Home",
      price: "$550,000",
      image:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2200,
      type: "Popular",
    },
    {id: 5,
      title: "Urban Studio Apartment",
      price: "$300,000",
      image: "Assets/country home.JPG",
      bedrooms: 1,
      bathrooms: 1,
      sqft: 800,
      type: "country home",
    },
    {id: 6,
      title: "Cozy Cottage",
      price: "$400,000",
      image: "Assets/island house.JPG",
      bedrooms: 2,
      bathrooms: 1,
      sqft: 1200,
      type: "island house",
    },
    {id: 7,
      title: "Luxury Penthouse",
      price: "$2,500,000",
      image: "Assets/the beach house.jpg",
      bedrooms: 4,
      bathrooms: 3,
      sqft: 3500,
      type: "the beach house",
    },
    {id: 8,
      title: "Charming Bungalow",
      price: "$450,000",
      image: "Assets/york house.JPG",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1500,
      type: "york house",
    },
    {id: 9,
      title: "Rustic Farmhouse",
      price: "$600,000",
      image: "Assets/berverly hills.jpg",
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2800,
      type: "berverly hills",
    }
  ];

  // Get reference to the container where we'll add property cards
  const container = document.getElementById("propertiesContainer");

  // Loop through each property and create a card
  properties.forEach((property) => {
    // Create a new div element for the property card
    const card = document.createElement("div");
    card.className = "property-card"; // Apply CSS class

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

  // Reviews functionality
  // Initialize reviews array from localStorage or empty array
  let reviews = JSON.parse(localStorage.getItem("propertyReviews")) || [];

  // DOM elements
  const reviewForm = document.getElementById("reviewForm");
  const reviewerName = document.getElementById("reviewerName");
  const reviewMessage = document.getElementById("reviewMessage");
  const reviewsContainer = document.getElementById("reviewsContainer");

  // Display existing reviews
  displayReviews();

  // Handle form submission
  reviewForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Create new review object
    const newReview = {
      name: reviewerName.value.trim(),
      message: reviewMessage.value.trim(),
      date: new Date().toISOString(),
    };

    // Add to reviews array
    reviews.unshift(newReview);

    // Save to localStorage
    localStorage.setItem("propertyReviews", JSON.stringify(reviews));

    // Reset form
    reviewForm.reset();

    // Update display
    displayReviews();

    // Show success message
    alert("Thank you for your review!");
  });

  // Display reviews function
  function displayReviews() {
    reviewsContainer.innerHTML = "";

    if (reviews.length === 0) {
      reviewsContainer.innerHTML =
        '<p class="no-reviews">No reviews yet. Be the first to leave a review!</p>';
      return;
    }

    reviews.forEach((review) => {
      const reviewElement = document.createElement("div");
      reviewElement.className = "review-card";

      // Format date
      const reviewDate = new Date(review.date);
      const formattedDate = reviewDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      reviewElement.innerHTML = `
                <div class="review-header">
                    <h4 class="reviewer-name">${review.name}</h4>
                    <span class="review-date">${formattedDate}</span>
                </div>
                <p class="review-message">${review.message}</p>
            `;

      reviewsContainer.appendChild(reviewElement);
    });
  }
});
