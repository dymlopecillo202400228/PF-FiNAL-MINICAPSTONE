const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const categorySelect = document.getElementById("categorySelect");
const prioritySelect = document.getElementById("prioritySelect");
const timerInput = document.getElementById("timerInput");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const notification = document.getElementById("notification");
const loading = document.getElementById("loading");
const darkModeBtn = document.getElementById("darkModeBtn");
const exportBtn = document.getElementById("exportBtn");
const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

// GLOBAL VARIABLES

// Array to store tasks
let tasks = [];

// Variable for debounce timer
let debounceTimer;

// NOTIFICATION FUNCTION (Tier 2)

// Show notification message
function showNotification(message) {

  // Change notification text
  notification.textContent = message;

  // Show notification
  notification.classList.remove("hidden");

  // Hide after 2 seconds
  setTimeout(() => {
    notification.classList.add("hidden");
  }, 2000);
}

// LOCAL STORAGE (Tier 4)

// Save tasks to localStorage
function saveTasks() {

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

// Load tasks from localStorage
function loadTasks() {

  // Get saved tasks
  const savedTasks = localStorage.getItem("tasks");

  // Check if tasks exist
  if (savedTasks) {

    // Convert JSON back to array
    tasks = JSON.parse(savedTasks);

    // Reset interval after refresh
    tasks.forEach(task => {
      task.interval = null;
    });

    // Render tasks
    renderTasks(tasks);

    // Update counters
    updateCounter();
  }
}

// TASK COUNTER (Tier 2)

// Update task counts
function updateCounter() {

  // Total tasks
  totalCount.textContent = tasks.length;

  // Count completed tasks
  const completed = tasks.filter(task => {
    return task.completed;
  }).length;

  // Display completed count
  completedCount.textContent = completed;

  // Display pending count
  pendingCount.textContent =
    tasks.length - completed;
}

// RENDER TASKS (Tier 1)

// Display tasks on screen
function renderTasks(taskArray = tasks) {

  // Clear current tasks
  taskList.innerHTML = "";

  // Loop through tasks
  taskArray.forEach(task => {

    // Create list item
    const li = document.createElement("li");

    li.className = "task-item";

    // Left side container
    const leftDiv = document.createElement("div");

    leftDiv.className = "task-left";

    // TASK TEXT
   
    const taskText = document.createElement("span");

    taskText.textContent = task.text;

    // Add completed style
    if (task.completed) {
      taskText.classList.add("completed");
    }

    // COMPLETE TASK (Tier 1)
  
    taskText.addEventListener("click", () => {

      // Toggle completed state
      task.completed = !task.completed;

      // Save tasks
      saveTasks();

      // Re-render tasks
      renderTasks();

      // Update counters
      updateCounter();

      // Show notification
      showNotification("Task updated!");
      
   });

    // EDIT TASK (Tier 2)
   
    taskText.addEventListener("dblclick", () => {

      // Prompt edit text
      const newText = prompt(
        "Edit Task",
        task.text
      );

      // Check valid input
      if (
        newText !== null &&
        newText.trim() !== ""
      ) {

        // Update task text
        task.text = newText;

        // Save changes
        saveTasks();

        // Re-render
        renderTasks();

        // Notification
        showNotification("Task edited!");
      }
    });

    // CATEGORY (Tier 2)
    
    const category =
      document.createElement("span");

    category.className =
      `category ${task.category}`;

    category.textContent =
      task.category;

    // PRIORITY (Tier 4)

    const priority =
      document.createElement("span");

    priority.className =
      `priority ${task.priority}`;

    priority.textContent =
      task.priority;

    // TIMER DISPLAY (Tier 3)

    const timerDisplay =
      document.createElement("span");

    timerDisplay.className = "timer";

    timerDisplay.textContent =
      `Time Left: ${task.timeLeft}s`;

    // BUTTON CONTAINER

    const buttonDiv =
      document.createElement("div");

    buttonDiv.className = "task-buttons";

    // START TIMER (Tier 3)
    
    const startBtn =
      document.createElement("button");

    startBtn.textContent = "Start";

    startBtn.addEventListener("click", () => {

      // Prevent multiple intervals
      if (task.interval) return;

      // Start timer
      task.interval = setInterval(() => {

        // Check remaining time
        if (task.timeLeft > 0) {

          // Decrease time
          task.timeLeft--;

          // Update display
          timerDisplay.textContent =
            `Time Left: ${task.timeLeft}s`;

          // Save tasks
          saveTasks();

        } else {

          // Stop timer
          clearInterval(task.interval);

          task.interval = null;

          // Notification
          showNotification(
            `${task.text} timer finished!`
          );
        }

      }, 1000);
    });

    // PAUSE TIMER (Tier 3)
   
    const pauseBtn =
      document.createElement("button");

    pauseBtn.textContent = "Pause";

    pauseBtn.addEventListener("click", () => {

      // Stop interval
      clearInterval(task.interval);

      task.interval = null;

      // Notification
      showNotification("Timer paused!");
    });

    // RESET TIMER (Tier 3)

    const resetBtn =
      document.createElement("button");

    resetBtn.textContent = "Reset";

    resetBtn.addEventListener("click", () => {

      // Stop timer
      clearInterval(task.interval);

      task.interval = null;

      // Reset original time
      task.timeLeft =
        task.originalTime;

      // Update display
      timerDisplay.textContent =
        `Time Left: ${task.timeLeft}s`;

      // Save changes
      saveTasks();

      // Notification
      showNotification("Timer reset!");
    });

    // DELETE TASK (Tier 1)

    const deleteBtn =
      document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", () => {

      // Remove selected task
      tasks = tasks.filter(t => {
        return t.id !== task.id;
      });

      // Stop timer
      clearInterval(task.interval);

      // Save tasks
      saveTasks();

      // Re-render tasks
      renderTasks();

      // Update counter
      updateCounter();

      // Notification
      showNotification("Task deleted!");
    });

    // APPEND BUTTONS

    buttonDiv.appendChild(startBtn);
    buttonDiv.appendChild(pauseBtn);
    buttonDiv.appendChild(resetBtn);
    buttonDiv.appendChild(deleteBtn);

    // Append task info
    leftDiv.appendChild(taskText);
    leftDiv.appendChild(category);
    leftDiv.appendChild(priority);
    leftDiv.appendChild(timerDisplay);

    // Append to list item
    li.appendChild(leftDiv);
    li.appendChild(buttonDiv);

    // Display on page
    taskList.appendChild(li);
  });
    // LOADING STATE (Tier 2)

