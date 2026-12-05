
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks in Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.dataset.id = task.id;

        li.innerHTML = `
            <input type="checkbox" class="complete-btn"
                ${task.completed ? "checked" : ""}>
            <span>${escapeHTML(task.text)}</span>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

// Prevent HTML injection in task names
function escapeHTML(text) {
    return text.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Add a new task
addTaskBtn.addEventListener("click", function() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now().toString(),
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    displayTasks();
});

// Event delegation for task actions
taskList.addEventListener("click", function(event) {
    const li = event.target.closest("li");
    if (!li) return;

    const id = li.dataset.id;

    if (event.target.classList.contains("delete-btn")) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        displayTasks();
    }

    if (event.target.classList.contains("edit-btn")) {
        const task = tasks.find(task => task.id === id);
        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText !== null && updatedText.trim() !== "") {
            task.text = updatedText.trim();
            saveTasks();
            displayTasks();
        }
    }
});

// Mark tasks as completed
taskList.addEventListener("change", function(event) {
    if (event.target.classList.contains("complete-btn")) {
        const li = event.target.closest("li");
        const task = tasks.find(task => task.id === li.dataset.id);

        task.completed = event.target.checked;
        saveTasks();
        displayTasks();
    }
});

// Filter tasks
document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;
        displayTasks();
    });
});

// Display saved tasks when page loads
displayTasks();
