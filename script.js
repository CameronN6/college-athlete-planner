
function saveList(listId) {
    const list = document.getElementById(listId);
    const items = Array.from(list.children).map(item => item.firstChild.textContent);
    localStorage.setItem(listId, JSON.stringify(items));
    updateProgress();
}

function createListItem(value, listId) {
    const list = document.getElementById(listId);
    const item = document.createElement("li");

    item.appendChild(document.createTextNode(value));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.style.marginLeft = "10px";

    deleteButton.onclick = function () {
        item.remove();
        saveList(listId);
    };

    item.appendChild(deleteButton);
    list.appendChild(item);
}

function addItem(inputId, listId) {
    const input = document.getElementById(inputId);
    const value = input.value.trim();

    if (value === "") {
        alert("Please enter something first.");
        return;
    }

    createListItem(value, listId);
    saveList(listId);

    input.value = "";
}

function addTask() {
    addItem("taskInput", "taskList");
}

function addWorkout() {
    addItem("workoutInput", "workoutList");
}

function addSchedule() {
    addItem("scheduleInput", "scheduleList");
}

function loadSavedItems() {
    const listIds = ["taskList", "workoutList", "scheduleList"];

    listIds.forEach(function (listId) {
        const savedItems = JSON.parse(localStorage.getItem(listId) || "[]");

        savedItems.forEach(function (value) {
            createListItem(value, listId);
        });
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadSavedItems);
} else {
    loadSavedItems();
}

function updateProgress() {
    const taskCount = document.getElementById("taskList").children.length;
    const workoutCount = document.getElementById("workoutList").children.length;
    const scheduleCount = document.getElementById("scheduleList").children.length;

    let dashboard = document.getElementById("progressDashboard");

    if (!dashboard) {
        dashboard = document.createElement("div");
        dashboard.id = "progressDashboard";
        dashboard.style.padding = "15px";
        dashboard.style.margin = "20px";
        dashboard.style.border = "2px solid #3498db";
        dashboard.style.borderRadius = "10px";
        document.body.prepend(dashboard);
    }

    dashboard.innerHTML = `
        <h2>My Progress Dashboard</h2>
        <p>Assignments: ${taskCount}</p>
        <p>Workouts: ${workoutCount}</p>
        <p>Scheduled Activities: ${scheduleCount}</p>
        <h3>Total Activities: ${taskCount + workoutCount + scheduleCount}</h3>
    `;
}

updateProgress();
