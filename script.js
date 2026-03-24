const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// Load saved todos when page opens
window.onload = () => {
  const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  savedTodos.forEach(todo => addTodoToDOM(todo));
};

addBtn.addEventListener("click", () => {
  const todoText = input.value.trim();
  if (todoText === "") return;

  addTodoToDOM(todoText);
  saveTodo(todoText);
  input.value = "";
});

function addTodoToDOM(text) {
  const li = document.createElement("li");
  li.textContent = text;

  const delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.classList.add("delete-btn");

  delBtn.addEventListener("click", () => {
    li.remove();
    removeTodo(text);
  });

  li.appendChild(delBtn);
  list.appendChild(li);
}

function saveTodo(todo) {
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
}

function removeTodo(todoText) {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos = todos.filter(todo => todo !== todoText);
  localStorage.setItem("todos", JSON.stringify(todos));
}