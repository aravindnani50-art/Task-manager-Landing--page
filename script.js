const taskForm = document.getElementById("taskForm");
const taskTitleInput = document.getElementById("taskTitle");
const taskDescriptionInput = document.getElementById("taskDescription");
const taskDateInput = document.getElementById("taskDate");
const submitBtn = document.getElementById("submitBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = [];

let editIndex = null;

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskTitle = taskTitleInput.value.trim();
  const taskDescription = taskDescriptionInput.value.trim();
  const taskDate = taskDateInput.value;

  if (taskTitle === "" || taskDescription === "" || taskDate === "") {
    alert("Please fill all input fields");
    return;
  }

  const taskData = {
    title: taskTitle,
    description: taskDescription,
    date: taskDate
  };

  if (editIndex === null) {
    tasks.push(taskData);
  } else {
    tasks[editIndex] = taskData;
    editIndex = null;
    submitBtn.textContent = "Submit Task";
  }

  taskForm.reset();

  renderTasks();
});

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    emptyMessage.style.display = "block";
    return;
  }

  emptyMessage.style.display = "none";

  tasks.forEach(function (task, index) {
    const taskItem = document.createElement("div");
    taskItem.className = "task-item";

    const taskContent = document.createElement("div");
    taskContent.className = "task-content";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.textContent = task.description;

    const date = document.createElement("p");
    date.textContent = "Deadline: " + formatDate(task.date);

    const taskActions = document.createElement("div");
    taskActions.className = "task-actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    editBtn.addEventListener("click", function () {
      editTask(index);
    });

    deleteBtn.addEventListener("click", function () {
      deleteTask(index);
    });

    taskContent.appendChild(title);
    taskContent.appendChild(description);
    taskContent.appendChild(date);

    taskActions.appendChild(editBtn);
    taskActions.appendChild(deleteBtn);

    taskItem.appendChild(taskContent);
    taskItem.appendChild(taskActions);

    taskList.appendChild(taskItem);
  });
}

function editTask(index) {
  const selectedTask = tasks[index];

  taskTitleInput.value = selectedTask.title;
  taskDescriptionInput.value = selectedTask.description;
  taskDateInput.value = selectedTask.date;

  editIndex = index;

  submitBtn.textContent = "Update Task";
}

function deleteTask(index) {
  tasks.splice(index, 1);

  if (editIndex === index) {
    editIndex = null;
    taskForm.reset();
    submitBtn.textContent = "Submit Task";
  }

  renderTasks();
}
function formatDate(dateValue) {
  const dateParts = dateValue.split("-");
  const year = dateParts[0];
  const month = dateParts[1];
  const day = dateParts[2];

  return `${day}-${month}-${year}`;
}