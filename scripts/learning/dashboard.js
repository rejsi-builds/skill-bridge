// My Learning Journey page: tabs, welcome, progress, courses, take course.

function openModal(id) {
    document.getElementById(id).classList.add("open");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("open");
}

function showTab(name) {
    closeCourse();

    let tabs = ["courses", "schedule", "tasks"];

    tabs.forEach((tab) => {
        let page = document.getElementById(tab + "Tab");
        let button = document.getElementById(tab + "Button");

        if (tab === name) {
            page.classList.remove("hidden");
            button.classList.add("active");
        } else {
            page.classList.add("hidden");
            button.classList.remove("active");
        }
    });
}


// Welcome message and overall progress

function renderWelcome() {

    let taken = getTakenCourses().length;

    // Courses still in progress (completed ones are not counted)
    let active = getTakenCourses().filter((course) => !isCompleted(course)).length;

    let plural = "";
    if (active > 1) {
        plural = "s";
    }

    // The logged-in user's first name. A new user has not taken a course yet, so no "back".
    let firstName = currentUser.fullName.split(" ")[0];

    if (taken === 0) {
        document.getElementById("welcomeTitle").textContent = "Welcome, " + firstName + "!";
    } else {
        document.getElementById("welcomeTitle").textContent = "Welcome back, " + firstName + "!";
    }

    if (taken === 0) {
        document.getElementById("welcomeText").textContent =
            "You have not taken a course yet. Click \"Take Course\" to get started.";
    } else if (active === 0) {
        document.getElementById("welcomeText").textContent =
            "You have completed all your courses. Take a new one to keep learning.";
    } else {
        document.getElementById("welcomeText").textContent =
            "You are taking " + active + " course" + plural + ". Keep going, every lesson counts.";
    }
}

function renderOverallProgress() {

    let total = 0;
    let done = 0;

    getTakenCourses().forEach((course) => {
        let counts = countLessons(course);
        total += counts.total;
        done += counts.done;
    });

    let percent = 0;
    if (total > 0) {
        percent = Math.round(done / total * 100);
    }

    document.getElementById("overallPercent").textContent = percent + "%";
    document.getElementById("overallBar").style.width = percent + "%";
    document.getElementById("overallText").textContent = done + " of " + total + " lessons completed";
}


// My Courses + filter based on its status

function renderCourses() {

    let filter = document.getElementById("courseFilter").value;

    let courseList = document.getElementById("courseList");
    courseList.innerHTML = "";

    getTakenCourses().forEach((course) => {

        let completed = isCompleted(course);
        let progress = getProgress(course);

        if (filter === "completed" && !completed) {
            return;
        }
        if (filter === "inprogress" && completed) {
            return;
        }

        let icon = document.createElement("i");
        icon.className = "bi " + course.icon;

        let image = document.createElement("div");
        image.className = "course-image";
        image.append(icon);

        // Status badge and difficulty
        let badge = document.createElement("span");
        badge.className = "badge blue";
        badge.textContent = "In Progress";

        if (completed) {
            badge.className = "badge green";
            badge.textContent = "Completed";
        }

        let difficulty = document.createElement("small");
        difficulty.textContent = course.difficulty;

        let top = document.createElement("div");
        top.className = "course-top";
        top.append(badge);
        top.append(difficulty);

        // Title and lecturer
        let title = document.createElement("h3");
        title.textContent = course.title;

        let lecturer = document.createElement("p");
        lecturer.className = "lecturer";
        lecturer.textContent = "Lecturer: " + course.lecturer;

        // Progress bar
        let fill = document.createElement("div");
        fill.style.width = progress + "%";

        if (completed) {
            fill.className = "complete";
        }

        let bar = document.createElement("div");
        bar.className = "bar";
        bar.append(fill);

        let percentText = document.createElement("small");
        percentText.textContent = progress + "% complete";

        // The card: a click opens the course content
        let card = document.createElement("div");
        card.className = "course-card";
        card.append(image);
        card.append(top);
        card.append(title);
        card.append(lecturer);
        card.append(bar);
        card.append(percentText);

        // Completed courses can be rated at the bottom of the card
        if (completed) {
            let label = document.createElement("small");
            let rating = 0;
            label.textContent = "Rate this course";

            if (course.review !== null) {
                rating = course.review.rating;
                label.textContent = "Your rating";
            }

            let stars = document.createElement("div");
            stars.className = "stars";
            addStars(stars, rating, (value) => {
                openReview(course.id, value);
            });

            let footer = document.createElement("div");
            footer.className = "card-review";
            footer.append(label);
            footer.append(stars);
            footer.addEventListener("click", (event) => {
                event.stopPropagation();   // do not open the course too
            });

            card.append(footer);
        }

        card.addEventListener("click", () => {
            openCourse(course.id);
        });

        courseList.append(card);
    });

    if (courseList.children.length === 0) {
        let emptyText = document.createElement("p");
        emptyText.className = "empty";
        emptyText.textContent = "No courses here yet.";
        courseList.append(emptyText);
    }
}


// "Take a course" modal

function openTakeCourse() {
    renderAvailable();
    openModal("takeModal");
}

