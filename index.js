const addButton = document.querySelector('#addTask');
const tastInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');

addButton.addEventListener('click', addTask);

   loadTask();

function addTask() {
    const task = tastInput.value.trim();

    if (task) {
        createTaskElement(task);
        saveTasks();
    
        tastInput.value = '';
    } else {
        alert('Please Enter a Task');
    }
}

function createTaskElement(task) {
    const listItem = document.createElement('li');
    listItem.className = 'new-list';
    listItem.id = 'newList';
    listItem.textContent = task;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-button';

    deleteBtn.addEventListener('click', () => {
        taskList.removeChild(listItem);
        saveTasks();
    });

    listItem.appendChild(deleteBtn);

    taskList.appendChild(listItem);
}

function saveTasks() {
    let tasks = [];
    taskList.querySelectorAll('#newList').forEach(function (item) {
        tasks.push(item.textContent.replace('Delete', '').trim());
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTask() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    tasks.forEach(createTaskElement);
}