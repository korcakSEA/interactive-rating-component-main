// to submit rating
const ratingBtn = document.getElementById('rating-btn');

// to hide and display
const thankyouContainer = document.querySelector('.thankyou');
const ratingCardWrapper = document.querySelector('.rating-card__wrapper');

// to display selected rating in thankyou container
const selectedRating = document.getElementById('selected-rating');



ratingCardWrapper.addEventListener("submit", (event) => {
  event.preventDefault();

  // :checked is a CSS pseudo-class that matches the selected radio input
  const selectedOption = document.querySelector('input[name="rating"]:checked');

  // we checks existence BEFORE accessing .value
  if (!selectedOption) {
    alert("Please choose a rating");
    return;
  }
  // we update the thankyou wrapper 
  selectedRating.textContent = selectedOption.value.trim();
  ratingCardWrapper.classList.add("hidden");
  thankyouContainer.classList.remove("hidden");
})