// Categories of the courses that can be taken. Returns the selected one.
function fillCategories() {

    let select = document.getElementById("categoryFilter");
    let selected = select.value || "All";
    let categories = ["All"];

    courses.forEach((course) => {
        if (!course.enrolled && !categories.includes(course.category)) {
            categories.push(course.category);
        }
    });

    // The last course of the selected category was just taken
    if (!categories.includes(selected)) {
        selected = "All";
    }

    select.innerHTML = "";

    categories.forEach((name) => {
        let option = document.createElement("option");
        option.value = name;
        option.textContent = name === "All" ? "All categories" : name;
        select.append(option);
    });

    select.value = selected;
    return selected;
}

function renderAvailable() {

    let availableList = document.getElementById("availableList");
    availableList.innerHTML = "";

    let category = fillCategories();

    courses.forEach((course) => {

        if (course.enrolled || (category !== "All" && course.category !== category)) {
            return;
        }

        let icon = document.createElement("i");
        icon.className = "available-icon bi " + course.icon;

        let title = document.createElement("strong");
        title.textContent = course.title;

        let description = document.createElement("p");
        description.textContent = course.description;

        let info = document.createElement("small");
        info.textContent = course.lecturer + " · " + countLessons(course).total + " lessons";

        let labels = document.createElement("div");
        labels.className = "labels";

        [course.category, course.difficulty].forEach((text) => {
            labels.append(makeElement("span", "chip open", text));
        });

        let leftBox = document.createElement("div");
        leftBox.className = "available-text";
        leftBox.append(title);
        leftBox.append(description);
        leftBox.append(info);
        leftBox.append(labels);

        let takeButton = document.createElement("button");
        takeButton.textContent = "Take course";
        takeButton.addEventListener("click", () => {
            takeCourse(course);
        });

        let row = document.createElement("div");
        row.className = "available";
        row.append(icon);
        row.append(leftBox);
        row.append(takeButton);

        availableList.append(row);
    });

    if (availableList.children.length === 0) {
        let emptyText = document.createElement("p");
        emptyText.className = "empty";
        emptyText.textContent = "You have taken every available course.";
        availableList.append(emptyText);
    }
}

function takeCourse(course) {
    course.enrolled = true;
    saveData();

    renderAll();
    renderAvailable();
}


function renderAll() {
    renderWelcome();
    renderOverallProgress();
    renderCourses();
    renderSchedule();
    renderTasks();
}

document.addEventListener("DOMContentLoaded", () => {

    // Tabs
    document.getElementById("coursesButton").addEventListener("click", () => {
        showTab("courses");
    });
    document.getElementById("scheduleButton").addEventListener("click", () => {
        showTab("schedule");
    });
    document.getElementById("tasksButton").addEventListener("click", () => {
        showTab("tasks");
    });

    // My courses: filter and "Take Course" button
    document.getElementById("courseFilter").addEventListener("change", renderCourses);
    document.getElementById("takeButton").addEventListener("click", openTakeCourse);

    // Closing the windows
    document.getElementById("closePanelButton").addEventListener("click", closeCourse);
    document.getElementById("closeTakeButton").addEventListener("click", () => {
        closeModal("takeModal");
    });
    document.getElementById("closeLessonX").addEventListener("click", () => {
        closeModal("lessonModal");
    });
    document.getElementById("closeLessonButton").addEventListener("click", () => {
        closeModal("lessonModal");
    });

    // Submit and review windows
    document.getElementById("closeSubmitButton").addEventListener("click", () => {
        closeModal("submitModal");
    });
    document.getElementById("cancelSubmitButton").addEventListener("click", () => {
        closeModal("submitModal");
    });
    document.getElementById("laterReviewButton").addEventListener("click", () => {
        closeModal("reviewModal");
    });
    document.getElementById("submitFile").addEventListener("change", showFileName);
    document.getElementById("submitButton").addEventListener("click", sendSubmission);
    document.getElementById("closeReviewButton").addEventListener("click", () => {
        closeModal("reviewModal");
    });
    document.getElementById("reviewButton").addEventListener("click", sendReview);

    // Another tab (the Teach page) changed the data: read it again and redraw
    window.addEventListener("storage", (event) => {
        if (event.key !== Store.key) {
            return;
        }

        courses = buildCourses();
        closeModal("lessonModal");
        closeCourse();
        renderAll();

        if (document.getElementById("takeModal").classList.contains("open")) {
            renderAvailable();
        }
    });

    // Every minute: a webinar may have started or ended
    setInterval(renderSchedule, 60000);

    // Leave course
    document.getElementById("leaveButton").addEventListener("click", askToLeave);
    document.getElementById("confirmLeaveButton").addEventListener("click", leaveCourse);
    document.getElementById("closeLeaveButton").addEventListener("click", () => {
        closeModal("leaveModal");
    });
    document.getElementById("cancelLeaveButton").addEventListener("click", () => {
        closeModal("leaveModal");
    });

    document.getElementById("withdrawButton").addEventListener("click", askToWithdraw);
    document.getElementById("confirmWithdrawButton").addEventListener("click", withdrawSubmission);
    document.getElementById("cancelWithdrawButton").addEventListener("click", () => {
        closeModal("withdrawModal");
    });
    
    document.getElementById("categoryFilter").addEventListener("change", renderAvailable);

    // Lesson window: finish the lesson
    document.getElementById("lessonDone").addEventListener("click", markLessonDone);

    renderAll();
});