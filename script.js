// -----------------------------
// Star Rating
// -----------------------------
let selectedRating = 0;
const stars = document.querySelectorAll('#star-rating .star');

stars.forEach(star => {
    // Click to select rating
    star.addEventListener('click', () => {
        selectedRating = parseInt(star.dataset.value);
        updateStars();
    });

    // Hover effect
    star.addEventListener('mouseover', () => {
        fillStars(parseInt(star.dataset.value));
    });

    star.addEventListener('mouseout', () => {
        fillStars(selectedRating);
    });
});

function updateStars() {
    fillStars(selectedRating);
}

function fillStars(value) {
    stars.forEach(star => {
        star.classList.remove('filled');
        if (parseInt(star.dataset.value) <= value) {
            star.classList.add('filled');
        }
    });
}

// -----------------------------
// Review Submission
// -----------------------------
const submitReviewBtn = document.getElementById('submit-review');
const reviewText = document.getElementById('review-text');
const reviewsList = document.getElementById('reviews');

submitReviewBtn.addEventListener('click', () => {
    const text = reviewText.value.trim();
    if (text && selectedRating > 0) {
        const review = {
            text: text,
            rating: selectedRating
        };

        addReviewToList(review);
        saveReview(review);

        // Reset input and stars
        reviewText.value = '';
        selectedRating = 0;
        updateStars();
    } else {
        alert("Please write a review and select a star rating!");
    }
});

// -----------------------------
// Display Reviews
// -----------------------------
function addReviewToList(review) {
    const li = document.createElement('li');
    li.innerHTML = `<strong>Rating: ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</strong><br>${review.text}`;
    reviewsList.appendChild(li);
}

// -----------------------------
// LocalStorage Persistence
// -----------------------------
const storedReviews = JSON.parse(localStorage.getItem('reviews')) || [];
storedReviews.forEach(addReviewToList);

function saveReview(review) {
    storedReviews.push(review);
    localStorage.setItem('reviews', JSON.stringify(storedReviews));
}
