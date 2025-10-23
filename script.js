const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = input.value.trim();
  if (taskText === '') return alert('Please enter a task!');

  const li = document.createElement('li');
  li.className = 'task-item d-flex justify-content-between align-items-center p-2 border rounded mb-2 bg-white';

  const taskSpan = document.createElement('span');
  taskSpan.textContent = taskText;
  taskSpan.style.cursor = 'pointer';

  taskSpan.addEventListener('click', () => {
    taskSpan.classList.toggle('completed');
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'x';
  deleteBtn.className = 'btn btn-danger btn-sm';
  deleteBtn.addEventListener('click', () => li.remove());

  li.appendChild(taskSpan);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  input.value = '';
}
