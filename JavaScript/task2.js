// Get the main elements from the page so the script can interact with them.
const addButton = document.getElementById('add')
const input = document.getElementById('input')
const list = document.getElementById('task-list')
const taskCount = document.getElementById('task-count')

// Store all tasks in an array so the app can manage them in one place.
const tasks = []

// Update the visible task count at the top of the page.
function updateTaskCount() {
  taskCount.textContent = `Total tasks: ${tasks.length}`
}

// Redraw the task list from the array so the page always matches the current data.
function renderTasks() {
  list.innerHTML = ''

  tasks.forEach((task, index) => {
    const listItem = document.createElement('li')
    const taskText = document.createElement('span')
    const deleteButton = document.createElement('button')

    // Show the task text and apply a completed style if the task has been marked done.
    taskText.textContent = task.text
    taskText.classList.toggle('completed', task.completed)

    // Create the delete button for removing the task.
    deleteButton.textContent = 'Delete'
    deleteButton.className = 'delete-btn'

    // Toggle the completed state when the task text is clicked.
    taskText.addEventListener('click', () => {
      task.completed = !task.completed
      renderTasks()
    })

    // Remove the task from the array and redraw the list when delete is clicked.
    deleteButton.addEventListener('click', () => {
      tasks.splice(index, 1)
      renderTasks()
    })

    // Add the task text and delete button inside the list item.
    listItem.append(taskText, deleteButton)
    list.appendChild(listItem)
  })

  // Keep the total count display in sync after rendering.
  updateTaskCount()
}

// Add a new task to the array when the button is clicked.
function addTask() {
  const task = input.value.trim()

  // Stop if the user typed nothing or only spaces.
  if (!task) return

  tasks.push({ text: task, completed: false })
  input.value = ''
  renderTasks()
}

// Start the app by listening for clicks on the add button.
addButton.addEventListener('click', addTask)
renderTasks()

