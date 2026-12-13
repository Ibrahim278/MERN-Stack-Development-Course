const todoForm = document.querySelector("#todo-form");
const inputField = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");

let tasks = JSON.parse(localStorage.getItem("todoTasks"));

if (!Array.isArray(tasks) || tasks.length === 0) {
    tasks = [
        { text: "waleed", done: false },
        { text: "waleed", done: false }
    ];
}

function saveTasks() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function renderTasks() {
    todoList.innerHTML = "";

    tasks.forEach((task, index) => {
        const listItem = document.createElement("li");
        listItem.className = `todo-item${task.done ? " done" : ""}`;

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const doneButton = document.createElement("button");
        doneButton.type = "button";
        doneButton.className = "task-button done-button";
        doneButton.textContent = "Done";
        doneButton.addEventListener("click", () => {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            renderTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "task-button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        actions.append(doneButton, deleteButton);
        listItem.append(taskText, actions);
        todoList.appendChild(listItem);
    });
}

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const taskText = inputField.value.trim();

    if (taskText) {
        tasks.push({ text: taskText, done: false });
        inputField.value = "";
        saveTasks();
        renderTasks();
        inputField.focus();
    }
});

renderTasks();