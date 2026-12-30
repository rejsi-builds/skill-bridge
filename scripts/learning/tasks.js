// Tasks tab: assignments from the courses you took

// Status of an assignment in words
function dueStatus(assignment) {
    if (assignment.done) {
        return "Submitted";
    }

    let days = daysUntil(assignment.due);

    if (days < 0) {
        return "Overdue";
    }
    if (days === 0) {
        return "Due today";
    }
    if (days === 1) {
        return "Due tomorrow";
    }
    return "Due in " + days + " days";
}

// Fill a chip: bold status, then the date. "Overdue · Nov 7"
function fillChip(chip, assignment) {
    let status = document.createElement("strong");
    status.textContent = dueStatus(assignment);

    let date = toDate(assignment.due).toLocaleDateString("en-US", { month: "short", day: "numeric" });

    chip.innerHTML = "";
    chip.append(status);
    chip.append(" · " + date);
    chip.className = "chip " + taskStatus(assignment).name;
}

// Color and icon of an assignment: submitted, overdue, soon (2 days) or open
function taskStatus(assignment) {
    if (assignment.done) {
        return { name: "submitted", icon: "bi-check-lg" };
    }

    let days = daysUntil(assignment.due);

    if (days < 0) {
        return { name: "overdue", icon: "bi-exclamation-lg" };
    }
    if (days <= 2) {
        return { name: "soon", icon: "bi-clock" };
    }
    return { name: "open", icon: "bi-pencil" };
}

// One assignment row. The Tasks tab and the course content panel both use it.
function showTasks(assignment, details) {

    let status = taskStatus(assignment);

    let icon = document.createElement("i");
    icon.className = "task-icon bi " + status.icon;

    let titleText = document.createElement("strong");
    titleText.textContent = assignment.title;

    let detailsText = document.createElement("small");
    detailsText.textContent = details;

    let middleBox = document.createElement("span");
    middleBox.className = "task-text";
    middleBox.append(titleText);
    middleBox.append(detailsText);

    let chip = document.createElement("span");
    fillChip(chip, assignment);

    let row = document.createElement("button");
    row.className = "task assignment " + status.name;
    row.append(icon);
    row.append(middleBox);
    row.append(chip);

    return row;
}

function renderTasks() {

    // 1. Get all assignments from the courses I took
    let tasks = [];

    getTakenCourses().forEach((course) => {
        course.assignments.forEach((assignment) => {
            tasks.push({ courseId: course.id, courseTitle: course.title, assignment: assignment });
        });
    });

    // Closest deadline first
    tasks.sort((a, b) => a.assignment.due.localeCompare(b.assignment.due));

    renderTaskCount(tasks);

    // 2. Show them
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        let emptyText = document.createElement("p");
        emptyText.className = "empty";
        emptyText.textContent = "No assignments yet.";
        taskList.append(emptyText);
        return;
    }

    addTaskGroup("To do", tasks.filter((task) => !task.assignment.done));
    addTaskGroup("Submitted", tasks.filter((task) => task.assignment.done));
}

// A heading and its rows (nothing if the group is empty)
function addTaskGroup(heading, tasks) {

    if (tasks.length === 0) {
        return;
    }

    let taskList = document.getElementById("taskList");

    let headingText = document.createElement("h4");
    headingText.className = "task-group";
    headingText.textContent = heading;
    taskList.append(headingText);

    tasks.forEach((task) => {
        let row = showTasks(task.assignment, task.courseTitle);

        row.addEventListener("click", () => {
            openSubmit(task.courseId, task.assignment.id);
        });

        taskList.append(row);
    });
}

// Number on the Tasks tab: not submitted and due within 7 days (or overdue).
// Red if one is overdue or due within 2 days, otherwise blue.
function renderTaskCount(tasks) {
    let total = 0;
    let urgent = false;

    tasks.forEach((task) => {
        let days = daysUntil(task.assignment.due);

        if (!task.assignment.done && days <= 7) {
            total++;

            if (days <= 2) {
                urgent = true;
            }
        }
    });

    let count = document.getElementById("taskCount");
    count.textContent = total;
    count.classList.toggle("red", urgent);
    count.classList.toggle("hidden", total === 0);
}


// Submit window

// The assignment that is open in the window
let submitCourseId = 0;
let submitAssignmentId = 0;

function findAssignment(courseId, assignmentId) {
    let course = getCourse(courseId);

    if (course === null) {
        return null;
    }
    return course.assignments.find((assignment) => assignment.id === assignmentId) || null;
}

function openSubmit(courseId, assignmentId) {
    submitCourseId = courseId;
    submitAssignmentId = assignmentId;

    let assignment = findAssignment(courseId, assignmentId);

    document.getElementById("submitTitle").textContent = assignment.title;
    document.getElementById("submitInfo").textContent = getCourse(courseId).title;

    let due = document.getElementById("submitDue");
    fillChip(due, assignment);

    document.getElementById("submitDetails").textContent = assignment.details;
    document.getElementById("submitText").value = "";
    document.getElementById("submitFile").value = "";
    document.getElementById("submitError").classList.add("hidden");

    // Already submitted: show what was sent
    if (assignment.submission !== null) {
        document.getElementById("submitText").value = assignment.submission.text;
    }

    showFileName();

    document.getElementById("submitButton").textContent = assignment.done ? "Update submission" : "Submit";

    // Only a submitted assignment can be withdrawn
    let withdrawButton = document.getElementById("withdrawButton");
    withdrawButton.classList.toggle("hidden", !assignment.done);

    openModal("submitModal");
}

// Text of the file box: the chosen file, the file sent before, or nothing yet
function showFileName() {
    let file = document.getElementById("submitFile").files[0];
    let assignment = findAssignment(submitCourseId, submitAssignmentId);

    let name = "Attach a file";
    let hint = "Click or drop it here";

    if (file) {
        name = file.name;
        hint = "Click or drop another to replace it";
    } else if (assignment !== null && assignment.submission !== null && assignment.submission.fileName !== "") {
        name = assignment.submission.fileName;
        hint = "Sent before. Click or drop another to replace it";
    }

    document.getElementById("fileName").textContent = name;
    document.getElementById("fileHint").textContent = hint;
}

function sendSubmission() {
    let assignment = findAssignment(submitCourseId, submitAssignmentId);

    // The lecturer deleted it while the window was open
    if (assignment === null) {
        closeModal("submitModal");
        return;
    }

    let text = document.getElementById("submitText").value.trim();
    let file = document.getElementById("submitFile").files[0];
    let fileName = "";

    if (file) {
        fileName = file.name;
    } else if (assignment.submission !== null) {
        fileName = assignment.submission.fileName;
    }

    if (text === "" && fileName === "") {
        document.getElementById("submitError").classList.remove("hidden");
        return;
    }

    // Only the file name is saved for now. The real upload comes with the backend.
    assignment.submission = { id: assignment.id, text: text, fileName: fileName };
    assignment.done = true;
    saveData();

    closeModal("submitModal");
    renderAll();
}

function askToWithdraw() {
    let assignment = findAssignment(submitCourseId, submitAssignmentId);

    document.getElementById("withdrawText").textContent =
        "Your submission for \"" + assignment.title + "\" will be deleted.";

    closeModal("submitModal");
    openModal("withdrawModal");
}

function withdrawSubmission() {
    let assignment = findAssignment(submitCourseId, submitAssignmentId);

    if (assignment !== null) {
        assignment.submission = null;
        assignment.done = false;
        saveData();
        renderAll();
    }

    closeModal("withdrawModal");
}