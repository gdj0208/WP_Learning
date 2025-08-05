
const TODOS_KEY = "todos"

const todoForm = document.getElementById("todo-form");
const todoList = document.getElementById("todo-list");
const todoInput = document.querySelector("#todo-form input")
let toDos = []

function save_todos() {
    localStorage.setItem(TODOS_KEY, JSON.stringify(toDos));
}

function delete_todo(event) {
    // console.log(event)
    const li = event.target.parentElement;
    li.remove();

    console.log(li.id);
    toDos = toDos.filter((todo) => todo.id !== parseInt(li.id));
    save_todos();
}

function paint_todo(newToDo) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const deletebutton = document.createElement("button");

    li.id = newToDo.id;
    span.innerText = newToDo.text;
    deletebutton.innerText = "❌";

    deletebutton.addEventListener("click", delete_todo);

    li.appendChild(span);
    li.appendChild(deletebutton);

    // console.log(li);
    todoList.appendChild(li);
    save_todos();
}

function handle_todo_submit(event) {
    event.preventDefault();
    // console.log(todoInput.value());
    const newTodo = todoInput.value;

    const newTodoObj = { text :newTodo, id : Date.now() };
    toDos.push(newTodoObj);

    todoInput.value = "";
    paint_todo(newTodoObj);
    save_todos();
}

todoForm.addEventListener("submit", handle_todo_submit);

const saved_todos = localStorage.getItem(TODOS_KEY);
if (saved_todos) {
    const parsed_todos = JSON.parse(saved_todos);
    // console.log(parsed_todos);
    toDos = parsed_todos;
    parsed_todos.forEach(paint_todo);
}

save_todos();