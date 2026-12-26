// Teach page: windows (modals) and drawing everything.
// The data comes from data.js. Each part of the page has its own file.

// Windows (modals)
function openModal(id) {
    bootstrap.Modal.getOrCreateInstance(document.getElementById(id)).show();
}

function closeModal(id) {
    bootstrap.Modal.getOrCreateInstance(document.getElementById(id)).hide();
}

function renderAll() {
    renderCourses();
    renderCourseContent();
    renderStudents();
    renderReviews();
    renderAssessments();
    renderWebinars();
}

renderAll();

// Another tab (the Learn page) changed the data: read it again and redraw
window.addEventListener("storage", (event) => {
    if (event.key === Store.key) {
        courses = Store.load().courses;
        renderAll();
    }
});
