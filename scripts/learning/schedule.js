// Schedule tab: upcoming and live webinars from the courses you took

// Start and end of a webinar as dates
function webinarStart(webinar) {
    return new Date(webinar.date + "T" + webinar.time);
}

function webinarEnd(webinar) {
    return new Date(webinarStart(webinar).getTime() + webinar.duration * 60000);
}

function clockText(date) {
    return date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

// <tag class="className">text</tag>
function makeElement(tag, className, text) {
    let element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

function renderSchedule() {

    // 1. Webinars that have not ended yet
    let webinars = [];

    getTakenCourses().forEach((course) => {
        course.webinars.forEach((webinar) => {
            if (webinarEnd(webinar) > new Date()) {
                webinars.push({ webinar: webinar, course: course });
            }
        });
    });

    // Earliest first
    webinars.sort((a, b) => webinarStart(a.webinar) - webinarStart(b.webinar));

    // 2. Show them in three groups
    let scheduleList = document.getElementById("scheduleList");
    scheduleList.innerHTML = "";

    if (webinars.length === 0) {
        scheduleList.append(makeElement("p", "empty", "No upcoming webinars. New ones from your lecturers appear here."));
        return;
    }

    addWebinarGroup("Today", webinars.filter((item) => daysUntil(item.webinar.date) <= 0));
    addWebinarGroup("This week", webinars.filter((item) => daysUntil(item.webinar.date) > 0 && daysUntil(item.webinar.date) <= 7));
    addWebinarGroup("Later", webinars.filter((item) => daysUntil(item.webinar.date) > 7));
}

function addWebinarGroup(heading, items) {

    if (items.length === 0) {
        return;
    }

    let scheduleList = document.getElementById("scheduleList");
    scheduleList.append(makeElement("h4", "task-group", heading));

    items.forEach((item) => {
        scheduleList.append(webinarCard(item.webinar, item.course));
    });
}

function webinarCard(webinar, course) {

    let start = webinarStart(webinar);
    let minutesLeft = (start - new Date()) / 60000;
    let live = minutesLeft <= 0;

    // Date block on the left
    let dateBox = makeElement("div", "date-box", "");
    dateBox.append(makeElement("small", "", start.toLocaleDateString("en-US", { month: "short" })));
    dateBox.append(makeElement("strong", "", start.getDate()));

    // Title, labels, course, description and time
    let title = makeElement("div", "webinar-title", "");
    title.append(makeElement("strong", "", webinar.title));

    if (live) {
        title.append(makeElement("span", "chip overdue", "Live now"));
    }
    if (webinar.required) {
        title.append(makeElement("span", "chip soon", "Required"));
    }

    let info = makeElement("div", "webinar-info", "");
    info.append(title);
    info.append(makeElement("small", "", course.title + " · " + course.lecturer));

    if (webinar.description) {
        info.append(makeElement("p", "", webinar.description));
    }

    let time = makeElement("div", "webinar-time", "");
    time.append(makeElement("strong", "", clockText(start) + " – " + clockText(webinarEnd(webinar))));
    time.append(" · " + webinar.duration + " min");
    info.append(time);

    // Join button on the right (filled when it is live or starts within 15 minutes)
    let action = makeElement("div", "webinar-action", "");

    if (webinar.link) {
        let join = makeElement("a", "join", "Join meeting");
        join.href = webinar.link;
        join.target = "_blank";
        join.rel = "noopener";

        if (minutesLeft <= 15) {
            join.classList.add("now");
        }
        action.append(join);
    } else {
        action.append(makeElement("small", "", "Link not posted yet"));
    }

    let card = makeElement("div", live ? "webinar live" : "webinar", "");
    card.append(dateBox);
    card.append(info);
    card.append(action);

    return card;
}