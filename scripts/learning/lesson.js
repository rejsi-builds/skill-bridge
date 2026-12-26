// Lesson window: shows the lesson text and the attached file
// A lesson can have text, a file, or both.

// The course and lesson that are open in the window
let readCourse = null;
let readLesson = null;

// A link styled as a button. download = the file name, or "" to just open it.
function fileLink(text, url, download) {

    let link = document.createElement("a");
    link.className = "file-action";
    link.textContent = text;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";

    if (download !== "") {
        link.download = download;
    }
    return link;
}

// File row: name, Preview (PDF, image or text), Open and Download
function showFile(file) {

    let icon = document.createElement("i");
    icon.className = "bi bi-file-earmark-text";

    let nameText = document.createElement("strong");
    nameText.textContent = file.name;

    let box = document.createElement("div");
    box.className = "file-box";
    box.append(icon);
    box.append(nameText);

    let wrapper = document.createElement("div");
    wrapper.append(box);

    // Web links often refuse to be shown inside another page, so only project files get a preview
    let canPreview = !file.url.startsWith("http") && /\.(pdf|png|jpe?g|txt)$/i.test(file.url);

    if (canPreview) {
        let previewButton = document.createElement("button");
        previewButton.className = "file-action";
        previewButton.textContent = "Preview";

        previewButton.addEventListener("click", () => {
            let frame = wrapper.querySelector("iframe");

            if (frame === null) {
                frame = document.createElement("iframe");
                frame.className = "file-preview";
                frame.src = file.url;
                frame.title = file.name;
                wrapper.append(frame);
                previewButton.textContent = "Hide preview";
            } else {
                frame.remove();
                previewButton.textContent = "Preview";
            }
        });

        box.append(previewButton);
    }

    box.append(fileLink("Open", file.url, ""));
    box.append(fileLink("Download", file.url, file.name));

    return wrapper;
}

function openLesson(course, lesson) {

    readCourse = course;
    readLesson = lesson;

    document.getElementById("lessonTitle").textContent = lesson.title;
    document.getElementById("lessonInfo").textContent = course.title + " · " + lesson.minutes + " min";

    // The text the lecturer posted
    let textBox = document.getElementById("lessonText");
    textBox.textContent = lesson.text;

    if (lesson.text === "") {
        textBox.classList.add("hidden");
    } else {
        textBox.classList.remove("hidden");
    }

    // The file the lecturer attached, if there is one
    let fileBox = document.getElementById("lessonFile");
    fileBox.innerHTML = "";

    if (lesson.file !== null) {
        fileBox.append(showFile(lesson.file));
    }

    // Nothing posted yet
    if (lesson.text === "" && lesson.file === null) {
        textBox.textContent = "The lecturer has not posted any content for this lesson yet.";
        textBox.classList.remove("hidden");
    }

    // The button says what a click will do
    let doneButton = document.getElementById("lessonDone");

    if (lesson.done) {
        doneButton.textContent = "Mark as not done";
    } else {
        doneButton.textContent = "Mark as done";
    }

    openModal("lessonModal");
}

// Mark the lesson as finished (or not finished) from the lesson window
function markLessonDone() {
    closeModal("lessonModal");
    toggleLesson(readCourse, readLesson);
}
