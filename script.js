const form = document.getElementById('todo-form');
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const todoList = document.getElementById('todoList');
const deleteAllBtn = document.getElementById('deleteAllBtn');

let todos = [];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const task = taskInput.value.trim();
  const date = dateInput.value;

  if(!task || !date){
    alert('Task and Date are required!');
    return;
  }

  const todo = { id: Date.now(), task, date, completed: false };
  todos.push(todo);
  renderTodos();

  taskInput.value = '';
  dateInput.value = '';
});

function renderTodos(){
  todoList.innerHTML = '';
  if(todos.length === 0){
    todoList.innerHTML = '<tr class="empty"><td colspan="4">No task found</td></tr>';
    return;
  }
  todos.forEach(todo => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.completed ? 'Done' : 'Pending'}</td>
      <td>
        <button onclick="toggleStatus(${todo.id})">Toggle</button>
        <button onclick="deleteTodo(${todo.id})">Delete</button>
      </td>
    `;
    todoList.appendChild(tr);
  });
}

function toggleStatus(id){
  todos = todos.map(t => t.id === id ? {...t, completed: !t.completed} : t);
  renderTodos();
}

function deleteTodo(id){
  todos = todos.filter(t => t.id !== id);
  renderTodos();
}

deleteAllBtn.addEventListener('click', ()=>{
  todos = [];
  renderTodos();
});

renderTodos();
