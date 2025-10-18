const inputBox = document.getElementById("input-box"),
  listContainer = document.getElementById("list-container"),
  dateElement = document.getElementById("date"),
  datePicker = document.getElementById("select-date"),
  inputPriority = document.getElementById("select-priority"),
  filterSelect = document.getElementById("filter");

//tampilkan tanggal hari ini
const option = { weekday: "long", month: "short", day: "numeric", year: "numeric" };
const today = new Date();
dateElement.innerHTML = today.toLocaleDateString("en-US", option);
dateElement.classList.add("text-sm", "font-bold", "text-gray-900");


//simpan ke localStorage
function saveTasks() {
  const tasks = [];
  const items = listContainer.querySelectorAll("li");

  items.forEach((li) => {
    const todoSpan = li.querySelector(".todoText");
    const checkbox = li.querySelector("input");
    const priority = li.querySelector(".priority span").textContent.trim();
    const date = li.querySelector(".text-xs").textContent.replace("📅 ", "");

    tasks.push({
      text: todoSpan.textContent,
      completed: checkbox.checked,
      priority: priority,
      createdDate: date
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  // console.log("tasks);
}

//load dari localStorage
function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  // console.log(savedTasks);

  savedTasks.forEach(task => {
    let priority = task.priority.trim();
    priority = priority.charAt(0).toUpperCase() + priority.slice(1).toLowerCase();

    createTask(task.text, priority, task.completed, task.createdDate);
  });
}

//buat task baru
function createTask(task, priority, isCompleted = false, createdDate = "", rawDate = "") {

  const priorityColors = {
    High: "bg-red-700",
    Medium: "bg-yellow-400",
    Low: "bg-green-700"
  };

  const priorityColor = priorityColors[priority] || "bg-gray-400";

  const dateToShow = createdDate || datePicker.textContent;

  const li = document.createElement("li");
  li.setAttribute("data-date", rawDate);
  li.innerHTML = `
  <hr class="mx-5 mt-2 mb-1 border-t-2 border-gray-300 ">
    <div class="mx-5 my-5 bg-blue-200 rounded-lg pb-2">
      <div class="flex justify-between text-center">
        <div class="pr-2 py-5 rounded-2xl">
          <label class="flex items-center space-x-2 cursor-pointer mx-5">
            <input type="checkbox" class="hidden peer focus:outline-none focus:ring-0" />
            <span class="relative w-5 h-5 border-2 border-gray-500 rounded-sm
              peer-checked:bg-white peer-checked:border-white
              after:content-[''] after:absolute after:inset-0 after:flex after:items-center after:justify-center
              peer-checked:after:content-['✔'] peer-checked:after:text-gray-800 peer-checked:after:text-sm"></span>
            <span class="todoText text-gray-800">${task}</span>
            <span class="task-date text-xs text-gray-600 mt-1">📅 ${dateToShow}</span>
          </label>
        </div>
        <div class="flex gap-4 pl-5 items-center mr-3">
          <span class="edit-btn cursor-pointer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V12"
                stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <path
                d="M18.3751 2.62498C18.7729 2.22716 19.3125 2.00366 19.8751 2.00366C20.4377 2.00366 20.9773 2.22716 21.3751 2.62498C21.7729 3.02281 21.9964 3.56237 21.9964 4.12498C21.9964 4.68759 21.7729 5.22716 21.3751 5.62498L12.3621 14.639C12.1246 14.8762 11.8313 15.0499 11.5091 15.144L8.63609 15.984C8.55005 16.0091 8.45883 16.0106 8.372 15.9883C8.28517 15.9661 8.20592 15.9209 8.14254 15.8575C8.07916 15.7942 8.03398 15.7149 8.01174 15.6281C7.98949 15.5412 7.991 15.45 8.01609 15.364L8.85609 12.491C8.95062 12.169 9.12463 11.876 9.36209 11.639L18.3751 2.62498Z"
                stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span class="delete-btn cursor-pointer">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M5 2C5 1.46957 5.21071 0.960859 5.58579 0.585786C5.96086 0.210714 6.46957 0 7 0H13C13.5304 0 14.0391 0.210714 14.4142 0.585786C14.7893 0.960859 15 1.46957 15 2V4H19C19.2652 4 19.5196 4.10536 19.7071 4.29289C19.8946 4.48043 20 4.73478 20 5C20 5.26522 19.8946 5.51957 19.7071 5.70711C19.5196 5.89464 19.2652 6 19 6H17.931L17.064 18.142C17.0281 18.6466 16.8023 19.1188 16.4321 19.4636C16.0619 19.8083 15.5749 20 15.069 20H4.93C4.42414 20 3.93707 19.8083 3.56688 19.4636C3.1967 19.1188 2.97092 18.6466 2.935 18.142L2.07 6H1C0.734784 6 0.48043 5.89464 0.292893 5.70711C0.105357 5.51957 0 5.26522 0 5C0 4.73478 0.105357 4.48043 0.292893 4.29289C0.48043 4.10536 0.734784 4 1 4H5V2ZM7 4H13V2H7V4ZM4.074 6L4.931 18H15.07L15.927 6H4.074ZM8 8C8.26522 8 8.51957 8.10536 8.70711 8.29289C8.89464 8.48043 9 8.73478 9 9V15C9 15.2652 8.89464 15.5196 8.70711 15.7071C8.51957 15.8946 8.26522 16 8 16C7.73478 16 7.48043 15.8946 7.29289 15.7071C7.10536 15.5196 7 15.2652 7 15V9C7 8.73478 7.10536 8.48043 7.29289 8.29289C7.48043 8.10536 7.73478 8 8 8ZM12 8C12.2652 8 12.5196 8.10536 12.7071 8.29289C12.8946 8.48043 13 8.73478 13 9V15C13 15.2652 12.8946 15.5196 12.7071 15.7071C12.5196 15.8946 12.2652 16 12 16C11.7348 16 11.4804 15.8946 11.2929 15.7071C11.1054 15.5196 11 15.2652 11 15V9C11 8.73478 11.1054 8.48043 11.2929 8.29289C11.4804 8.10536 11.7348 8 12 8Z"
                fill="black" />
            </svg>
          </span>
        </div>
      </div>
      <div class="priority mx-5 mb-2 text-white p-1 rounded-lg w-20 text-center ${priorityColor}">
        <span>${priority}</span>
      </div>
    </div>
  `;

  li.setAttribute("data-created", createdDate);

  const checkbox = li.querySelector("input");
  const editBtn = li.querySelector(".edit-btn");
  const deleteBtn = li.querySelector(".delete-btn");
  const todoSpan = li.querySelector(".todoText");
  const dateSpan = li.querySelector(".task-date");

  //tandai jika sudah completed
  if (isCompleted) {
    checkbox.checked = true;
    li.classList.add("completed", "!border-transparent", "!border-0");
    todoSpan.classList.add("line-through");
    dateSpan.classList.add("line-through");
  }

  //checklist handler
  checkbox.addEventListener("click", function () {
    if (checkbox.checked) {
      li.classList.add("completed", "!border-transparent", "!border-0");
      todoSpan.classList.add("line-through");
      dateSpan.classList.add("line-through");
    } else {
      li.classList.remove("completed", "!border-transparent", "!border-0");
      todoSpan.classList.remove("line-through");
      dateSpan.classList.remove("line-through");
    }
    saveTasks();
  });


  //edit handler
  editBtn.addEventListener("click", function () {
    const update = prompt("Edit task:", todoSpan.textContent);
    if (update !== null) {
      todoSpan.textContent = update.trim();
      checkbox.checked = false;
      li.classList.remove("completed", "!border-transparent", "!border-0");
      todoSpan.classList.remove("line-through");
      saveTasks();
    }
  });

  //delete handler
  deleteBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to delete this task?")) {
      li.remove();
      saveTasks();
    }
  });

  listContainer.appendChild(li);
  saveTasks();
}

