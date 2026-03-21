// ============================
// ESTADO
// ============================

let habits = JSON.parse(localStorage.getItem("habits")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ============================
// ELEMENTOS
// ============================

const addHabitBtn = document.getElementById("addHabitBtn");
const addHabitInput = document.getElementById("addHabitInput");
const habitsList = document.getElementById("habitsList");

const addItemBtn = document.getElementById("addItemBtn");
const addItemInput = document.getElementById("addItemInput");
const todoList = document.getElementById("todoList");
const completeTask = document.getElementById("completeTask");

// ============================
// SALVAR
// ============================

function saveData() {
  localStorage.setItem("habits", JSON.stringify(habits));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ============================
// RENDER HABITS
// ============================

function renderHabits() {
  habitsList.innerHTML = "";

  habits.forEach((habit, index) => {
    const li = document.createElement("li");
    li.className = "habitsItem";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "habitsCheckbox";
    checkbox.checked = habit.done;

    const span = document.createElement("span");
    span.textContent = habit.text;

    if (habit.done) span.classList.add("completed");

    checkbox.addEventListener("change", () => {
      habits[index].done = checkbox.checked;
      saveData();
      renderHabits();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "deleteHabit";

    deleteBtn.addEventListener("click", () => {
      habits.splice(index, 1);
      saveData();
      renderHabits();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    habitsList.appendChild(li);
  });
}

// ============================
// RENDER TASKS
// ============================

function renderTasks() {
  todoList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "todoItem";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.done) span.classList.add("completed");

    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      saveData();
      updatePercentage();
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "deleteTodoItem";

    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveData();
      renderTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
  });

  updatePercentage();
}

// ============================
// PORCENTAGEM
// ============================

function updatePercentage() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.done).length;

  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  completeTask.textContent = percent + "%";
}

// ============================
// EVENTOS
// ============================

addHabitBtn.addEventListener("click", () => {
  const text = addHabitInput.value.trim();
  if (!text) return;

  habits.push({ text, done: false });

  saveData();
  renderHabits();
  addHabitInput.value = "";
});

addItemBtn.addEventListener("click", () => {
  const text = addItemInput.value.trim();
  if (!text) return;

  tasks.push({ text, done: false });

  saveData();
  renderTasks();
  addItemInput.value = "";
});

// ============================
// INIT
// ============================

renderHabits();
renderTasks();