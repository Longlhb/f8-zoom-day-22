const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

// Lấy ra element
const buttonAddTask = $(".add-btn");
const addTaskModal = $("#addTaskModal");

const modalCloseButton = $(".modal-close");

const modalCancelButton = $(`[type="button"]`);

const inputTitle = $("#taskTitle");
const inputDescription = $("#taskDescription");
const categorySelect = $("#taskCategory");
const prioritySelect = $("#taskPriority");
const startTimeInput = $("#startTime");
const endTimeInput = $("#endTime");
const dueDateInput = $("#taskDate");
const cardColorInput = $("#taskColor");
const buttonCreateTask = $(`[type="submit"]`);
const taskCompleteCheckbox = $(".task-menu .complete");
const taskGrid = $(".task-grid");

const todoForm = $(".todo-app-form");

const todoTasks = [];
//viết hàm xử lý riêng

function handleOpenModal() {
    addTaskModal.className = "modal-overlay show";
    inputTitle.focus();
}

function handleCloseModal() {
    addTaskModal.className = "modal-overlay";
}

function handleSubmitForm(e) {
    e.preventDefault();
    handleAddTask();
}

function handleAddTask() {
    let taskTitle = inputTitle.value;
    let taskDescription = inputDescription.value;
    let taskCategory = categorySelect.value;
    let taskPriority = prioritySelect.value;
    let taskStartTime = startTimeInput.value;
    let taskEndTime = endTimeInput.value;
    let taskDueDate = dueDateInput.value;
    let taskCardColor = cardColorInput.value;

    const newTask = {};

    newTask.title = taskTitle;
    newTask.description = taskDescription;
    newTask.category = taskCategory;
    newTask.priority = taskPriority;
    newTask.startTime = taskStartTime;
    newTask.endTime = taskEndTime;
    newTask.dueDate = taskDueDate;
    newTask.cardColor = taskCardColor;
    newTask.isCompleted = false;
    todoTasks.unshift(newTask);

    todoForm.reset();
    handleCloseModal();

    renderTask(todoTasks);
}
//hàm render ra giao diện
function renderTask(todoTasks) {
    let currentHTML = `<div class="task-card blue completed">
                    <div class="task-header">
                        <h3 class="task-title">Team Meeting</h3>
                        <button class="task-menu">
                            <i class="fa-solid fa-ellipsis fa-icon"></i>
                            <div class="dropdown-menu">
                                <div class="dropdown-item">
                                    <i class="fa-solid fa-pen-to-square fa-icon"></i>
                                    Edit
                                </div>
                                <div class="dropdown-item complete">
                                    <i class="fa-solid fa-check fa-icon"></i>
                                    Mark as Active
                                </div>
                                <div class="dropdown-item delete">
                                    <i class="fa-solid fa-trash fa-icon"></i>
                                    Delete
                                </div>
                            </div>
                        </button>
                    </div>
                    <p class="task-description">Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.</p>
                    <div class="task-time">10:30 AM - 12:00 PM</div>
                </div>

                <!-- Work on Branding Card -->
                <div class="task-card purple">
                    <div class="task-header">
                        <h3 class="task-title">Work on Branding</h3>
                        <button class="task-menu">
                            <i class="fa-solid fa-ellipsis fa-icon"></i>
                            <div class="dropdown-menu">
                                <div class="dropdown-item">
                                    <i class="fa-solid fa-pen-to-square fa-icon"></i>
                                    Edit
                                </div>
                                <div class="dropdown-item complete">
                                    <i class="fa-solid fa-check fa-icon"></i>
                                    Mark as Complete
                                </div>
                                <div class="dropdown-item delete">
                                    <i class="fa-solid fa-trash fa-icon"></i>
                                    Delete
                                </div>
                            </div>
                        </button>
                    </div>
                    <p class="task-description">Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.</p>
                    <div class="task-time">10:30 AM - 12:00 PM</div>
                </div>

                <!-- Make a Report Card -->
                <div class="task-card yellow">
                    <div class="task-header">
                        <h3 class="task-title">Make a Report for client</h3>
                        <button class="task-menu">
                            <i class="fa-solid fa-ellipsis fa-icon"></i>
                            <div class="dropdown-menu">
                                <div class="dropdown-item">
                                    <i class="fa-solid fa-pen-to-square fa-icon"></i>
                                    Edit
                                </div>
                                <div class="dropdown-item complete">
                                    <i class="fa-solid fa-check fa-icon"></i>
                                    Mark as Complete
                                </div>
                                <div class="dropdown-item delete">
                                    <i class="fa-solid fa-trash fa-icon"></i>
                                    Delete
                                </div>
                            </div>
                        </button>
                    </div>
                    <p class="task-description">Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.</p>
                    <div class="task-time">10:30 AM - 12:00 PM</div>
                </div>

                <!-- Create a planer Card -->
                <div class="task-card pink">
                    <div class="task-header">
                        <h3 class="task-title">Create a planer</h3>
                        <button class="task-menu">
                            <i class="fa-solid fa-ellipsis fa-icon"></i>
                            <div class="dropdown-menu">
                                <div class="dropdown-item">
                                    <i class="fa-solid fa-pen-to-square fa-icon"></i>
                                    Edit
                                </div>
                                <div class="dropdown-item complete">
                                    <i class="fa-solid fa-check fa-icon"></i>
                                    Mark as Complete
                                </div>
                                <div class="dropdown-item delete">
                                    <i class="fa-solid fa-trash fa-icon"></i>
                                    Delete
                                </div>
                            </div>
                        </button>
                    </div>
                    <p class="task-description">Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.</p>
                    <div class="task-time">10:30 AM - 12:00 PM</div>
                </div>

                <!-- Create Treatment Plan Card -->
                <div class="task-card green">
                    <div class="task-header">
                        <h3 class="task-title">Create Treatment Plan</h3>
                        <button class="task-menu">
                            <i class="fa-solid fa-ellipsis fa-icon"></i>
                            <div class="dropdown-menu">
                                <div class="dropdown-item">
                                    <i class="fa-solid fa-pen-to-square fa-icon"></i>
                                    Edit
                                </div>
                                <div class="dropdown-item complete">
                                    <i class="fa-solid fa-check fa-icon"></i>
                                    Mark as Complete
                                </div>
                                <div class="dropdown-item delete">
                                    <i class="fa-solid fa-trash fa-icon"></i>
                                    Delete
                                </div>
                            </div>
                        </button>
                    </div>
                    <p class="task-description">Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.</p>
                    <div class="task-time">10:30 AM - 12:00 PM</div>
                </div>`;

    let taskHTML =
        todoTasks
            .map((task) => {
                return `<div class="task-card ${task.cardColor} ${task.isCompleted ? "completed" : ""}">
                    <div class="task-header">
                        <h3 class="task-title">${task.title}</h3>
                        <button class="task-menu">
                            <i class="fa-solid fa-ellipsis fa-icon"></i>
                            <div class="dropdown-menu">
                                <div class="dropdown-item">
                                    <i class="fa-solid fa-pen-to-square fa-icon"></i>
                                    Edit
                                </div>
                                <div class="dropdown-item complete">
                                    <i class="fa-solid fa-check fa-icon"></i>
                                    ${task.isCompleted ? "Mark as Active" : "Mark as Complete"}
                                </div>
                                <div class="dropdown-item delete">
                                    <i class="fa-solid fa-trash fa-icon"></i>
                                    Delete
                                </div>
                            </div>
                        </button>
                    </div>
                    <p class="task-description">${task.description}</p>
                    <div class="task-time">${task.startTime} - ${task.endTime}</div>
                </div>`;
            })
            .join("") + currentHTML;

    taskGrid.innerHTML = taskHTML;
}

//gán hàm cho element
buttonAddTask.onclick = handleOpenModal;
modalCloseButton.onclick = handleCloseModal;
modalCancelButton.onclick = handleCloseModal;
todoForm.onsubmit = handleSubmitForm;
buttonCreateTask.onclick = handleAddTask;
