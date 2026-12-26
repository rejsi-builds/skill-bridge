// Reviews: what students wrote about MY courses on the Learn page.

function renderReviews() {

    let html = "";
    let total = 0;
    let count = 0;

    for (const course of getMyCourses()) {
        for (const enrollment of getStudentsOf(course.id)) {

            const review = enrollment.review;
            if (!review) {
                continue;
            }

            total += review.rating;
            count++;

            html += `
                <div class="col-md-4">
                    <div class="review-card">
                        <h5 class="stars">${"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}</h5>
                        <h6>${cleanText(enrollment.name)}</h6>
                        <p class="small mb-1">${course.title}</p>
                        <p class="small text-muted mb-0">${cleanText(review.comment)}</p>
                    </div>
                </div>
            `;
        }
    }

    if (count === 0) {
        html = `<div class="col-12"><p class="text-muted mb-0">No reviews yet.</p></div>`;
    }

    document.getElementById("reviewList").innerHTML = html;
    document.getElementById("averageRating").textContent = count === 0 ? "–" : (total / count).toFixed(1) + " / 5";
}
