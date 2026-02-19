// =========================
// Task Class
// =========================
class Task {
    constructor(id, title, description) {
        this.id = id;
        this.title = title;
        this.description = description;
    }
}

// =========================
// TaskManager Class
// =========================
class TaskManager {
    constructor() {
        this.tasks = [];      // Array to store tasks
        this.currentId = 1;   // Unique ID counter
    }

    // Add Task
    addTask(title, description) {
        if (title.trim() === "" || description.trim() === "") {
            alert("Please enter valid task details");
            return;
        }

        const newTask = new Task(this.currentId, title, description);
        this.tasks.push(newTask);
        this.currentId++;

        this.renderTasks();
    }

    // Delete Task
    deleteTask(id) {
        // Remove from array using ID
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.renderTasks();
    }

    // Display Tasks
    renderTasks() {
        const container = document.getElementById("taskList");
        container.innerHTML = "";

        this.tasks.forEach(task => {
            const card = document.createElement("div");
            card.className = "task-card";

            card.innerHTML = `
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <small>ID: ${task.id}</small><br>
                <button onclick="taskManager.deleteTask(${task.id})">Delete</button>
            `;

            container.appendChild(card);
        });
    }
}

// Global TaskManager object
const taskManager = new TaskManager();

// Function called from HTML
function addNewTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    taskManager.addTask(title, description);

    // Clear inputs
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
}