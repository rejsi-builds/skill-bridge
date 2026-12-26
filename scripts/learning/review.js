// Review window: appears when a course is finished (optional)

let reviewCourseId = 0;
let reviewRating = 0;

const ratingWords = ["Tap a star to rate", "Poor", "Fair", "Good", "Very good", "Excellent"];

// rating is optional: the star that was clicked on the course card
function openReview(courseId, rating) {

    let course = getCourse(courseId);

    reviewCourseId = courseId;
    reviewRating = 0;
    document.getElementById("reviewComment").value = "";

    // Editing an old review
    if (course.review !== null) {
        reviewRating = course.review.rating;
        document.getElementById("reviewComment").value = course.review.comment;
    }

    if (rating !== undefined) {
        reviewRating = rating;
    }

    document.getElementById("reviewCourseTitle").textContent = course.title;
    document.getElementById("reviewError").classList.add("hidden");

    drawStars();
    openModal("reviewModal");
}

// Fill a box with 5 clickable stars, the first "rating" of them are filled
function addStars(box, rating, pick) {

    box.innerHTML = "";

    for (let i = 1; i <= 5; i++) {
        let star = document.createElement("button");
        star.className = "star";
        star.textContent = "★";
        star.setAttribute("aria-label", "Rate " + i + " of 5");

        if (i <= rating) {
            star.classList.add("on");
        }

        star.addEventListener("click", () => {
            pick(i);
        });

        box.append(star);
    }
}

// review stars
function drawStars() {

    addStars(document.getElementById("stars"), reviewRating, (value) => {
        reviewRating = value;
        document.getElementById("reviewError").classList.add("hidden");
        drawStars();
    });

    document.getElementById("ratingWord").textContent = ratingWords[reviewRating];
}

function sendReview() {

    if (reviewRating === 0) {
        document.getElementById("reviewError").classList.remove("hidden");
        return;
    }

    let course = getCourse(reviewCourseId);

    if (course !== null) {
        course.review = {
            rating: reviewRating,
            comment: document.getElementById("reviewComment").value.trim()
        };
        saveData();
        renderAll();
    }

    closeModal("reviewModal");
}
