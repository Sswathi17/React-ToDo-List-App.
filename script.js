let todoList = JSON.parse(localStorage.getItem("todos")) || [];

function saveToLocalStorage() {
  localStorage.setItem("todos", JSON.stringify(todoList));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return;

  const newTask = {
    id: Date.now(),
    text: text,
    isComplete: false
  };

  todoList.push(newTask);
  input.value = "";
  saveToLocalStorage();
  renderTasks();
}

function deleteTask(id) {
  todoList = todoList.filter(task => task.id !== id);
  saveToLocalStorage();
  renderTasks();
}

function toggleTask(id) {
  todoList = todoList.map(task =>
    task.id === id
      ? { ...task, isComplete: !task.isComplete }
      : task
  );

  saveToLocalStorage();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todoList.forEach(task => {
    const item = document.createElement("div");
    item.className = "todo-item";

    const leftDiv = document.createElement("div");
    leftDiv.style.display = "flex";
    leftDiv.style.alignItems = "center";
    leftDiv.style.flex = "1";
    leftDiv.style.cursor = "pointer";
    leftDiv.onclick = () => toggleTask(task.id);

    const tickImg = document.createElement("img");
    tickImg.src = task.isComplete
      ? "assets/tick.png"
      : "assets/not_tick.png";
    tickImg.className = "icon tick-icon";

    const text = document.createElement("p");
    text.textContent = task.text;
    text.className = "todo-text";
    if (task.isComplete) text.classList.add("completed");

    leftDiv.appendChild(tickImg);
    leftDiv.appendChild(text);

    const deleteImg = document.createElement("img");
    deleteImg.src = "assets/delete.png";
    deleteImg.className = "icon delete-icon";
    deleteImg.onclick = () => deleteTask(task.id);

    item.appendChild(leftDiv);
    item.appendChild(deleteImg);

    list.appendChild(item);
  });
}

renderTasks();