async function fakeLoading() {

  // Show loading
  loading.classList.remove("hidden");

  // Wait 1 second
  await new Promise(resolve => {
    setTimeout(resolve, 1000);
  });

  // Hide loading
  loading.classList.add("hidden");
}

// FETCH API (Tier 3)

async function fetchAPIData() {

  try {

    // Show loading
    loading.classList.remove("hidden");

    // Fetch API
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    // Check errors
    if (!response.ok) {
      throw new Error("API fetch failed");
    }

    // Convert to JSON
    const data = await response.json();

    console.log(data);

    // Hide loading
    loading.classList.add("hidden");

  }
  catch (error) {

    // Hide loading
    loading.classList.add("hidden");

    // Show error
    showNotification(error.message);
  }
}

// Run API function
fetchAPIData();

// ADD TASK (Tier 1)

taskForm.addEventListener(
  "submit",
  async (event) => {

    // Prevent refresh
    event.preventDefault();

    // Get values
    const taskTextValue =
      taskInput.value.trim();

    const categoryValue =
      categorySelect.value;

    const priorityValue =
      prioritySelect.value;

    const timerValue =
      parseInt(timerInput.value) || 0;

    // Prevent empty task
    if (taskTextValue === "") return;

    // Show loading
    await fakeLoading();

    // Create task object
    const newTask = {

      id: Date.now(),

      text: taskTextValue,

      category: categoryValue,

      priority: priorityValue,

      completed: false,

      timeLeft: timerValue,

      originalTime: timerValue,

      interval: null
    };

    // Add task to array
    tasks.push(newTask);

    // Save tasks
    saveTasks();

    // Re-render tasks
    renderTasks();

    // Update counter
    updateCounter();

    // Notification
    showNotification("Task added!");

    // Clear inputs
    taskInput.value = "";
    timerInput.value = "";
  }
);

// FILTER CATEGORY (Tier 2)

filterCategory.addEventListener(
  "change",
  () => {

    const selected =
      filterCategory.value;

    // Show all tasks
    if (selected === "All") {

      renderTasks(tasks);

    } else {

      // Filter tasks
      const filteredTasks =
        tasks.filter(task => {
          return task.category === selected;
        });

      // Render filtered
      renderTasks(filteredTasks);
    }
  }
);

// SEARCH WITH DEBOUNCE (Tier 2)

searchInput.addEventListener(
  "input",
  (event) => {

    // Clear previous timer
    clearTimeout(debounceTimer);

    // Delay search
    debounceTimer = setTimeout(() => {

      // Convert lowercase
      const keyword =
        event.target.value.toLowerCase();

      // Filter tasks
      const filteredTasks =
        tasks.filter(task => {

          return task.text
            .toLowerCase()
            .includes(keyword);
        });

      // Render result
      renderTasks(filteredTasks);

    }, 300);
  }
);

// DARK MODE (Tier 4)

darkModeBtn.addEventListener(
  "click",
  () => {

    document.body.classList.toggle(
      "dark-mode"
    );
  }
);

// EXPORT JSON (Tier 4)

exportBtn.addEventListener(
  "click",
  () => {

    // Convert tasks to JSON
    const data =
      JSON.stringify(tasks, null, 2);

    // Create file blob
    const blob = new Blob(
      [data],
      {
        type: "application/json"
      }
    );

    // Create download URL
    const url =
      URL.createObjectURL(blob);

    // Create anchor element
    const a =
      document.createElement("a");

    // Set download attributes
    a.href = url;

    a.download = "tasks.json";

    // Download file
    a.click();
  });
}

// LOAD SAVED TASKS

loadTasks();