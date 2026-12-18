// Load saved tasks when website opens
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {


    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.textContent = task.name;

        if (task.completed) {
            span.classList.add("completed");
        }
        updateProgress();

        // Mark task as completed
        span.addEventListener("click", function() {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            displayTasks();

        });

        // Delete button
        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();

        });

        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });
}

// Add new task
function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: task,
        completed: false
    });

    saveTasks();

    displayTasks();

    input.value = "";

}

// Display saved tasks on page load
displayTasks();
// Load saved timetable
let schedules = JSON.parse(
    localStorage.getItem("mySchedules")
) || [];

// Save timetable
function saveSchedules() {
    localStorage.setItem(
        "mySchedules",
        JSON.stringify(schedules)
    );
}

// Display timetable
function displaySchedules() {

    let list = document.getElementById("scheduleList");

    list.innerHTML = "";

    schedules.forEach(function(item, index) {

        let li = document.createElement("li");

        let details = document.createElement("span");

        details.textContent =
            item.day + " - " +
            item.subject + " - " +
            item.time;

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            schedules.splice(index, 1);

            saveSchedules();
            displaySchedules();

        });

        li.appendChild(details);
        li.appendChild(deleteBtn);

        list.appendChild(li);

    });
}

// Add schedule
function addSchedule() {

    let subject = document.getElementById("subjectInput").value.trim();

    let day = document.getElementById("dayInput").value;

    let time = document.getElementById("timeInput").value;

    if (subject === "" || day === "" || time === "") {

        alert("Please fill all timetable details!");

        return;
    }

    schedules.push({
        subject: subject,
        day: day,
        time: time
    });

    saveSchedules();

    displaySchedules();

    document.getElementById("subjectInput").value = "";
    document.getElementById("dayInput").value = "";
    document.getElementById("timeInput").value = "";

}

// Show saved schedules
displaySchedules();
// Load saved notes
let notes = JSON.parse(
    localStorage.getItem("myNotes")
) || [];

// Save notes
function saveNotes() {
    localStorage.setItem(
        "myNotes",
        JSON.stringify(notes)
    );
}

// Display notes
function displayNotes() {

    let notesList = document.getElementById("notesList");

    notesList.innerHTML = "";

    notes.forEach(function(note, index) {

        let div = document.createElement("div");
        div.className = "note-item";

        let title = document.createElement("h4");
        title.textContent = note.title;

        let content = document.createElement("p");
        content.textContent = note.content;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            notes.splice(index, 1);

            saveNotes();
            displayNotes();

        });

        div.appendChild(title);
        div.appendChild(content);
        div.appendChild(deleteBtn);

        notesList.appendChild(div);

    });
}

// Add new note
function addNote() {

    let title = document.getElementById("noteTitle").value.trim();

    let content = document.getElementById("noteContent").value.trim();

    if (title === "" || content === "") {

        alert("Please enter both title and notes!");

        return;
    }

    notes.push({
        title: title,
        content: content
    });

    saveNotes();

    displayNotes();

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";

}

// Show saved notes
displayNotes();
// Pomodoro Focus Timer

let remainingSeconds = 25 * 60;
let focusInterval = null;

function updateTimerDisplay() {

    let minutes = Math.floor(remainingSeconds / 60);

    let seconds = remainingSeconds % 60;

    let display =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

    document.getElementById("timerDisplay").textContent = display;
}

// Start timer
function startTimer() {

    if (focusInterval !== null) {
        return;
    }

    if (remainingSeconds === 0) {
        return;
    }

    focusInterval = setInterval(function() {

        remainingSeconds--;

        updateTimerDisplay();

        if (remainingSeconds <= 0) {

            clearInterval(focusInterval);

            focusInterval = null;

            alert("Congratulations! Focus session completed! 🎉");

        }

    }, 1000);
}

// Pause timer
function pauseTimer() {

    clearInterval(focusInterval);

    focusInterval = null;
}

// Reset timer
function resetTimer() {

    clearInterval(focusInterval);

    focusInterval = null;

    remainingSeconds = 25 * 60;

    updateTimerDisplay();
}

// Display initial time
updateTimerDisplay();
// Daily Progress Tracker

function updateProgress() {

    let total = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let pending = total - completed;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("progressPercentage").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";
}
const quotes = [
    "Believe in yourself and keep going!",
    "Small steps every day lead to big results.",
    "Your future is created by what you do today.",
    "Dream big, study hard, stay focused!",
    "Never stop learning and growing."
];

function newQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("dailyQuote").textContent =
        quotes[randomIndex];
}
let studyGoals = JSON.parse(localStorage.getItem("studyGoals")) || [];

function displayGoals() {
    const goalList = document.getElementById("goalList");
    goalList.innerHTML = "";

    studyGoals.forEach((goal, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <input type="checkbox"
                ${goal.completed ? "checked" : ""}
                onchange="toggleGoal(${index})">
            <span style="${goal.completed ? 'text-decoration:line-through' : ''}">
                ${goal.text}
            </span>
            <button onclick="deleteGoal(${index})">Delete</button>
        `;

        goalList.appendChild(li);
    });
}

function addGoal() {
    const input = document.getElementById("goalInput");

    if (input.value.trim() === "") {
        alert("Please enter a study goal!");
        return;
    }

    studyGoals.push({
        text: input.value.trim(),
        completed: false
    });

    localStorage.setItem("studyGoals", JSON.stringify(studyGoals));

    input.value = "";
    displayGoals();
}

function toggleGoal(index) {
    studyGoals[index].completed = !studyGoals[index].completed;
    localStorage.setItem("studyGoals", JSON.stringify(studyGoals));
    displayGoals();
}

function deleteGoal(index) {
    studyGoals.splice(index, 1);
    localStorage.setItem("studyGoals", JSON.stringify(studyGoals));
    displayGoals();
}

displayGoals();
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

function displaySubjects() {
    const subjectList = document.getElementById("subjectList");
    subjectList.innerHTML = "";

    subjects.forEach((subject, index) => {
        const li = document.createElement("li");

        li.textContent = `${subject.name} - ${subject.hours} hours`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            subjects.splice(index, 1);
            saveSubjects();
        };

        li.appendChild(deleteButton);
        subjectList.appendChild(li);
    });
}

function addSubject() {
    const name = document.getElementById("subjectName").value.trim();
    const hours = Number(document.getElementById("studyHours").value);

    if (name === "" || !Number.isFinite(hours) || hours <= 0) {
        alert("Enter a subject and valid study hours!");
        return;
    }

    subjects.push({ name, hours });

    document.getElementById("subjectName").value = "";
    document.getElementById("studyHours").value = "";

    saveSubjects();
}

function saveSubjects() {
    localStorage.setItem("subjects", JSON.stringify(subjects));
    displaySubjects();
    displayStudySummary();
}

displaySubjects();
function displayStudySummary() {
    const total = subjects.reduce(
        (sum, subject) => sum + subject.hours, 0
    );

    document.getElementById("totalStudyHours").textContent =
        total.toFixed(1);

    const summary = document.getElementById("studySummary");
    summary.innerHTML = "";

    subjects.forEach(subject => {
        const p = document.createElement("p");

        p.textContent = subject.name + ": " +
            subject.hours + " hours";

        summary.appendChild(p);
    });
}

displayStudySummary();
let calendarTasks = JSON.parse(
    localStorage.getItem("calendarTasks")
) || [];

function displayCalendarTasks() {
    const list = document.getElementById("calendarList");
    list.innerHTML = "";

    calendarTasks.forEach((task, index) => {
        const div = document.createElement("div");
        div.className = "calendar-item";

        const text = document.createElement("span");
        text.textContent = task.day + " - " + task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            calendarTasks.splice(index, 1);
            saveCalendarTasks();
        };

        div.appendChild(text);
        div.appendChild(deleteButton);
        list.appendChild(div);
    });
}

function addCalendarTask() {
    const day = document.getElementById("calendarDay").value;
    const task = document.getElementById("calendarTask").value.trim();

    if (day === "" || task === "") {
        alert("Please select a day and enter your plan!");
        return;
    }

    calendarTasks.push({ day, text: task });

    document.getElementById("calendarTask").value = "";
    saveCalendarTasks();
}

function saveCalendarTasks() {
    localStorage.setItem(
        "calendarTasks",
        JSON.stringify(calendarTasks)
    );

    displayCalendarTasks();
}

displayCalendarTasks();
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("darkMode", isDark);

    document.getElementById("darkModeBtn").textContent =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}

if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
    document.getElementById("darkModeBtn").textContent = "☀️ Light Mode";
}