//tambah task baru
function addTask() {
  const task = inputBox.value.trim();
  const priority = inputPriority.value;
  const selectedDateValue = datePicker.value;

  if (!task) {
    alert("Please write down a task");
    return;
  } else if (!selectedDateValue) {
    alert("Please select a date");
    return;
  }

  const selectDate = new Date(selectedDateValue).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });


  createTask(task, priority, false, selectDate, selectedDateValue);
  inputBox.value = "";
  datePicker.value = "";
  saveTasks();
}

//hapus semua task
function deleteAllTasks() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    listContainer.innerHTML = "";
    localStorage.removeItem("tasks");
  }

}

filterSelect.addEventListener("change", function () {
  const filterValue = filterSelect.value;
  const tasks = listContainer.querySelectorAll("li");

  //set hari ini tanpa jam
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  tasks.forEach(task => {
    const isCompleted = task.classList.contains("completed");

    const rawDate = task.getAttribute("data-date");
    const taskDate = rawDate ? new Date(rawDate) : null;

    // reset dulu
    task.classList.remove("hidden");

    if (filterValue === "all") {

      task.classList.remove("hidden");
    }
    else if (filterValue === "done") {
      if (!isCompleted) task.classList.add("hidden");
    }
    else if (filterValue === "progress") {
      if (isCompleted) task.classList.add("hidden");
    }
    else if (filterValue === "overdue") {
      if (isCompleted || !taskDate) {
        task.classList.add("hidden");
      } else {
        taskDate.setHours(0, 0, 0, 0);
        if (taskDate >= today) {
          task.classList.add("hidden");
        } else {
          task.classList.remove("hidden");
        }
      }
    }
  });
});


//enter utk tambah task
inputBox.addEventListener("keyup", function (event) {
  if (event.key === "Enter") addTask();
});

//load semua data saat halaman dibuka
window.addEventListener("load", loadTasks);
