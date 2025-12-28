let movieReviewsContainer = document.getElementById("movieReviewsContainer");

// Heading
let heading = document.createElement("h1");
heading.textContent = "Movie Reviews";
heading.classList.add("mb-4");
movieReviewsContainer.appendChild(heading);

// Movie Title Label
let titleLabel = document.createElement("label");
titleLabel.textContent = "MOVIE TITLE";
titleLabel.classList.add("font-weight-bold");
movieReviewsContainer.appendChild(titleLabel);

// Movie Title Input
let titleInput = document.createElement("input");
titleInput.id = "titleInput";
titleInput.classList.add("form-control", "mb-3");
titleInput.placeholder = "Enter a movie title";
movieReviewsContainer.appendChild(titleInput);

// Review Label
let reviewLabel = document.createElement("label");
reviewLabel.textContent = "YOUR REVIEW";
reviewLabel.classList.add("font-weight-bold");
movieReviewsContainer.appendChild(reviewLabel);

// Review Textarea
let reviewTextarea = document.createElement("textarea");
reviewTextarea.id = "reviewTextarea";
reviewTextarea.classList.add("form-control", "mb-3");
reviewTextarea.placeholder = "Enter your review";
movieReviewsContainer.appendChild(reviewTextarea);

// Add Button
let addBtn = document.createElement("button");
addBtn.id = "addBtn";
addBtn.textContent = "Add";
addBtn.classList.add("btn", "btn-primary", "mb-4");
movieReviewsContainer.appendChild(addBtn);

// Reviews Container
let reviewsContainer = document.createElement("div");
reviewsContainer.id = "reviewsContainer";
movieReviewsContainer.appendChild(reviewsContainer);

// Button Click Logic
addBtn.onclick = function() {
    let titleValue = titleInput.value;
    let reviewValue = reviewTextarea.value;

    if (titleValue === "") {
        alert("Enter the movie title");
        return;
    }

    let reviewCard = document.createElement("div");
    reviewCard.classList.add("mb-3");

    let movieTitle = document.createElement("h5");
    movieTitle.textContent = titleValue;

    let movieReview = document.createElement("p");
    movieReview.textContent = reviewValue;

    reviewCard.appendChild(movieTitle);
    reviewCard.appendChild(movieReview);
    reviewsContainer.appendChild(reviewCard);

    titleInput.value = "";
    reviewTextarea.value = "";
};